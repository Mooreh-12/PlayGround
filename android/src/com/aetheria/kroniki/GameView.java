package com.aetheria.kroniki;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.view.MotionEvent;
import android.view.View;

import java.util.ArrayList;

/**
 * Natywny widok gry — cała rozgrywka rysowana jest bezpośrednio na Canvas
 * (bez WebView, bez przeglądarki, bez internetu). Obsługuje dotyk: joystick,
 * przyciski umiejętności, celowanie, mapę świata, menu i panel administratora.
 */
public final class GameView extends View implements GameEngine.Listener {
    public interface Host { void onLogoutRequested(); }

    static final int OV_NONE = 0, OV_MAP = 1, OV_MENU = 2, OV_ADMIN = 3;
    static final float YS = 0.88f;

    final GameEngine eng;
    final Host host;
    float w, h, d, unit, timeSec;
    private boolean loopRunning = false;
    private long lastNs;
    final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    final Paint tp = new Paint(Paint.ANTI_ALIAS_FLAG);
    final Paint gp = new Paint(Paint.ANTI_ALIAS_FLAG);

    // Sterowanie
    float defaultJoyX, defaultJoyY, joyBaseX, joyBaseY, joyR, joyKnobR;
    float atkX, atkY, atkR;
    final float[] skX = new float[3], skY = new float[3], skR = new float[3];
    float intX, intY, intR;
    final RectF mmRect = new RectF();
    final RectF mapBtnRect = new RectF();
    final RectF menuBtnRect = new RectF();
    private int joyPointer = -1, atkPointer = -1;
    float joyVecX = 0f, joyVecY = 0f, joyKnobX = 0f, joyKnobY = 0f;
    private boolean joyActive = false;

    // Nakładki
    int overlay = OV_NONE;
    final RectF menuPanel = new RectF();
    final RectF adminPanel = new RectF();
    final RectF mapPanel = new RectF();
    final RectF fishPanel = new RectF();
    final RectF mapArea = new RectF();
    final RectF[] menuRects = new RectF[5];
    final RectF[] adminRects = new RectF[10];
    int menuCount = 0;

    // Efekty HUD
    float bannerTimer = 0f;
    String lastZone = null;
    float levelFlash = 0f;
    static final class ToastItem {
        String title, sub; int color; float life;
        ToastItem(String t, String s, int c) { title = t; sub = s; color = c; life = 3.6f; }
    }
    final ArrayList<ToastItem> toasts = new ArrayList<>();

    final WorldPainter worldPainter;
    final HudPainter hudPainter;
    final MenuPainter menuPainter;

    public GameView(Context ctx, GameEngine engine, Host host) {
        super(ctx);
        this.eng = engine;
        this.host = host;
        this.d = ctx.getResources().getDisplayMetrics().density;
        eng.setListener(this);
        for (int i = 0; i < 5; i++) menuRects[i] = new RectF();
        for (int i = 0; i < 10; i++) adminRects[i] = new RectF();
        worldPainter = new WorldPainter(this);
        hudPainter = new HudPainter(this);
        menuPainter = new MenuPainter(this);
        setFocusable(true);
        setFocusableInTouchMode(true);
    }

    @Override
    protected void onSizeChanged(int ww, int hh, int oldw, int oldh) {
        super.onSizeChanged(ww, hh, oldw, oldh);
        w = ww; h = hh; d = getResources().getDisplayMetrics().density;
        unit = 7.6f * d;
        layoutControls();
        layoutOverlayRects();
    }

    private void layoutControls() {
        mmRect.set(w - 128 * d, 10 * d, w - 12 * d, 98 * d);
        mapBtnRect.set(w - 128 * d, 104 * d, w - 72 * d, 128 * d);
        menuBtnRect.set(w - 66 * d, 104 * d, w - 12 * d, 128 * d);
        defaultJoyX = 96 * d; defaultJoyY = h - 88 * d;
        joyR = 48 * d; joyKnobR = 22 * d;
        if (!joyActive) { joyBaseX = defaultJoyX; joyBaseY = defaultJoyY; }
        atkX = w - 78 * d; atkY = h - 84 * d; atkR = 36 * d;
        skX[0] = w - 154 * d; skY[0] = h - 66 * d; skR[0] = 23 * d;
        skX[1] = w - 164 * d; skY[1] = h - 126 * d; skR[1] = 23 * d;
        skX[2] = w - 112 * d; skY[2] = h - 158 * d; skR[2] = 23 * d;
        intX = w - 56 * d; intY = h - 166 * d; intR = 23 * d;
    }

    void layoutOverlayRects() {
        if (w <= 0 || h <= 0) return;
        // Menu
        float mw = Math.min(w - 24 * d, 560 * d);
        float mh = Math.min(h - 16 * d, 336 * d);
        menuPanel.set(w * 0.5f - mw * 0.5f, h * 0.5f - mh * 0.5f, w * 0.5f + mw * 0.5f, h * 0.5f + mh * 0.5f);
        float bx = menuPanel.left + mw * 0.54f;
        float bw = mw * 0.42f;
        float bh = Math.min(34 * d, (mh - 64 * d) / 5.6f);
        float by = menuPanel.top + 54 * d;
        float gap = Math.max(4 * d, bh * 0.24f);
        for (int i = 0; i < 5; i++) {
            float top = by + i * (bh + gap);
            menuRects[i].set(bx, top, bx + bw, top + bh);
        }
        menuCount = eng.admin ? 5 : 4;

        // Admin
        float aw = Math.min(w - 20 * d, 780 * d);
        float ah = Math.min(h - 14 * d, 352 * d);
        adminPanel.set(w * 0.5f - aw * 0.5f, h * 0.5f - ah * 0.5f, w * 0.5f + aw * 0.5f, h * 0.5f + ah * 0.5f);
        float pad = 12 * d;
        float colW = (aw - pad * 3) / 2f;
        float rowH = Math.max(26 * d, Math.min(40 * d, (ah - 64 * d) / 5.4f));
        float rgap = Math.max(4 * d, rowH * 0.16f);
        for (int i = 0; i < 10; i++) {
            int col = i % 2, row = i / 2;
            float l = adminPanel.left + pad + col * (colW + pad);
            float top = adminPanel.top + 52 * d + row * (rowH + rgap);
            adminRects[i].set(l, top, l + colW, top + rowH);
        }

        // Mapa
        float pw = Math.min(w - 16 * d, 900 * d);
        float ph = Math.min(h - 16 * d, 430 * d);
        mapPanel.set(w * 0.5f - pw * 0.5f, h * 0.5f - ph * 0.5f, w * 0.5f + pw * 0.5f, h * 0.5f + ph * 0.5f);
        float sideW = pw * 0.31f;
        mapArea.set(mapPanel.left + 14 * d, mapPanel.top + 46 * d, mapPanel.right - sideW - 6 * d, mapPanel.bottom - 24 * d);

        // Rybołówstwo
        float fw = Math.min(w - 60 * d, 460 * d);
        float fh = 148 * d;
        fishPanel.set(w * 0.5f - fw * 0.5f, h * 0.42f - fh * 0.5f, w * 0.5f + fw * 0.5f, h * 0.42f + fh * 0.5f);
    }

    // -----------------------------------------------------------------------
    // Pętla gry
    // -----------------------------------------------------------------------
    private final Runnable frame = new Runnable() {
        @Override public void run() {
            if (!loopRunning) return;
            long now = System.nanoTime();
            float dt = (now - lastNs) / 1_000_000_000f;
            lastNs = now;
            if (dt > 0.05f) dt = 0.05f;
            if (dt < 0f) dt = 0f;
            timeSec += dt;

            if (joyPointer != -1) { eng.moveX = joyVecX; eng.moveY = joyVecY; }
            else { eng.moveX = 0f; eng.moveY = 0f; }
            if (atkPointer != -1 && overlay == OV_NONE && !eng.fishing && !eng.dead) {
                if (eng.target != null && !eng.target.dead) {
                    eng.facing = (float) Math.atan2(eng.target.z - eng.z, eng.target.x - eng.x);
                }
                eng.basicAttack();
            }
            eng.paused = overlay != OV_NONE;
            eng.update(dt);

            if (!eng.dead && !eng.fishing) {
                String zn = eng.currentZone().name;
                if (!zn.equals(lastZone)) { lastZone = zn; bannerTimer = 3.4f; }
            }
            if (bannerTimer > 0f) bannerTimer -= dt;
            if (levelFlash > 0f) levelFlash -= dt;
            for (int i = toasts.size() - 1; i >= 0; i--) {
                toasts.get(i).life -= dt;
                if (toasts.get(i).life <= 0f) toasts.remove(i);
            }
            invalidate();
            postOnAnimation(this);
        }
    };

    private void startLoop() {
        if (loopRunning || eng == null) return;
        loopRunning = true;
        lastNs = System.nanoTime();
        removeCallbacks(frame);
        postOnAnimation(frame);
    }

    private void stopLoop() {
        loopRunning = false;
        removeCallbacks(frame);
    }

    public void onHostPause() {
        stopLoop();
        if (eng != null) eng.save();
    }

    public void onHostResume() {
        startLoop();
    }

    public void onHostDestroy() {
        stopLoop();
        if (eng != null) eng.save();
    }

    @Override
    protected void onAttachedToWindow() {
        super.onAttachedToWindow();
        startLoop();
    }

    @Override
    protected void onDetachedFromWindow() {
        stopLoop();
        super.onDetachedFromWindow();
    }

    // -----------------------------------------------------------------------
    // Rysowanie
    // -----------------------------------------------------------------------
    @Override
    protected void onDraw(Canvas cv) {
        super.onDraw(cv);
        if (eng == null || w <= 0 || h <= 0) return;
        worldPainter.draw(cv);
        hudPainter.draw(cv);
        if (overlay == OV_MAP) hudPainter.drawMap(cv);
        else if (overlay == OV_MENU) menuPainter.drawMenu(cv);
        else if (overlay == OV_ADMIN) menuPainter.drawAdmin(cv);
        if (eng.fishing) hudPainter.drawFishing(cv);
        if (eng.dead) hudPainter.drawDeath(cv);
        hudPainter.drawToasts(cv);
    }

    // -----------------------------------------------------------------------
    // Dotyk
    // -----------------------------------------------------------------------
    private static float dist(float ax, float ay, float bx, float by) {
        float dx = ax - bx, dy = ay - by;
        return (float) Math.sqrt(dx * dx + dy * dy);
    }

    private void resetInputs() {
        joyPointer = -1; atkPointer = -1;
        joyVecX = 0f; joyVecY = 0f; joyKnobX = 0f; joyKnobY = 0f;
        joyActive = false;
        joyBaseX = defaultJoyX; joyBaseY = defaultJoyY;
        if (eng != null) { eng.moveX = 0f; eng.moveY = 0f; }
    }

    private void updateJoy(float x, float y) {
        float dx = x - joyBaseX, dy = y - joyBaseY;
        float len = (float) Math.sqrt(dx * dx + dy * dy);
        if (len > joyR) { dx = dx / len * joyR; dy = dy / len * joyR; len = joyR; }
        joyKnobX = dx; joyKnobY = dy;
        float nx = dx / joyR, ny = dy / joyR;
        if (Math.abs(nx) < 0.12f && Math.abs(ny) < 0.12f) { nx = 0f; ny = 0f; }
        joyVecX = nx; joyVecY = ny;
    }

    @Override
    public boolean onTouchEvent(MotionEvent e) {
        if (eng == null) return true;
        int action = e.getActionMasked();
        if (action == MotionEvent.ACTION_DOWN || action == MotionEvent.ACTION_POINTER_DOWN) {
            handleDown(e, e.getActionIndex());
        } else if (action == MotionEvent.ACTION_MOVE) {
            int jp = joyPointer == -1 ? -1 : e.findPointerIndex(joyPointer);
            if (jp >= 0) updateJoy(e.getX(jp), e.getY(jp));
        } else if (action == MotionEvent.ACTION_UP || action == MotionEvent.ACTION_POINTER_UP) {
            handleUp(e.getPointerId(e.getActionIndex()));
        } else if (action == MotionEvent.ACTION_CANCEL) {
            resetInputs();
        }
        return true;
    }

    private void handleDown(MotionEvent e, int idx) {
        int id = e.getPointerId(idx);
        float x = e.getX(idx), y = e.getY(idx);
        if (eng.fishing) {
            if (eng.fishResultTimer <= 0f) eng.reelFishing();
            return;
        }
        if (eng.dead) return;
        if (overlay != OV_NONE) { handleOverlayDown(x, y); return; }
        if (mapBtnRect.contains(x, y)) { openOverlay(OV_MAP); return; }
        if (menuBtnRect.contains(x, y)) { openOverlay(OV_MENU); return; }
        if (mmRect.contains(x, y)) { openOverlay(OV_MAP); return; }

        if (dist(x, y, atkX, atkY) <= atkR * 1.25f) {
            atkPointer = id;
            if (eng.target != null && !eng.target.dead) {
                eng.facing = (float) Math.atan2(eng.target.z - eng.z, eng.target.x - eng.x);
            }
            eng.basicAttack();
            return;
        }
        for (int k = 0; k < 3; k++) {
            if (dist(x, y, skX[k], skY[k]) <= skR[k] * 1.35f) {
                if (eng.target != null && !eng.target.dead) {
                    eng.facing = (float) Math.atan2(eng.target.z - eng.z, eng.target.x - eng.x);
                }
                eng.castSkill(k + 1);
                return;
            }
        }
        if (dist(x, y, intX, intY) <= intR * 1.4f) { eng.interact(); return; }
        if (x < w * 0.42f && y > h * 0.42f) {
            joyPointer = id;
            joyActive = true;
            joyBaseX = x; joyBaseY = y;
            joyKnobX = 0f; joyKnobY = 0f; joyVecX = 0f; joyVecY = 0f;
            return;
        }
        // Wybór celu w świecie
        float wx = eng.x + (x - w * 0.5f) / unit;
        float wz = eng.z + (y - h * 0.5f) / (unit * YS);
        eng.tapWorld(wx, wz);
    }

    private void handleUp(int pointerId) {
        if (pointerId == joyPointer) {
            joyPointer = -1;
            joyActive = false;
            joyVecX = 0f; joyVecY = 0f; joyKnobX = 0f; joyKnobY = 0f;
            joyBaseX = defaultJoyX; joyBaseY = defaultJoyY;
            eng.moveX = 0f; eng.moveY = 0f;
        }
        if (pointerId == atkPointer) atkPointer = -1;
    }

    void openOverlay(int mode) {
        if (eng.fishing) { eng.fishing = false; eng.fishResultText = ""; eng.fishResultTimer = 0f; }
        overlay = mode;
        resetInputs();
        layoutOverlayRects();
        eng.paused = mode != OV_NONE;
        invalidate();
    }

    void closeOverlay() {
        overlay = OV_NONE;
        eng.paused = false;
        invalidate();
    }

    /** Obsługa przycisku Wstecz: zamyka nakładkę, anuluje wędkowanie lub otwiera menu. */
    public boolean handleBack() {
        if (eng == null) return false;
        if (eng.fishing) {
            eng.fishing = false;
            eng.fishResultText = "";
            eng.fishResultTimer = 0f;
            invalidate();
            return true;
        }
        if (overlay == OV_MENU) { closeOverlay(); return true; }
        if (overlay != OV_NONE) { closeOverlay(); return true; }
        openOverlay(OV_MENU);
        return true;
    }

    private void handleOverlayDown(float x, float y) {
        if (overlay == OV_MAP) { closeOverlay(); return; }
        if (overlay == OV_MENU) {
            for (int i = 0; i < menuCount; i++) {
                if (menuRects[i].contains(x, y)) { performMenuAction(i); return; }
            }
            return;
        }
        if (overlay == OV_ADMIN) {
            for (int i = 0; i < 10; i++) {
                if (adminRects[i].contains(x, y)) { performAdminAction(i); return; }
            }
        }
    }

    private void performMenuAction(int slot) {
        switch (slot) {
            case 0: closeOverlay(); break;
            case 1: eng.usePotion(); break;
            case 2:
                eng.save();
                addToast("Zapisano grę", "Postęp zapisany na tym urządzeniu.", GameData.C_GREEN);
                break;
            case 3: eng.logout(); break;
            case 4: if (eng.admin) openOverlay(OV_ADMIN); break;
            default: break;
        }
    }

    private void performAdminAction(int i) {
        switch (i) {
            case 0: eng.cycleTime(); break;
            case 1: eng.cycleWeather(); break;
            case 2: eng.cycleXpMult(); break;
            case 3: eng.cycleGoldMult(); break;
            case 4: eng.adminHeal(); break;
            case 5: eng.adminAddXp(); break;
            case 6: eng.adminSummonBoss(); break;
            case 7: eng.adminTeleportHub(); break;
            case 8: eng.adminTeleportZone(6); break;
            case 9: openOverlay(OV_MENU); break;
            default: break;
        }
    }

    // -----------------------------------------------------------------------
    // GameEngine.Listener
    // -----------------------------------------------------------------------
    @Override
    public void onToast(String title, String sub, int color) {
        addToast(title, sub, color);
    }

    @Override
    public void onLevelUp(int level) {
        levelFlash = 1.6f;
    }

    @Override
    public void onLogout() {
        stopLoop();
        resetInputs();
        if (host != null) host.onLogoutRequested();
    }

    public void addToast(String title, String sub, int color) {
        toasts.add(new ToastItem(title, sub, color));
        while (toasts.size() > 4) toasts.remove(0);
    }
}
