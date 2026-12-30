package pl.puszkomat.game;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.pm.ActivityInfo;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Offline WebView shell for Puszkomat 100 000 000.
 * Serves the bundled game from assets/www through a local https origin so ES modules,
 * localStorage, WebAudio and WebGL behave exactly like on the web build.
 * Screen orientation follows the player's device setting by default ("user") and can be
 * overridden from the in-game settings through the PuszkomatAndroid bridge.
 */
public class MainActivity extends Activity {
    private static final String ORIGIN = "https://puszkomat.local";
    private static final String ASSET_ROOT = "www/";
    private static final String START_URL = ORIGIN + "/index.html";

    private WebView webView;
    private volatile boolean fullscreen = true;
    private final Runnable immersiveRunnable = new Runnable() {
        @Override
        public void run() {
            if (fullscreen) enterImmersive();
        }
    };

    private static class Bridge {
        private final MainActivity activity;

        Bridge(MainActivity activity) {
            this.activity = activity;
        }

        @JavascriptInterface
        public void setOrientation(final String mode) {
            activity.runOnUiThread(() -> activity.applyOrientation(mode));
        }

        @JavascriptInterface
        public String getPlatform() {
            return "android";
        }

        @JavascriptInterface
        public String getVersion() {
            return "1.0.2";
        }

        @JavascriptInterface
        public boolean isFullscreen() {
            return activity.fullscreen;
        }

        @JavascriptInterface
        public boolean setFullscreen(final boolean enabled) {
            activity.fullscreen = enabled;
            activity.runOnUiThread(() -> activity.applySystemUi());
            return enabled;
        }

        @JavascriptInterface
        public boolean toggleFullscreen() {
            final boolean next = !activity.fullscreen;
            activity.fullscreen = next;
            activity.runOnUiThread(() -> activity.applySystemUi());
            return next;
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#0e2a21"));
        root.setFitsSystemWindows(false);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0e2a21"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        webView.setFitsSystemWindows(false);
        webView.requestFocus();

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setTextZoom(100);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        }

        webView.addJavascriptInterface(new Bridge(this), "PuszkomatAndroid");
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new LocalAssetClient());

        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);
        installImmersiveGuard();
        applySystemUi();

        if (savedInstanceState == null) {
            webView.loadUrl(START_URL);
        } else {
            webView.restoreState(savedInstanceState);
        }
    }

    private void applyOrientation(String mode) {
        int target;
        if ("landscape".equals(mode)) {
            target = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE;
        } else if ("portrait".equals(mode)) {
            target = ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT;
        } else {
            // Follow the device auto-rotate setting (landscape allowed if the player has it).
            target = ActivityInfo.SCREEN_ORIENTATION_USER;
        }
        if (getRequestedOrientation() != target) {
            setRequestedOrientation(target);
        }
    }

    @SuppressWarnings("deprecation")
    private void installImmersiveGuard() {
        Window window = getWindow();
        View decor = window.getDecorView();

        // Some devices briefly re-show the navigation bar without a focus
        // change (after a swipe, rotation or IME). Re-apply immersive mode
        // whenever the system bars become visible again.
        decor.setOnSystemUiVisibilityChangeListener(visibility -> {
            if (fullscreen && areSystemBarsVisible(decor)) {
                scheduleImmersiveReapply(250);
            }
        });

        decor.addOnLayoutChangeListener((v, left, top, right, bottom,
                oldLeft, oldTop, oldRight, oldBottom) -> {
            if (fullscreen && areSystemBarsVisible(decor)) {
                scheduleImmersiveReapply(120);
            }
        });

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController controller = window.getInsetsController();
            if (controller != null) {
                controller.addOnControllableInsetsChangedListener((c, typeMask) -> {
                    if (fullscreen && areSystemBarsVisible(decor)
                            && (typeMask & (WindowInsets.Type.statusBars()
                            | WindowInsets.Type.navigationBars())) != 0) {
                        scheduleImmersiveReapply(120);
                    }
                });
            }
        }
    }

    @SuppressWarnings("deprecation")
    private boolean areSystemBarsVisible(View decor) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsets insets = decor.getRootWindowInsets();
            return insets != null && (insets.isVisible(WindowInsets.Type.statusBars())
                    || insets.isVisible(WindowInsets.Type.navigationBars()));
        }
        int vis = decor.getSystemUiVisibility();
        return (vis & View.SYSTEM_UI_FLAG_FULLSCREEN) == 0
                || (vis & View.SYSTEM_UI_FLAG_HIDE_NAVIGATION) == 0;
    }

    private void scheduleImmersiveReapply(long delayMs) {
        View decor = getWindow().getDecorView();
        decor.removeCallbacks(immersiveRunnable);
        if (delayMs <= 0) decor.post(immersiveRunnable);
        else decor.postDelayed(immersiveRunnable, delayMs);
    }

    @SuppressWarnings("deprecation")
    private void applySystemUi() {
        if (fullscreen) enterImmersive(); else showSystemBars();
    }

    @SuppressWarnings("deprecation")
    private void enterImmersive() {
        Window window = getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        window.setStatusBarColor(Color.TRANSPARENT);
        window.setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.setStatusBarContrastEnforced(false);
            window.setNavigationBarContrastEnforced(false);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = window.getAttributes();
            int cutoutMode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
                    ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
                    : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            if (lp.layoutInDisplayCutoutMode != cutoutMode) {
                lp.layoutInDisplayCutoutMode = cutoutMode;
                window.setAttributes(lp);
            }
        }
        View decor = window.getDecorView();
        decor.setFitsSystemWindows(false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false);
            WindowInsetsController controller = window.getInsetsController();
            if (controller != null) {
                controller.setSystemBarsBehavior(
                        WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                controller.hide(WindowInsets.Type.systemBars());
            }
        } else {
            decor.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    @SuppressWarnings("deprecation")
    private void showSystemBars() {
        Window window = getWindow();
        window.getDecorView().removeCallbacks(immersiveRunnable);
        window.clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        window.setStatusBarColor(Color.TRANSPARENT);
        window.setNavigationBarColor(Color.TRANSPARENT);
        View decor = window.getDecorView();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(true);
            WindowInsetsController controller = window.getInsetsController();
            if (controller != null) {
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_DEFAULT);
                controller.show(WindowInsets.Type.systemBars());
            }
        } else {
            decor.setSystemUiVisibility(View.SYSTEM_UI_FLAG_VISIBLE);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus && fullscreen) {
            enterImmersive();
            // Re-apply after the focus transition settles; several Android
            // builds restore the navigation bar a moment after gaining focus.
            scheduleImmersiveReapply(300);
        }
    }

    @Override
    public void onUserInteraction() {
        super.onUserInteraction();
        if (fullscreen) scheduleImmersiveReapply(1500);
    }

    @Override
    protected void onResume() {
        super.onResume();
        applySystemUi();
        if (fullscreen) scheduleImmersiveReapply(250);
        if (webView != null) {
            webView.onResume();
            webView.resumeTimers();
        }
    }

    @Override
    protected void onPause() {
        if (webView != null) {
            webView.evaluateJavascript(
                    "(function(){try{window.dispatchEvent(new Event('pagehide'));}catch(e){}})()",
                    null);
            webView.onPause();
            webView.pauseTimers();
        }
        super.onPause();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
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
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applySystemUi();
        if (fullscreen) scheduleImmersiveReapply(250);
        if (webView != null) {
            final WebView view = webView;
            view.post(() -> {
                view.requestLayout();
                view.evaluateJavascript(
                        "(function(){try{window.dispatchEvent(new Event('resize'));}catch(e){}})()",
                        null);
            });
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        // Let the game close a modal or the shop first; otherwise send the app to background.
        webView.evaluateJavascript(
                "(function(){try{return !!(window.__puszkomat && typeof window.__puszkomat.handleBack === 'function' && window.__puszkomat.handleBack());}catch(e){return false;}})()",
                value -> {
                    if (!"true".equals(value)) moveTaskToBack(true);
                });
    }

    // PS4 DualShock / DualSense touchpads are exposed by Android as pointer
    // devices. Ignore all pointer events coming from a controller so the
    // touchpad cannot move a cursor, click UI, scroll or pan the game while
    // the Gamepad API handles buttons and sticks smoothly.
    private static boolean isSonyController(InputDevice device) {
        if (device == null) return false;
        String name = device.getName();
        if (name == null) return false;
        String n = name.toLowerCase(Locale.ROOT);
        return n.contains("dualshock") || n.contains("dualsense")
                || n.contains("ps4") || n.contains("ps5")
                || n.contains("wireless controller")
                || n.contains("sony interactive entertainment");
    }

    private static boolean isGamepadDevice(InputDevice device) {
        if (device == null) return false;
        if (isSonyController(device)) return true;
        int sources = device.getSources();
        return (sources & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD
                || (sources & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK;
    }

    private static boolean isControllerPointerEvent(MotionEvent event) {
        if (event == null || !isGamepadDevice(event.getDevice())) return false;
        int sourceClass = event.getSource() & InputDevice.SOURCE_CLASS_MASK;
        return sourceClass == InputDevice.SOURCE_CLASS_POINTER
                || sourceClass == InputDevice.SOURCE_CLASS_POSITION
                || sourceClass == InputDevice.SOURCE_CLASS_TRACKBALL;
    }

    private static boolean isGamepadKeyEvent(KeyEvent event) {
        if (event == null) return false;
        int source = event.getSource();
        return isGamepadDevice(event.getDevice())
                || (source & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD
                || (source & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK;
    }

    @Override
    public boolean dispatchTouchEvent(MotionEvent event) {
        if (isControllerPointerEvent(event)) return true;
        return super.dispatchTouchEvent(event);
    }

    @Override
    public boolean dispatchGenericMotionEvent(MotionEvent event) {
        if (isControllerPointerEvent(event)) return true;
        return super.dispatchGenericMotionEvent(event);
    }

    private void notifyPadMute() {
        if (webView == null) return;
        // Gamepad API in Chromium does not expose the DualSense mic-mute key,
        // so forward the Android key event to the game's custom handler.
        webView.evaluateJavascript(
                "(function(){try{window.dispatchEvent(new Event('puszkomat-pad-mute'));}catch(e){}})()",
                null);
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        // Chromium's Gamepad API inside WebView receives controller button
        // presses from Android key events. They must reach the WebView:
        // swallowing them here makes every button dead while sticks still work.
        // DualSense mic-mute arrives as KEYCODE_MUTE / KEYCODE_VOLUME_MUTE on
        // some Android builds; forward it to the game and consume it.
        if (event != null && isGamepadKeyEvent(event)) {
            int keyCode = event.getKeyCode();
            if (keyCode == KeyEvent.KEYCODE_MUTE || keyCode == KeyEvent.KEYCODE_VOLUME_MUTE) {
                if (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0) {
                    notifyPadMute();
                }
                return true;
            }
        }
        // Only swallow the Sony touchpad Back click so it cannot leave the app.
        if (event != null && event.getKeyCode() == KeyEvent.KEYCODE_BACK
                && isSonyController(event.getDevice())) {
            return true;
        }
        return super.dispatchKeyEvent(event);
    }

    private class LocalAssetClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (uri == null || !ORIGIN.equals(uri.getScheme() + "://" + uri.getHost())) {
                return null;
            }
            String path = uri.getPath();
            if (path == null || path.isEmpty() || "/".equals(path)) path = "/index.html";
            while (path.startsWith("/")) path = path.substring(1);
            if (path.contains("..")) return notFound();

            String mime = mimeFor(path);
            boolean text = mime.startsWith("text/")
                    || mime.equals("application/javascript")
                    || mime.equals("application/json")
                    || mime.equals("image/svg+xml");
            try {
                InputStream stream = getAssets().open(ASSET_ROOT + path);
                return new WebResourceResponse(mime, text ? "utf-8" : null, 200, "OK",
                        new HashMap<>(), stream);
            } catch (IOException e) {
                return notFound();
            }
        }

        private WebResourceResponse notFound() {
            Map<String, String> headers = new HashMap<>();
            headers.put("Cache-Control", "no-store");
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                    headers, new ByteArrayInputStream("Not found".getBytes()));
        }
    }

    private static String mimeFor(String path) {
        String p = path.toLowerCase(Locale.ROOT);
        int dot = p.lastIndexOf('.');
        String ext = dot >= 0 ? p.substring(dot + 1) : "";
        switch (ext) {
            case "html":
            case "htm":
                return "text/html";
            case "js":
            case "mjs":
                return "application/javascript";
            case "css":
                return "text/css";
            case "json":
            case "webmanifest":
                return "application/json";
            case "png":
                return "image/png";
            case "jpg":
            case "jpeg":
                return "image/jpeg";
            case "svg":
                return "image/svg+xml";
            case "ico":
                return "image/x-icon";
            case "woff":
                return "font/woff";
            case "woff2":
                return "font/woff2";
            case "ttf":
                return "font/ttf";
            case "mp3":
                return "audio/mpeg";
            case "ogg":
                return "audio/ogg";
            case "wav":
                return "audio/wav";
            default:
                return "application/octet-stream";
        }
    }
}
