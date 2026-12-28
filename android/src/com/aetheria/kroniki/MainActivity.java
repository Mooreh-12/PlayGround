package com.aetheria.kroniki;

import android.annotation.SuppressLint;
import android.annotation.TargetApi;
import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String TAG = "KronikiAetherii";
    private static final String APP_HOST = "appassets.local";
    private static final String START_URL = "https://" + APP_HOST + "/index.html";
    private static final String USER_AGENT_TAG = " KronikiAetherii/1.0";

    private WebView webView;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setupWindow();
        showWebView();
        enterImmersiveMode();
    }

    private void showWebView() {
        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(13, 16, 23));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setLongClickable(false);
        webView.setOnLongClickListener(v -> true);
        webView.setHorizontalScrollBarEnabled(false);
        webView.setVerticalScrollBarEnabled(false);

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setAllowFileAccess(false);
        ws.setAllowContentAccess(false);
        ws.setJavaScriptCanOpenWindowsAutomatically(false);
        ws.setSupportMultipleWindows(false);
        ws.setSupportZoom(false);
        ws.setBuiltInZoomControls(false);
        ws.setDisplayZoomControls(false);
        ws.setUseWideViewPort(true);
        ws.setLoadWithOverviewMode(true);
        ws.setTextZoom(100);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        ws.setUserAgentString(ws.getUserAgentString() + USER_AGENT_TAG);

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage message) {
                String line = message.message() + " (" + message.sourceId() + ":" + message.lineNumber() + ")";
                if (message.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
                    Log.e(TAG, "JS: " + line);
                } else {
                    Log.d(TAG, "JS: " + line);
                }
                return true;
            }
        });
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return serveAsset(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String path = uri.getPath() == null ? "" : uri.getPath().toLowerCase();
                if (path.endsWith(".apk") || path.endsWith("pobierz.html")) return true;
                return !"https".equals(uri.getScheme()) || !APP_HOST.equals(uri.getHost());
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                Log.e(TAG, "WebView error: " + error.getErrorCode() + " " + error.getDescription() + " uri=" + request.getUrl());
                if (request.isForMainFrame()) {
                    showNativeError("Nie udało się wczytać gry.\n" + error.getDescription() + " (" + error.getErrorCode() + ")");
                }
            }

            @Override
            public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse errorResponse) {
                Log.e(TAG, "HTTP error " + errorResponse.getStatusCode() + " uri=" + request.getUrl());
                if (request.isForMainFrame()) {
                    showNativeError("Błąd wczytywania zasobów gry (HTTP " + errorResponse.getStatusCode() + ").");
                }
            }

            @Override
            public boolean onRenderProcessGone(WebView view, android.webkit.RenderProcessGoneDetail detail) {
                Log.e(TAG, "WebView render process gone, crashed=" + detail.didCrash());
                showNativeError("Proces graficzny gry został zatrzymany przez system.\nDotknij „Spróbuj ponownie”.");
                return true;
            }
        });

        setContentView(webView);
        if (getLastNonConfigurationInstance() instanceof Bundle) {
            // nie używane — stan zapisujemy niżej
        }
        webView.loadUrl(START_URL);
    }

    private void showNativeError(String message) {
        try {
            float d = getResources().getDisplayMetrics().density;
            LinearLayout box = new LinearLayout(this);
            box.setOrientation(LinearLayout.VERTICAL);
            box.setGravity(Gravity.CENTER);
            box.setBackgroundColor(Color.rgb(13, 16, 23));
            int pad = Math.round(24 * d);
            box.setPadding(pad, pad, pad, pad);

            TextView text = new TextView(this);
            text.setText("Kroniki Aetherii\n\n" + message);
            text.setTextColor(Color.rgb(244, 234, 215));
            text.setTextSize(16);
            text.setGravity(Gravity.CENTER);
            text.setLineSpacing(0, 1.15f);

            Button retry = new Button(this);
            retry.setText("Spróbuj ponownie");
            retry.setAllCaps(false);
            retry.setOnClickListener(v -> {
                if (webView != null) {
                    webView.destroy();
                    webView = null;
                }
                showWebView();
            });

            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
            lp.topMargin = Math.round(20 * d);
            box.addView(text);
            box.addView(retry, lp);
            if (webView != null) {
                webView.destroy();
                webView = null;
            }
            setContentView(box);
        } catch (Throwable t) {
            Log.e(TAG, "showNativeError failed", t);
        }
    }

    @SuppressLint("InlinedApi")
    private void setupWindow() {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = window.getAttributes();
            // HUD i joystick nie mogą trafić pod wcięcie ekranu / notcha.
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_NEVER;
            window.setAttributes(lp);
        }
        window.setStatusBarColor(Color.TRANSPARENT);
        window.setNavigationBarColor(Color.TRANSPARENT);
    }

    @SuppressWarnings("deprecation")
    private void enterImmersiveMode() {
        try {
            Window window = getWindow();
            View decor = window.getDecorView();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                Api30Immersive.enter(window, decor);
            }
            decor.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        } catch (Throwable t) {
            Log.w(TAG, "Immersive mode unavailable", t);
        }
    }

    @TargetApi(Build.VERSION_CODES.R)
    private static class Api30Immersive {
        static void enter(Window window, View decor) {
            window.setDecorFitsSystemWindows(false);
            WindowInsetsController controller = decor.getWindowInsetsController();
            if (controller != null) {
                controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enterImmersiveMode();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
            webView.resumeTimers();
        }
        enterImmersiveMode();
    }

    @Override
    protected void onPause() {
        if (webView != null) {
            webView.onPause();
            webView.pauseTimers();
        }
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        String js = "(function(){try{"
                + "var g=window.__AETHERIA__;"
                + "if(!g) return 'exit';"
                + "if(g.modalOpen){ if(g.modals && g.modals.current!=='death'){ g.modals.close(); document.body.classList.remove('modal-open'); } return 'handled'; }"
                + "if(document.body.classList.contains('chat-open')){ document.body.classList.remove('chat-open'); var i=document.getElementById('chat-input'); if(i) i.blur(); return 'handled'; }"
                + "if(g.active){ window.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true})); return 'handled'; }"
                + "return 'exit';"
                + "}catch(e){return 'exit';}})()";
        webView.evaluateJavascript(js, result -> {
            if (!"\"handled\"".equals(result)) {
                finish();
            }
        });
    }

    private WebResourceResponse serveAsset(Uri uri) {
        if (!"https".equals(uri.getScheme()) || !APP_HOST.equals(uri.getHost())) return null;
        String path = uri.getPath();
        if (path == null || path.isEmpty() || "/".equals(path)) path = "/index.html";
        if (path.startsWith("/")) path = path.substring(1);
        if (path.contains("..") || path.contains("\\")) return errorResponse(400, "Bad Request");

        String assetPath = "www/" + path;
        try {
            InputStream stream = getAssets().open(assetPath);
            String mime = mimeTypeFor(path);
            String encoding = isTextMime(mime) ? "utf-8" : null;
            Map<String, String> headers = new HashMap<>();
            headers.put("Cache-Control", "no-cache");
            headers.put("Access-Control-Allow-Origin", "*");
            headers.put("Access-Control-Allow-Headers", "*");
            headers.put("Cross-Origin-Resource-Policy", "cross-origin");
            return new WebResourceResponse(mime, encoding, 200, "OK", headers, stream);
        } catch (IOException e) {
            Log.w(TAG, "Asset not found: " + assetPath);
            return errorResponse(404, "Not Found");
        }
    }

    private static WebResourceResponse errorResponse(int code, String message) {
        byte[] bytes = (code + " " + message).getBytes(StandardCharsets.UTF_8);
        Map<String, String> headers = new HashMap<>();
        headers.put("Cache-Control", "no-store");
        return new WebResourceResponse("text/plain", "utf-8", code, message, headers, new ByteArrayInputStream(bytes));
    }

    private static boolean isTextMime(String mime) {
        return mime.startsWith("text/")
                || "application/json".equals(mime)
                || "application/javascript".equals(mime)
                || "image/svg+xml".equals(mime);
    }

    private static String mimeTypeFor(String path) {
        String p = path.toLowerCase();
        if (p.endsWith(".html") || p.endsWith(".htm")) return "text/html";
        if (p.endsWith(".js") || p.endsWith(".mjs")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".gif")) return "image/gif";
        if (p.endsWith(".ico")) return "image/x-icon";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".woff")) return "font/woff";
        if (p.endsWith(".ttf")) return "font/ttf";
        if (p.endsWith(".otf")) return "font/otf";
        if (p.endsWith(".wasm")) return "application/wasm";
        if (p.endsWith(".txt")) return "text/plain";
        if (p.endsWith(".apk")) return "application/vnd.android.package-archive";
        return "application/octet-stream";
    }
}
