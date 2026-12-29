package com.atlaswar.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.Window;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String APP_HOST = "appassets.local";
    private static final String START_URL = "https://" + APP_HOST + "/index.html";
    private static final String CHANNEL_ID = "atlas_war_alerts";
    private static final int REQ_NOTIFICATIONS = 101;
    private static final int REQ_LOCATION = 102;

    private WebView webView;
    private Handler mainHandler;
    private boolean locationCallbackPending = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        mainHandler = new Handler(Looper.getMainLooper());

        Window window = getWindow();
        window.setStatusBarColor(Color.parseColor("#061114"));
        window.setNavigationBarColor(Color.parseColor("#061114"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#061114"));
        webView.setLayoutParams(new android.view.ViewGroup.LayoutParams(
                android.view.ViewGroup.LayoutParams.MATCH_PARENT,
                android.view.ViewGroup.LayoutParams.MATCH_PARENT));

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setUserAgentString(settings.getUserAgentString() + " AtlasWarAndroid/1.0.0");

        createNotificationChannel();

        webView.addJavascriptInterface(new AtlasWarBridge(), "AtlasWarNative");
        webView.setWebViewClient(new AtlasWebViewClient());
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                callback.invoke(origin, true, false);
            }
        });

        setContentView(webView);
        if (savedInstanceState == null || webView.restoreState(savedInstanceState) == null) {
            webView.loadUrl(START_URL);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.removeJavascriptInterface("AtlasWarNative");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        if (webView.canGoBack()) {
            webView.goBack();
            return;
        }
        String script = "(function(){"
                + "var a=!document.getElementById('aboutModal').hidden;"
                + "var r=!document.getElementById('reportModal').hidden;"
                + "var l=!document.getElementById('alertsRoot').hidden;"
                + "var d=document.body.classList.contains('drawer-open');"
                + "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));"
                + "return (a||r||l||d);"
                + "})()";
        webView.evaluateJavascript(script, value -> {
            if (!"true".equals(value)) finish();
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_LOCATION) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (granted) {
                sendCurrentLocation();
            } else {
                sendLocationResult(false, null);
            }
        } else if (requestCode == REQ_NOTIFICATIONS) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (granted) {
                showNotification("Atlas War — alerty włączone",
                        "Będziemy Cię informować o nowych konfliktach, atakach i eskalacjach ryzyka.");
            }
        }
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID,
                    "Alerty Atlas War",
                    NotificationManager.IMPORTANCE_HIGH);
            channel.setDescription("Powiadomienia o nowych konfliktach, atakach i eskalacjach ryzyka.");
            nm.createNotificationChannel(channel);
        }
    }

    private void showNotification(String title, String body) {
        if (title == null) title = "Atlas War";
        if (body == null) body = "";
        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return;
        }
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        Intent intent = new Intent(this, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int pendingFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            pendingFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, intent, pendingFlags);

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);
        builder.setSmallIcon(R.drawable.ic_notification)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new Notification.BigTextStyle().bigText(body))
                .setContentIntent(pendingIntent)
                .setAutoCancel(true);
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            builder.setPriority(Notification.PRIORITY_HIGH);
        }
        try {
            nm.notify((int) (System.currentTimeMillis() % 1000000), builder.build());
        } catch (SecurityException ignored) {
            // Brak zgody na powiadomienia.
        }
    }

    private void requestLocationFromBridge() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            boolean fine = checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
            boolean coarse = checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
            if (!fine && !coarse) {
                requestPermissions(new String[]{
                        Manifest.permission.ACCESS_FINE_LOCATION,
                        Manifest.permission.ACCESS_COARSE_LOCATION
                }, REQ_LOCATION);
                return;
            }
        }
        sendCurrentLocation();
    }

    @SuppressLint("MissingPermission")
    private void sendCurrentLocation() {
        if (locationCallbackPending) return;
        LocationManager lm = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
        if (lm == null) {
            sendLocationResult(false, null);
            return;
        }

        Location best = null;
        try {
            for (String provider : lm.getProviders(true)) {
                Location candidate = lm.getLastKnownLocation(provider);
                if (candidate != null && (best == null || candidate.getTime() > best.getTime())) {
                    best = candidate;
                }
            }
        } catch (SecurityException | IllegalArgumentException ignored) {
            // Brak uprawnień lub providera.
        }
        if (best != null && System.currentTimeMillis() - best.getTime() < 10 * 60 * 1000L) {
            sendLocationResult(true, best);
            return;
        }

        java.util.List<String> providers = null;
        try {
            providers = lm.getProviders(true);
        } catch (IllegalArgumentException ignored) {
            // Brak providerów.
        }
        if (providers == null || providers.isEmpty()) {
            sendLocationResult(false, null);
            return;
        }
        final String provider = providers.contains(LocationManager.GPS_PROVIDER)
                ? LocationManager.GPS_PROVIDER
                : providers.contains(LocationManager.NETWORK_PROVIDER)
                    ? LocationManager.NETWORK_PROVIDER
                    : providers.get(0);

        locationCallbackPending = true;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                lm.getCurrentLocation(provider, null, getMainExecutor(), location -> {
                    locationCallbackPending = false;
                    sendLocationResult(location != null, location);
                });
            } else {
                final LocationListener[] listenerRef = new LocationListener[1];
                final LocationListener listener = new LocationListener() {
                    @Override
                    public void onLocationChanged(Location location) {
                        if (!locationCallbackPending) return;
                        locationCallbackPending = false;
                        try {
                            lm.removeUpdates(listenerRef[0]);
                        } catch (Exception ignored) {
                            // ignore
                        }
                        sendLocationResult(location != null, location);
                    }

                    @Override
                    public void onStatusChanged(String provider, int status, Bundle extras) { }

                    @Override
                    public void onProviderEnabled(String provider) { }

                    @Override
                    public void onProviderDisabled(String provider) { }
                };
                listenerRef[0] = listener;
                lm.requestSingleUpdate(provider, listener, Looper.getMainLooper());
                mainHandler.postDelayed(() -> {
                    if (!locationCallbackPending) return;
                    locationCallbackPending = false;
                    try {
                        lm.removeUpdates(listener);
                    } catch (Exception ignored) {
                        // ignore
                    }
                    sendLocationResult(false, null);
                }, 9000);
            }
        } catch (SecurityException | IllegalArgumentException e) {
            locationCallbackPending = false;
            sendLocationResult(false, null);
        }
    }

    private void sendLocationResult(boolean ok, Location location) {
        final String js;
        if (ok && location != null) {
            js = String.format(Locale.US,
                    "window.__atlasLocation && window.__atlasLocation(true, %.6f, %.6f);",
                    location.getLatitude(), location.getLongitude());
        } else {
            js = "window.__atlasLocation && window.__atlasLocation(false, 0, 0);";
        }
        mainHandler.post(() -> {
            if (webView != null) webView.evaluateJavascript(js, null);
        });
    }

    private class AtlasWarBridge {
        @JavascriptInterface
        public void notify(String title, String body) {
            showNotification(title, body);
        }

        @JavascriptInterface
        public void requestNotificationPermission() {
            mainHandler.post(() -> {
                if (Build.VERSION.SDK_INT >= 33
                        && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIFICATIONS);
                }
            });
        }

        @JavascriptInterface
        public void requestLocation() {
            mainHandler.post(() -> requestLocationFromBridge());
        }
    }

    private class AtlasWebViewClient extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (APP_HOST.equals(uri.getHost())) return false;
            String scheme = uri.getScheme();
            if ("http".equals(scheme) || "https".equals(scheme)) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (Exception ignored) {
                    // Brak przeglądarki.
                }
            }
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (!APP_HOST.equals(uri.getHost())) return null;
            String path = uri.getPath();
            if (path == null || path.isEmpty() || "/".equals(path)) path = "/index.html";
            if (path.startsWith("/")) path = path.substring(1);
            if (path.endsWith("/")) path = path + "index.html";
            if (path.contains("..")) return notFound();

            InputStream stream = null;
            try {
                stream = getAssets().open("www/" + path);
            } catch (IOException e) {
                if (!path.contains(".")) {
                    try {
                        stream = getAssets().open("www/index.html");
                        path = "index.html";
                    } catch (IOException ignored) {
                        return notFound();
                    }
                } else {
                    return notFound();
                }
            }

            String mime = mimeFor(path);
            String encoding = (mime.startsWith("text/") || mime.contains("javascript")
                    || mime.contains("json") || mime.contains("svg") || mime.contains("manifest"))
                    ? "utf-8" : null;
            Map<String, String> headers = new HashMap<>();
            headers.put("Cache-Control", path.startsWith("assets/") ? "public, max-age=31536000, immutable" : "no-cache");
            headers.put("X-Content-Type-Options", "nosniff");
            return new WebResourceResponse(mime, encoding, 200, "OK", headers, stream);
        }

        private WebResourceResponse notFound() {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                    new HashMap<>(), new java.io.ByteArrayInputStream(new byte[0]));
        }

        private String mimeFor(String path) {
            String lower = path.toLowerCase(Locale.US);
            if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html";
            if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript";
            if (lower.endsWith(".css")) return "text/css";
            if (lower.endsWith(".json")) return "application/json";
            if (lower.endsWith(".webmanifest") || lower.endsWith(".manifest")) return "application/manifest+json";
            if (lower.endsWith(".svg")) return "image/svg+xml";
            if (lower.endsWith(".png")) return "image/png";
            if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
            if (lower.endsWith(".gif")) return "image/gif";
            if (lower.endsWith(".webp")) return "image/webp";
            if (lower.endsWith(".ico")) return "image/x-icon";
            if (lower.endsWith(".woff2")) return "font/woff2";
            if (lower.endsWith(".woff")) return "font/woff";
            if (lower.endsWith(".ttf")) return "font/ttf";
            if (lower.endsWith(".otf")) return "font/otf";
            if (lower.endsWith(".xml")) return "application/xml";
            if (lower.endsWith(".apk")) return "application/vnd.android.package-archive";
            return "application/octet-stream";
        }
    }
}
