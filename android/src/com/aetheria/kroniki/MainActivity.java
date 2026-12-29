package com.aetheria.kroniki;

import android.annotation.SuppressLint;
import android.annotation.TargetApi;
import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;

/**
 * Kroniki Aetherii — natywna aplikacja Android.
 * Cała gra (świat, walka, HUD, mapa, ekran logowania i wybór klasy) jest rysowana
 * bezpośrednio na Canvas / widżetach Androida. Nie używa WebView ani internetu.
 */
public class MainActivity extends Activity {
    private static final String TAG = "KronikiAetherii";

    private AccountStore store;
    private AccountStore.Account account;
    private GameEngine engine;
    private GameView gameView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setupWindow();
        store = new AccountStore(this);
        showAuth();
        enterImmersiveMode();
    }

    // -----------------------------------------------------------------------
    // Ekran logowania / rejestracji
    // -----------------------------------------------------------------------
    private void showAuth() {
        releaseGame();
        account = null;
        AuthScreen auth = new AuthScreen(this, store, a -> {
            account = a;
            showStart();
        });
        setContentView(auth.build());
        auth.refresh();
    }

    // -----------------------------------------------------------------------
    // Ekran startowy — wybór klasy / kontynuacja zapisu
    // -----------------------------------------------------------------------
    private void showStart() {
        releaseGame();
        if (account == null) { showAuth(); return; }
        StartScreen.Callback cb = new StartScreen.Callback() {
            @Override
            public void onStart(GameData.ClassDef cls, boolean continueSave) {
                startGame(cls, continueSave);
            }

            @Override
            public void onLogout() {
                showAuth();
            }
        };
        StartScreen start = new StartScreen(this, store, account, cb);
        setContentView(start.build());
    }

    // -----------------------------------------------------------------------
    // Gra
    // -----------------------------------------------------------------------
    private void startGame(GameData.ClassDef cls, boolean continueSave) {
        releaseGame();
        engine = new GameEngine(this, store, account);
        boolean loaded = continueSave && engine.startFromSave() && engine.cls != null;
        if (!loaded) engine.startNew(cls);
        engine.paused = false;
        gameView = new GameView(this, engine, new GameView.Host() {
            @Override
            public void onLogoutRequested() {
                Log.i(TAG, "Wylogowanie gracza");
                showAuth();
            }
        });
        setContentView(gameView);
        gameView.requestFocus();
        enterImmersiveMode();
    }

    private void releaseGame() {
        if (gameView != null) {
            gameView.onHostDestroy();
            gameView = null;
        }
        if (engine != null) {
            engine.setListener(null);
            engine = null;
        }
    }

    // -----------------------------------------------------------------------
    // Cykl życia
    // -----------------------------------------------------------------------
    @Override
    protected void onResume() {
        super.onResume();
        if (gameView != null) gameView.onHostResume();
        enterImmersiveMode();
    }

    @Override
    protected void onPause() {
        if (gameView != null) gameView.onHostPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        releaseGame();
        super.onDestroy();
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
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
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
    public void onBackPressed() {
        if (gameView != null) {
            if (gameView.handleBack()) return;
        }
        super.onBackPressed();
    }
}
