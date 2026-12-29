package pl.chemiomistrz.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

import java.util.Locale;

/**
 * Powłoka Android (WebView) dla gry ChemioMistrz.
 * Aplikacja webowa jest serwowana z zasobów APK przez https://appassets.androidplatform.net,
 * dzięki czemu działa localStorage, WebSocket (MQTT) i tryb offline.
 */
public class MainActivity extends Activity {

    private static final String APP_URL = "https://appassets.androidplatform.net/assets/index.html";
    private static final String NOTIF_CHANNEL_ID = "chemiomistrz_notifications";
    private static final int NOTIF_REQ_CODE = 7301;
    private WebView webView;
    private boolean pageReady;
    private float safeTop;
    private float safeRight;
    private float safeBottom;
    private float safeLeft;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Window window = getWindow();
        window.setStatusBarColor(Color.parseColor("#070b17"));
        window.setNavigationBarColor(Color.parseColor("#070b17"));
        ensureNotificationChannel();

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#070b17"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);

        // Android 15+ wymusza edge-to-edge: przekazujemy wysokość pasków systemowych
        // do CSS jako zmienne --safe-*, żeby menu i modale nie chowały się pod paskiem nawigacji.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false);
            final float density = getResources().getDisplayMetrics().density;
            webView.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
                safeLeft = bars.left / density;
                safeTop = bars.top / density;
                safeRight = bars.right / density;
                safeBottom = bars.bottom / density;
                applySafeAreaInsets();
                return WindowInsets.CONSUMED;
            });
        }

        setContentView(webView);
        webView.requestApplyInsets();

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setUserAgentString(settings.getUserAgentString() + " ChemioMistrzAndroid/1.0");
        webView.addJavascriptInterface(new NativeBridge(), "ChemioAndroid");

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                WebResourceResponse response = assetLoader.shouldInterceptRequest(request.getUrl());
                if (response != null) return response;
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
                applySafeAreaInsets();
                super.onPageFinished(view, url);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme();
                if ("https".equals(scheme) && "appassets.androidplatform.net".equals(uri.getHost())) {
                    return false;
                }
                if ("http".equals(scheme) || "https".equals(scheme)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (ActivityNotFoundException ignored) {
                        // Brak przeglądarki — zostajemy w aplikacji.
                    }
                    return true;
                }
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage message) {
                return true;
            }
        });

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(APP_URL);
        }
    }

    private static String cssPx(float value) {
        return String.format(Locale.US, "%.2fpx", value);
    }

    private class NativeBridge {
        @JavascriptInterface
        public boolean notificationsEnabled() {
            return canPostNotifications();
        }

        @JavascriptInterface
        public void requestNotificationPermission() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33
                        && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIF_REQ_CODE);
                    return;
                }
                boolean granted = canPostNotifications();
                if (granted) {
                    postNativeNotification("Powiadomienia włączone",
                            "ChemioMistrz będzie przypominać o gotowych próbkach z syntezy, nagrodach i osiągnięciach.",
                            "notif-enabled");
                }
                notifyJsPermission(granted);
            });
        }

        @JavascriptInterface
        public boolean postNotification(String title, String body, String tag) {
            return postNativeNotification(title, body, tag);
        }
    }

    private void ensureNotificationChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = getSystemService(NotificationManager.class);
        if (nm == null || nm.getNotificationChannel(NOTIF_CHANNEL_ID) != null) return;
        NotificationChannel channel = new NotificationChannel(
                NOTIF_CHANNEL_ID, "Powiadomienia ChemioMistrz", NotificationManager.IMPORTANCE_DEFAULT);
        channel.setDescription("Nagrody, osiągnięcia i gotowe próbki z automatycznej syntezy");
        nm.createNotificationChannel(channel);
    }

    private boolean canPostNotifications() {
        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return false;
        }
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (nm == null) return false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) return nm.areNotificationsEnabled();
        return true;
    }

    private boolean postNativeNotification(String title, String body, String tag) {
        if (!canPostNotifications()) return false;
        try {
            ensureNotificationChannel();
            Intent intent = new Intent(this, MainActivity.class);
            intent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent pi = PendingIntent.getActivity(
                    this, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            String safeTitle = (title == null || title.isEmpty()) ? getString(R.string.app_name) : title;
            String safeBody = body == null ? "" : body;
            Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? new Notification.Builder(this, NOTIF_CHANNEL_ID)
                    : new Notification.Builder(this);
            builder.setSmallIcon(R.drawable.ic_stat_notify)
                    .setContentTitle(safeTitle)
                    .setContentText(safeBody)
                    .setStyle(new Notification.BigTextStyle().bigText(safeBody))
                    .setAutoCancel(true)
                    .setContentIntent(pi)
                    .setShowWhen(true);
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
                builder.setPriority(Notification.PRIORITY_DEFAULT);
            }
            NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (nm == null) return false;
            String key = (tag == null || tag.isEmpty()) ? ("chemiomistrz-" + System.currentTimeMillis()) : tag;
            nm.notify(key.hashCode(), builder.build());
            return true;
        } catch (Exception err) {
            return false;
        }
    }

    private void notifyJsPermission(boolean granted) {
        if (webView == null) return;
        webView.post(() -> {
            if (webView != null) {
                webView.evaluateJavascript(
                        "window.ChemioNativePermission && window.ChemioNativePermission(" + (granted ? "true" : "false") + ");",
                        null);
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != NOTIF_REQ_CODE) return;
        boolean granted = canPostNotifications()
                && (grantResults.length == 0 || grantResults[0] == PackageManager.PERMISSION_GRANTED);
        if (granted) {
            postNativeNotification("Powiadomienia włączone",
                    "ChemioMistrz będzie przypominać o gotowych próbkach z syntezy, nagrodach i osiągnięciach.",
                    "notif-enabled");
        }
        notifyJsPermission(granted);
    }

    private void applySafeAreaInsets() {
        if (webView == null || !pageReady) return;
        String js = "(function(){var s=document.documentElement.style;"
                + "s.setProperty('--safe-top','" + cssPx(safeTop) + "');"
                + "s.setProperty('--safe-right','" + cssPx(safeRight) + "');"
                + "s.setProperty('--safe-bottom','" + cssPx(safeBottom) + "');"
                + "s.setProperty('--safe-left','" + cssPx(safeLeft) + "');"
                + "})()";
        webView.evaluateJavascript(js, null);
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.stopLoading();
            webView.setWebChromeClient(null);
            webView.setWebViewClient(null);
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
