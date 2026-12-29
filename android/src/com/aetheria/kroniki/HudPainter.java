package com.aetheria.kroniki;

import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;

import java.util.Locale;

/** Rysuje HUD, minimapę, sterowanie dotykowe, mapę świata, wędkowanie, śmierć i powiadomienia. */
final class HudPainter {
    private final GameView g;
    private final GameEngine eng;
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint tp = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint gp = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final RectF r = new RectF();
    private final Path path = new Path();
    private float w, h, d, U;

    private static final String[][] SHORT = {
        {"Cios", "Wir", "Zew"},
        {"Strzał", "Salwa", "Wdzięk"},
        {"Kula", "Burza", "Bariera"},
        {"Grom", "Krąg", "Błog."},
    };

    HudPainter(GameView view) {
        this.g = view;
        this.eng = view.eng;
    }

    void draw(Canvas cv) {
        w = g.w; h = g.h; d = g.d; U = g.unit;
        drawBanner(cv);
        drawPlayerFrame(cv);
        drawQuestTracker(cv);
        drawMinimap(cv);
        drawTopButtons(cv);
        if (g.overlay == GameView.OV_NONE) {
            drawInteractPrompt(cv);
            drawControls(cv);
        }
    }

    private void shadowText(Canvas cv, String s, float x, float y, float sizePx, int color, Paint.Align align, boolean serif, boolean bold) {
        tp.setShader(null);
        tp.setTypeface(serif ? (bold ? Ui.SERIF_BOLD : Ui.SERIF) : (bold ? Ui.SANS_BOLD : Ui.SANS));
        tp.setTextSize(sizePx);
        tp.setTextAlign(align);
        tp.setStyle(Paint.Style.FILL);
        tp.setColor(color);
        tp.setShadowLayer(2.4f * d, 0f, 1.3f * d, 0xCC000000);
        cv.drawText(s == null ? "" : s, x, y, tp);
        tp.setShadowLayer(0, 0, 0, 0);
    }

    // -----------------------------------------------------------------------
    // Pasek gracza
    // -----------------------------------------------------------------------
    private void drawPlayerFrame(Canvas cv) {
        float l = 10 * d, t = 8 * d, rr = l + 250 * d, bb = t + 74 * d;
        p.setShader(new LinearGradient(l, t, rr, bb, new int[]{0xF21C2436, 0xF20A0E17}, null, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
        cv.drawRoundRect(l, t, rr, bb, 12 * d, 12 * d, p);
        p.setShader(null);
        Draw.roundRect(cv, p, l, t, rr, bb, 12 * d, 0x00000000, 0x77E6C375, 1.4f * d);

        int c = eng.cls.color;
        float ex = l + 38 * d, ey = t + 37 * d, er = 23 * d;
        gp.setShader(new RadialGradient(ex - er * 0.3f, ey - er * 0.35f, er * 1.5f,
                new int[]{Draw.blend(c, 0xFFFFFFFF, 0.35f), c, Draw.blend(c, 0xFF000000, 0.5f)},
                new float[]{0f, 0.6f, 1f}, Shader.TileMode.CLAMP));
        cv.drawCircle(ex, ey, er, gp);
        gp.setShader(null);
        Draw.ovalStroke(cv, p, ex, ey, er, er, GameData.C_GOLD, 2f * d);
        drawClassGlyph(cv, ex, ey, er * 0.62f, 0xFF16110A, eng.cls.kind);

        float tx = l + 70 * d;
        shadowText(cv, eng.nick, tx, t + 25 * d, 11.5f * d, GameData.C_GOLD_B, Paint.Align.LEFT, true, true);
        shadowText(cv, eng.cls.name + " · poziom " + eng.level, tx, t + 37 * d, 8f * d, GameData.C_MUTED, Paint.Align.LEFT, false, false);

        float bx1 = tx, bx2 = rr - 12 * d;
        float bw = bx2 - bx1;
        // HP
        Draw.roundRect(cv, p, bx1, t + 43 * d, bx2, t + 51.5f * d, 3 * d, 0xDD05070C, 0, 0);
        float hpFrac = Math.max(0f, Math.min(1f, eng.hp / (float) eng.maxHp()));
        if (hpFrac > 0) {
            Draw.roundRect(cv, p, bx1 + d, t + 44 * d, bx1 + d + (bw - 2 * d) * hpFrac, t + 50.5f * d, 2.4f * d, GameData.C_HP, 0, 0);
            Draw.roundRect(cv, p, bx1 + d, t + 44 * d, bx1 + d + (bw - 2 * d) * hpFrac, t + 46.5f * d, 1.5f * d, 0x55FFFFFF, 0, 0);
        }
        tp.setShader(null); tp.setTypeface(Ui.SANS_BOLD); tp.setTextSize(6.6f * d); tp.setColor(0xFFFFFFFF); tp.setTextAlign(Paint.Align.RIGHT);
        tp.setShadowLayer(1.5f * d, 0, 1.2f * d, 0xDD000000);
        cv.drawText(eng.hp + " / " + eng.maxHp(), bx2 - 4 * d, t + 49.3f * d, tp);
        tp.setShadowLayer(0, 0, 0, 0);
        // MP
        Draw.roundRect(cv, p, bx1, t + 54 * d, bx2, t + 60.5f * d, 2.6f * d, 0xDD05070C, 0, 0);
        float mpFrac = Math.max(0f, Math.min(1f, eng.mp / (float) Math.max(1, eng.maxMp())));
        if (mpFrac > 0) Draw.roundRect(cv, p, bx1 + d, t + 55 * d, bx1 + d + (bw - 2 * d) * mpFrac, t + 59.5f * d, 2f * d, GameData.C_MP, 0, 0);
        // XP
        Draw.roundRect(cv, p, bx1, t + 63 * d, bx2, t + 66.5f * d, 1.8f * d, 0xDD05070C, 0, 0);
        float xpNeed = GameData.xpToNext(eng.level);
        float xpFrac = Math.max(0f, Math.min(1f, eng.xp / xpNeed));
        if (xpFrac > 0) Draw.roundRect(cv, p, bx1 + d * 0.6f, t + 63.6f * d, bx1 + d * 0.6f + (bw - 1.2f * d) * xpFrac, t + 65.9f * d, 1.4f * d, GameData.C_XP, 0, 0);
    }

    static void drawClassGlyph(Canvas cv, float cx, float cy, float s, int color) {
        // uproszczone godło klasy (rysowane prymitywami)
    }

    private void drawClassGlyph(Canvas cv, float cx, float cy, float s, int color, int kind) {
        p.setShader(null);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setColor(color);
        if (kind == 0) { // miecz
            p.setStrokeWidth(s * 0.2f);
            cv.drawLine(cx - s * 0.65f, cy + s * 0.65f, cx + s * 0.65f, cy - s * 0.65f, p);
            cv.drawLine(cx - s * 0.55f, cy - s * 0.15f, cx + s * 0.0f, cy + s * 0.45f, p);
        } else if (kind == 1) { // łuk
            p.setStrokeWidth(s * 0.18f);
            r.set(cx - s * 0.75f, cy - s * 0.85f, cx + s * 0.55f, cy + s * 0.85f);
            cv.drawArc(r, -70, 140, false, p);
            p.setStrokeWidth(s * 0.1f);
            cv.drawLine(cx - s * 0.25f, cy - s * 0.8f, cx - s * 0.25f, cy + s * 0.8f, p);
            cv.drawLine(cx - s * 0.6f, cy, cx + s * 0.55f, cy, p);
        } else if (kind == 2) { // gwiazda / kryształ
            p.setStrokeWidth(s * 0.18f);
            cv.drawLine(cx, cy - s * 0.85f, cx, cy + s * 0.85f, p);
            cv.drawLine(cx - s * 0.75f, cy, cx + s * 0.75f, cy, p);
            cv.drawLine(cx - s * 0.45f, cy - s * 0.45f, cx + s * 0.45f, cy + s * 0.45f, p);
            cv.drawLine(cx + s * 0.45f, cy - s * 0.45f, cx - s * 0.45f, cy + s * 0.45f, p);
        } else { // słońce / krzyż
            p.setStrokeWidth(s * 0.2f);
            cv.drawLine(cx, cy - s * 0.85f, cx, cy + s * 0.85f, p);
            cv.drawLine(cx - s * 0.65f, cy - s * 0.25f, cx + s * 0.65f, cy - s * 0.25f, p);
            Draw.ovalStroke(cv, p, cx, cy - s * 0.25f, s * 0.55f, s * 0.55f, color, s * 0.16f);
        }
        p.setStyle(Paint.Style.FILL);
    }

    // -----------------------------------------------------------------------
    // Baner strefy
    // -----------------------------------------------------------------------
    private void drawBanner(Canvas cv) {
        if (g.bannerTimer <= 0f || eng.dead || eng.fishing) return;
        float a = Math.min(1f, g.bannerTimer / 0.6f) * Math.min(1f, (3.4f - g.bannerTimer) / 0.35f + 0.15f);
        a = Math.max(0f, Math.min(1f, a));
        int al = (int) (a * 255);
        float cx = (260 * d + (w - 128 * d)) * 0.5f;
        GameData.ZoneDef zn = eng.currentZone();
        shadowText(cv, "K R A I N A", cx, 28 * d, 7.5f * d, Draw.alpha(GameData.C_GOLD, al), Paint.Align.CENTER, false, true);
        shadowText(cv, zn.name, cx, 50 * d, 20 * d, Draw.alpha(GameData.C_GOLD_B, al), Paint.Align.CENTER, true, true);
        shadowText(cv, zn.sub, cx, 64 * d, 8.6f * d, Draw.alpha(0xFFD8CEBC, (int) (al * 0.9f)), Paint.Align.CENTER, false, false);
    }

    // -----------------------------------------------------------------------
    // Dziennik zadań
    // -----------------------------------------------------------------------
    private void drawQuestTracker(Canvas cv) {
        float l = 10 * d, t = 88 * d, width = 240 * d;
        float maxTextW = width - 22 * d;
        tp.setTypeface(Ui.SANS);
        tp.setTextSize(8f * d);
        String desc = eng.questDesc();
        int lines = 1;
        String[] words = desc.split(" ");
        StringBuilder line = new StringBuilder();
        for (String word : words) {
            String test = line.length() == 0 ? word : line + " " + word;
            if (tp.measureText(test) > maxTextW && line.length() > 0) { lines++; line.setLength(0); line.append(word); }
            else { line.setLength(0); line.append(test); }
        }
        lines = Math.min(lines, 2);
        float height = 20 * d + 14 * d + lines * 10.5f * d + 15 * d;
        p.setShader(new LinearGradient(l, t, l, t + height, new int[]{0xCC0D1320, 0xAA090D15}, null, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
        cv.drawRoundRect(l, t, l + width, t + height, 9 * d, 9 * d, p);
        p.setShader(null);
        Draw.roundRect(cv, p, l, t, l + width, t + height, 9 * d, 0x00000000, 0x44E6C375, 1.1f * d);
        Draw.roundRect(cv, p, l, t + 6 * d, l + 3 * d, t + height - 6 * d, 1.5f * d, GameData.C_GOLD, 0, 0);
        Draw.text(cv, tp, "Z A D A N I E", l + 12 * d, t + 14 * d, 6.8f * d, GameData.C_GOLD, Ui.SANS_BOLD, Paint.Align.LEFT);
        Draw.text(cv, tp, eng.questTitle(), l + 12 * d, t + 29 * d, 10.5f * d, 0xFFFFF2DA, Ui.SERIF_BOLD, Paint.Align.LEFT);
        Draw.wrapped(cv, tp, desc, l + 12 * d, t + 41 * d, maxTextW, 8f * d, 0xFFBDB4A2, Ui.SANS, Paint.Align.LEFT, 10.5f * d, 2);
        String prog = eng.questProgressText();
        Draw.text(cv, tp, prog, l + 12 * d, t + height - 8 * d, 7.8f * d, GameData.C_GOLD_B, Ui.SANS_BOLD, Paint.Align.LEFT);
        if (eng.questActive && eng.questIndex < GameData.QUESTS.length) {
            GameData.QuestDef q = GameData.QUESTS[eng.questIndex];
            float frac = Math.max(0f, Math.min(1f, eng.questProgress / (float) q.need));
            float bw = width - 24 * d;
            Draw.roundRect(cv, p, l + 12 * d, t + height - 5.5f * d, l + 12 * d + bw, t + height - 3.5f * d, 1 * d, 0x55000000, 0, 0);
            if (frac > 0) Draw.roundRect(cv, p, l + 12 * d, t + height - 5.5f * d, l + 12 * d + bw * frac, t + height - 3.5f * d, 1 * d, GameData.C_GOLD, 0, 0);
        }
    }

    // -----------------------------------------------------------------------
    // Minimapa
    // -----------------------------------------------------------------------
    private void drawMinimap(Canvas cv) {
        RectF rr = g.mmRect;
        p.setShader(new LinearGradient(rr.left, rr.top, rr.right, rr.bottom, new int[]{0xEE131B2B, 0xEE070B12}, null, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
        cv.drawRoundRect(rr, 10 * d, 10 * d, p);
        p.setShader(null);
        Draw.roundRect(cv, p, rr.left, rr.top, rr.right, rr.bottom, 10 * d, 0x00000000, 0x88E6C375, 1.4f * d);
        float cx = rr.centerX(), cy = rr.centerY() + 1 * d;
        float R = Math.min(rr.width(), rr.height()) * 0.44f;
        drawWorldMapContent(cv, cx, cy, R, false);
        Draw.text(cv, tp, "MAPA", rr.left + 7 * d, rr.top + 11 * d, 6.4f * d, 0xCCE6C375, Ui.SANS_BOLD, Paint.Align.LEFT);
    }

    private void drawTopButtons(Canvas cv) {
        Draw.roundRect(cv, p, g.mapBtnRect.left, g.mapBtnRect.top, g.mapBtnRect.right, g.mapBtnRect.bottom, 7 * d, 0xCC0D1320, 0x66E6C375, 1.1f * d);
        Draw.text(cv, tp, "MAPA", g.mapBtnRect.centerX(), g.mapBtnRect.centerY() + 3 * d, 7.6f * d, GameData.C_GOLD_B, Ui.SANS_BOLD, Paint.Align.CENTER);
        Draw.roundRect(cv, p, g.menuBtnRect.left, g.menuBtnRect.top, g.menuBtnRect.right, g.menuBtnRect.bottom, 7 * d, 0xCC0D1320, 0x66E6C375, 1.1f * d);
        Draw.text(cv, tp, "MENU", g.menuBtnRect.centerX(), g.menuBtnRect.centerY() + 3 * d, 7.6f * d, GameData.C_GOLD_B, Ui.SANS_BOLD, Paint.Align.CENTER);
    }

    /** Rysuje zawartość mapy świata (wspólną dla minimapy i dużej mapy). */
    private void drawWorldMapContent(Canvas cv, float cx, float cy, float R, boolean big) {
        float scale = R / 90f;
        gp.setShader(new RadialGradient(cx - R * 0.25f, cy - R * 0.3f, R * 1.4f,
                new int[]{0xFF1C3329, 0xFF0C1815}, new float[]{0f, 1f}, Shader.TileMode.CLAMP));
        cv.drawCircle(cx, cy, R, gp);
        gp.setShader(null);

        cv.save();
        path.reset();
        path.addCircle(cx, cy, R - 1.5f * d, Path.Direction.CW);
        cv.clipPath(path);
        float hubX = cx + (GameEngine.HUB_X - GameData.WORLD_CX) * scale;
        float hubY = cy + (GameEngine.HUB_Z - GameData.WORLD_CZ) * scale;
        for (GameData.ZoneDef zn : GameData.ZONES) {
            float zx = cx + (zn.x - GameData.WORLD_CX) * scale;
            float zy = cy + (zn.z - GameData.WORLD_CZ) * scale;
            float zr = (zn == GameData.ZONES[2] ? 16f : 20f) * scale;
            Draw.oval(cv, p, zx, zy, zr, zr * 0.92f, Draw.alpha(zn.ground2, 200));
            if (zn == GameData.ZONES[2]) Draw.oval(cv, p, zx, zy, zr * 0.86f, zr * 0.78f, 0xCC2C7387);
        }
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.2f * d);
        p.setColor(0x33E8D2A0);
        for (int i = 1; i < GameData.ZONES.length; i++) {
            GameData.ZoneDef zn = GameData.ZONES[i];
            cv.drawLine(hubX, hubY, cx + (zn.x - GameData.WORLD_CX) * scale, cy + (zn.z - GameData.WORLD_CZ) * scale, p);
        }
        p.setStyle(Paint.Style.FILL);
        // potwory
        for (GameEngine.Mob m : eng.mobs) {
            if (m.dead) continue;
            float mx = cx + (m.x - GameData.WORLD_CX) * scale;
            float my = cy + (m.z - GameData.WORLD_CZ) * scale;
            int col = m.def.kind == 8 ? 0xCCB79BFF : (m.def.kind == 7 ? 0xFFFF7A3A : 0xCCE05048);
            float dot = (m.def.kind == 7 ? 2.6f : (m.def.kind == 8 ? 1.9f : 1.5f)) * (big ? 1.5f : 1f) * d;
            Draw.oval(cv, p, mx, my, dot, dot, col);
        }
        // NPC
        Draw.oval(cv, p, cx + (GameEngine.ALDRIC_X - GameData.WORLD_CX) * scale, cy + (GameEngine.ALDRIC_Z - GameData.WORLD_CZ) * scale, 2.2f * d * (big ? 1.4f : 1f), 2.2f * d * (big ? 1.4f : 1f), 0xFFFFE08A);
        Draw.oval(cv, p, cx + (GameEngine.DOBROMIR_X - GameData.WORLD_CX) * scale, cy + (GameEngine.DOBROMIR_Z - GameData.WORLD_CZ) * scale, 2.0f * d * (big ? 1.4f : 1f), 2.0f * d * (big ? 1.4f : 1f), 0xFF8FD8FF);
        // gracz
        float px = cx + (eng.x - GameData.WORLD_CX) * scale;
        float py = cy + (eng.z - GameData.WORLD_CZ) * scale;
        float ps = (big ? 7.5f : 5f) * d;
        float fx = (float) Math.cos(eng.facing), fz = (float) Math.sin(eng.facing);
        path.reset();
        path.moveTo(px + fx * ps * 1.25f, py + fz * ps * 1.25f);
        path.lineTo(px - fx * ps * 0.7f - fz * ps * 0.7f, py - fz * ps * 0.7f + fx * ps * 0.7f);
        path.lineTo(px - fx * ps * 0.7f + fz * ps * 0.7f, py - fz * ps * 0.7f - fx * ps * 0.7f);
        path.close();
        p.setColor(0xFFFFFFFF); cv.drawPath(path, p);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.5f * d); p.setColor(GameData.C_GOLD);
        cv.drawPath(path, p); p.setStyle(Paint.Style.FILL);
        cv.restore();

        Draw.ovalStroke(cv, p, cx, cy, R, R, GameData.C_GOLD, (big ? 2.2f : 1.6f) * d);
        // róża wiatrów
        Draw.text(cv, tp, "N", cx, cy - R + 10 * d, (big ? 8.5f : 6.5f) * d, GameData.C_GOLD_B, Ui.SANS_BOLD, Paint.Align.CENTER);
        if (big) {
            for (GameData.ZoneDef zn : GameData.ZONES) {
                float zx = cx + (zn.x - GameData.WORLD_CX) * scale;
                float zy = cy + (zn.z - GameData.WORLD_CZ) * scale;
                boolean cur = zn == eng.currentZone();
                shadowText(cv, zn.name, zx, zy - 5 * d, 7.0f * d, cur ? GameData.C_GOLD_B : 0xFFEFE7D6, Paint.Align.CENTER, true, true);
                Draw.oval(cv, p, zx, zy, 2.2f * d, 2.2f * d, cur ? GameData.C_GOLD_B : zn.accent);
            }
        }
    }

    // -----------------------------------------------------------------------
    // Sterowanie
    // -----------------------------------------------------------------------
    private void drawControls(Canvas cv) {
        // Joystick
        float jx = g.joyBaseX, jy = g.joyBaseY, jr = g.joyR;
        Draw.oval(cv, p, jx, jy, jr * 1.08f, jr * 1.08f, 0x33101826);
        Draw.ovalStroke(cv, p, jx, jy, jr, jr, 0x88E6C375, 2f * d);
        Draw.ovalStroke(cv, p, jx, jy, jr * 0.62f, jr * 0.62f, 0x33FFFFFF, 1.2f * d);
        float kx = jx + g.joyKnobX, ky = jy + g.joyKnobY;
        gp.setShader(new RadialGradient(kx - g.joyKnobR * 0.3f, ky - g.joyKnobR * 0.35f, g.joyKnobR * 1.6f,
                new int[]{0xFFFFE7AD, 0xFFDDB15B, 0xFF7C5A24}, new float[]{0f, 0.6f, 1f}, Shader.TileMode.CLAMP));
        cv.drawCircle(kx, ky, g.joyKnobR, gp);
        gp.setShader(null);
        Draw.ovalStroke(cv, p, kx, ky, g.joyKnobR, g.joyKnobR, 0xBBFFF0C2, 1.6f * d);

        // Przycisk ataku
        float ar = g.atkR;
        gp.setShader(new RadialGradient(g.atkX - ar * 0.25f, g.atkY - ar * 0.3f, ar * 1.5f,
                new int[]{0xFF7A2A26, 0xFF45161A, 0xFF220B0E}, new float[]{0f, 0.6f, 1f}, Shader.TileMode.CLAMP));
        cv.drawCircle(g.atkX, g.atkY, ar, gp);
        gp.setShader(null);
        Draw.ovalStroke(cv, p, g.atkX, g.atkY, ar, ar, GameData.C_GOLD, 2.8f * d);
        Draw.ovalStroke(cv, p, g.atkX, g.atkY, ar * 0.86f, ar * 0.86f, 0x44FFE4A6, 1.2f * d);
        // miecz na przycisku
        p.setStyle(Paint.Style.STROKE); p.setStrokeCap(Paint.Cap.ROUND);
        p.setStrokeWidth(ar * 0.13f); p.setColor(0xFFFFF0D0);
        cv.drawLine(g.atkX - ar * 0.36f, g.atkY + ar * 0.36f, g.atkX + ar * 0.34f, g.atkY - ar * 0.4f, p);
        p.setStrokeWidth(ar * 0.1f); p.setColor(GameData.C_GOLD);
        cv.drawLine(g.atkX - ar * 0.38f, g.atkY - ar * 0.05f, g.atkX - ar * 0.02f, g.atkY + ar * 0.32f, p);
        p.setStyle(Paint.Style.FILL);
        Draw.text(cv, tp, "ATAK", g.atkX, g.atkY + ar * 0.72f, 7.4f * d, GameData.C_GOLD_B, Ui.SANS_BOLD, Paint.Align.CENTER);

        // Umiejętności
        for (int k = 0; k < 3; k++) {
            float x = g.skX[k], y = g.skY[k], rr = g.skR[k];
            int idx = k + 1;
            float cd = Math.max(0f, eng.skillCd[idx]);
            int cost = eng.skillCost(idx);
            boolean ready = cd <= 0f && eng.mp >= cost;
            Draw.oval(cv, p, x, y, rr, rr, ready ? 0xEE132033 : 0xDD0B0F17);
            Draw.ovalStroke(cv, p, x, y, rr, rr, ready ? Draw.blend(eng.cls.color, 0xFFFFFFFF, 0.1f) : 0x66707A8E, 2f * d);
            int numCol = ready ? GameData.C_GOLD_B : (cd > 0 ? 0xFF8C8578 : 0xFF6E9BD8);
            Draw.text(cv, tp, String.valueOf(idx), x, y - 1 * d, 11 * d, numCol, Ui.SANS_BOLD, Paint.Align.CENTER);
            Draw.text(cv, tp, SHORT[eng.cls.kind][k], x, y + rr * 0.55f, 6.3f * d, ready ? 0xFFD6CCBA : 0xFF7F7A70, Ui.SANS_BOLD, Paint.Align.CENTER);
            if (cd > 0f) {
                Draw.oval(cv, p, x, y, rr - 1.5f * d, rr - 1.5f * d, 0x88000000);
                Draw.text(cv, tp, String.format(Locale.ROOT, "%.0f", Math.ceil(cd)), x, y + 3.5f * d, 10 * d, GameData.C_GOLD_B, Ui.SANS_BOLD, Paint.Align.CENTER);
            } else if (eng.mp < cost) {
                Draw.text(cv, tp, "MP", x, y + 3.2f * d, 8.5f * d, 0xFF8FB4FF, Ui.SANS_BOLD, Paint.Align.CENTER);
            }
        }

        // Interakcja
        String prompt = eng.interactPrompt();
        float pulse = 0.5f + 0.5f * (float) Math.sin(g.timeSec * 5f);
        Draw.oval(cv, p, g.intX, g.intY, g.intR, g.intR, prompt != null ? 0xEE2A2414 : 0xDD101623);
        Draw.ovalStroke(cv, p, g.intX, g.intY, g.intR, g.intR, prompt != null ? Draw.alpha(GameData.C_GOLD_B, (int) (180 + 75 * pulse)) : 0x66E6C375, 2.2f * d);
        Draw.text(cv, tp, "E", g.intX, g.intY + 3 * d, 11 * d, prompt != null ? GameData.C_GOLD_B : 0xFFB8AE9A, Ui.SANS_BOLD, Paint.Align.CENTER);
        Draw.text(cv, tp, "Użyj", g.intX, g.intY + g.intR + 9 * d, 6.4f * d, 0xCCD6CCBA, Ui.SANS_BOLD, Paint.Align.CENTER);
    }

    private void drawInteractPrompt(Canvas cv) {
        String prompt = eng.interactPrompt();
        if (prompt == null || eng.dead || eng.fishing) return;
        String text = "[E]  " + prompt;
        tp.setTypeface(Ui.SANS_BOLD);
        tp.setTextSize(9.2f * d);
        float tw = tp.measureText(text);
        float pw = tw + 28 * d, ph = 25 * d;
        float cx = w * 0.5f, cy = h - 30 * d;
        Draw.roundRect(cv, p, cx - pw / 2f, cy - ph / 2f, cx + pw / 2f, cy + ph / 2f, ph / 2f, 0xDD0B101A, 0xAAE6C375, 1.4f * d);
        Draw.text(cv, tp, text, cx, cy + 3.4f * d, 9.2f * d, 0xFFFFF0CF, Ui.SANS_BOLD, Paint.Align.CENTER);
    }

    // -----------------------------------------------------------------------
    // Duża mapa świata
    // -----------------------------------------------------------------------
    void drawMap(Canvas cv) {
        w = g.w; h = g.h; d = g.d; U = g.unit;
        cv.drawColor(0xB305080D);
        RectF mp = g.mapPanel;
        p.setShader(new LinearGradient(mp.left, mp.top, mp.right, mp.bottom, new int[]{0xF21B2334, 0xF2090D16}, null, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
        cv.drawRoundRect(mp, 14 * d, 14 * d, p);
        p.setShader(null);
        Draw.roundRect(cv, p, mp.left, mp.top, mp.right, mp.bottom, 14 * d, 0x00000000, 0x99E6C375, 1.7f * d);

        shadowText(cv, "MAPA ŚWIATA", mp.left + 18 * d, mp.top + 27 * d, 16 * d, GameData.C_GOLD_B, Paint.Align.LEFT, true, true);
        Draw.text(cv, tp, "Kroniki Aetherii · dotknij dowolnego miejsca, aby zamknąć", mp.right - 16 * d, mp.top + 25 * d, 8f * d, GameData.C_MUTED, Ui.SANS, Paint.Align.RIGHT);

        RectF ma = g.mapArea;
        float cx = ma.centerX(), cy = ma.centerY() + 2 * d;
        float R = Math.min(ma.width(), ma.height()) * 0.47f;
        drawWorldMapContent(cv, cx, cy, R, true);

        // Prawa kolumna — lista krain
        float lx = ma.right + 12 * d;
        float ly = mp.top + 48 * d;
        Draw.text(cv, tp, "K R A I N Y   A E T H E R I I", lx, ly, 7.4f * d, GameData.C_GOLD, Ui.SANS_BOLD, Paint.Align.LEFT);
        float rowH = Math.min(33 * d, (mp.bottom - ly - 34 * d) / GameData.ZONES.length);
        GameData.ZoneDef cur = eng.currentZone();
        for (int i = 0; i < GameData.ZONES.length; i++) {
            GameData.ZoneDef zn = GameData.ZONES[i];
            float y = ly + 10 * d + i * rowH;
            boolean active = zn == cur;
            if (active) Draw.roundRect(cv, p, lx - 5 * d, y - 2 * d, mp.right - 10 * d, y + rowH - 3 * d, 6 * d, 0x33E6C375, 0x66E6C375, 1f * d);
            Draw.oval(cv, p, lx + 5 * d, y + 8 * d, 3.6f * d, 3.6f * d, zn.accent);
            Draw.text(cv, tp, zn.name, lx + 14 * d, y + 8.5f * d, 8.8f * d, active ? GameData.C_GOLD_B : 0xFFEFE7D6, Ui.SANS_BOLD, Paint.Align.LEFT);
            if (rowH > 22 * d) Draw.text(cv, tp, zn.sub, lx + 14 * d, y + 18.5f * d, 6.6f * d, 0xFFA9A08E, Ui.SANS, Paint.Align.LEFT);
        }
        float by = mp.bottom - 22 * d;
        Draw.oval(cv, p, mp.left + 22 * d, by - 3 * d, 3.2f * d, 3.2f * d, 0xFFFFFFFF);
        Draw.text(cv, tp, "Ty", mp.left + 29 * d, by, 7.4f * d, 0xFFD9D0BE, Ui.SANS, Paint.Align.LEFT);
        Draw.oval(cv, p, mp.left + 68 * d, by - 3 * d, 3.2f * d, 3.2f * d, 0xFFE05048);
        Draw.text(cv, tp, "Wrogowie", mp.left + 75 * d, by, 7.4f * d, 0xFFD9D0BE, Ui.SANS, Paint.Align.LEFT);
        Draw.oval(cv, p, mp.left + 136 * d, by - 3 * d, 3.2f * d, 3.2f * d, 0xCCB79BFF);
        Draw.text(cv, tp, "Kamienie Metin", mp.left + 143 * d, by, 7.4f * d, 0xFFD9D0BE, Ui.SANS, Paint.Align.LEFT);
        String pos = String.format(Locale.ROOT, "Pozycja: %.0f, %.0f · %s", eng.x, eng.z, eng.nick);
        Draw.text(cv, tp, pos, mp.right - 16 * d, by, 7.4f * d, GameData.C_GOLD, Ui.SANS_BOLD, Paint.Align.RIGHT);
    }

    // -----------------------------------------------------------------------
    // Rybołówstwo
    // -----------------------------------------------------------------------
    void drawFishing(Canvas cv) {
        w = g.w; h = g.h; d = g.d;
        cv.drawColor(0x55000000);
        RectF fp = g.fishPanel;
        p.setShader(new LinearGradient(fp.left, fp.top, fp.right, fp.bottom, new int[]{0xF2182B36, 0xF2081118}, null, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
        cv.drawRoundRect(fp, 14 * d, 14 * d, p);
        p.setShader(null);
        Draw.roundRect(cv, p, fp.left, fp.top, fp.right, fp.bottom, 14 * d, 0x00000000, 0xAA7FD0E0, 1.6f * d);

        shadowText(cv, "WĘDKOWANIE", fp.left + 18 * d, fp.top + 27 * d, 15 * d, GameData.C_GOLD_B, Paint.Align.LEFT, true, true);
        Draw.text(cv, tp, String.format(Locale.ROOT, "Czas: %.1f s", Math.max(0f, eng.fishTime)), fp.right - 18 * d, fp.top + 25 * d, 8.4f * d, GameData.C_BLUE, Ui.SANS_BOLD, Paint.Align.RIGHT);
        Draw.text(cv, tp, "Traf w zielone pole, gdy znacznik znajdzie się nad nim, i zaciągnij wędkę!", fp.centerX(), fp.top + 45 * d, 8.2f * d, 0xFFC6D8DC, Ui.SANS, Paint.Align.CENTER);

        float bl = fp.left + 20 * d, br = fp.right - 20 * d, bt = fp.top + 58 * d, bb = bt + 24 * d;
        Draw.roundRect(cv, p, bl, bt, br, bb, 8 * d, 0xEE071018, 0x667FD0E0, 1.2f * d);
        float bw = br - bl;
        float tl = bl + (eng.fishTarget - eng.fishWidth / 2f) * bw;
        float tr = bl + (eng.fishTarget + eng.fishWidth / 2f) * bw;
        p.setShader(new LinearGradient(tl, bt, tr, bt, new int[]{0xCC3D8F4A, 0xEE7ED36C, 0xCC3D8F4A}, null, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
        cv.drawRoundRect(tl, bt + 3 * d, tr, bb - 3 * d, 5 * d, 5 * d, p);
        p.setShader(null);
        if (eng.fishMarker >= 0f) {
            float mx = bl + eng.fishMarker * bw;
            gp.setShader(new RadialGradient(mx, (bt + bb) * 0.5f, 18 * d, new int[]{0x99FFE4A6, 0x00FFE4A6}, new float[]{0f, 1f}, Shader.TileMode.CLAMP));
            cv.drawCircle(mx, (bt + bb) * 0.5f, 18 * d, gp);
            gp.setShader(null);
            p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(3 * d); p.setColor(GameData.C_GOLD_B);
            cv.drawLine(mx, bt - 5 * d, mx, bb + 5 * d, p);
            p.setStyle(Paint.Style.FILL);
            Draw.oval(cv, p, mx, bt - 5 * d, 4.5f * d, 4.5f * d, GameData.C_GOLD_B);
        }
        // Pasek czasu
        float timeFrac = Math.max(0f, Math.min(1f, eng.fishTime / 6f));
        Draw.roundRect(cv, p, bl, bb + 8 * d, br, bb + 11.5f * d, 1.8f * d, 0x66000000, 0, 0);
        if (timeFrac > 0) Draw.roundRect(cv, p, bl, bb + 8 * d, bl + bw * timeFrac, bb + 11.5f * d, 1.8f * d, GameData.C_BLUE, 0, 0);

        if (eng.fishResultTimer > 0f && !eng.fishResultText.isEmpty()) {
            shadowText(cv, eng.fishResultText, fp.centerX(), fp.bottom - 14 * d, 12.5f * d,
                    eng.fishResultOk ? GameData.C_GREEN : GameData.C_DANGER, Paint.Align.CENTER, true, true);
        } else {
            float pulse = 0.6f + 0.4f * (float) Math.sin(g.timeSec * 5f);
            Draw.text(cv, tp, "DOTKNIJ EKRANU, ABY ZACIĄGNĄĆ WĘDKĘ", fp.centerX(), fp.bottom - 14 * d, 8.4f * d,
                    Draw.alpha(GameData.C_GOLD_B, (int) (170 + 85 * pulse)), Ui.SANS_BOLD, Paint.Align.CENTER);
        }
    }

    // -----------------------------------------------------------------------
    // Śmierć
    // -----------------------------------------------------------------------
    void drawDeath(Canvas cv) {
        w = g.w; h = g.h; d = g.d;
        gp.setShader(new RadialGradient(w * 0.5f, h * 0.5f, Math.max(w, h) * 0.7f,
                new int[]{0x55000000, 0x99040000, 0xDD120202}, new float[]{0f, 0.55f, 1f}, Shader.TileMode.CLAMP));
        cv.drawRect(0, 0, w, h, gp);
        gp.setShader(null);
        shadowText(cv, "ZOSTAŁEŚ POWALONY", w * 0.5f, h * 0.44f, 27 * d, GameData.C_DANGER, Paint.Align.CENTER, true, true);
        String sub = String.format(Locale.ROOT, "Odrodzisz się na Wilczej Polanie za %.1f s…", Math.max(0f, eng.deadTimer));
        Draw.text(cv, tp, sub, w * 0.5f, h * 0.44f + 28 * d, 11 * d, 0xFFE7D6C6, Ui.SANS, Paint.Align.CENTER);
        Draw.text(cv, tp, "Wrogowie są zbyt silni? Ulecz się miksturą lub wróć z wyższym poziomem.", w * 0.5f, h * 0.44f + 48 * d, 8.5f * d, 0xFFB0A695, Ui.SANS, Paint.Align.CENTER);
    }

    // -----------------------------------------------------------------------
    // Powiadomienia
    // -----------------------------------------------------------------------
    void drawToasts(Canvas cv) {
        if (g.toasts.isEmpty()) return;
        float regionL = 260 * d;
        float regionR = w - 128 * d;
        float tw = Math.min(320 * d, Math.max(160 * d, regionR - regionL - 4 * d));
        float cx = (regionL + regionR) * 0.5f;
        float y = 86 * d;
        int shown = Math.min(3, g.toasts.size());
        for (int i = 0; i < shown; i++) {
            GameView.ToastItem t = g.toasts.get(g.toasts.size() - shown + i);
            float a = Math.max(0f, Math.min(1f, t.life / 0.45f));
            int al = (int) (a * 255);
            tp.setTypeface(Ui.SANS);
            tp.setTextSize(7.6f * d);
            int subLines = 1;
            if (t.sub != null && !t.sub.isEmpty()) {
                subLines = 1;
                String[] words = t.sub.split(" ");
                StringBuilder line = new StringBuilder();
                for (String word : words) {
                    String test = line.length() == 0 ? word : line + " " + word;
                    if (tp.measureText(test) > tw - 26 * d && line.length() > 0) { subLines++; line.setLength(0); line.append(word); }
                    else { line.setLength(0); line.append(test); }
                }
                subLines = Math.min(subLines, 2);
            }
            float th = 12 * d + 12 * d + (t.sub != null && !t.sub.isEmpty() ? subLines * 9.6f * d + 2 * d : 0f);
            Draw.roundRect(cv, p, cx - tw * 0.5f, y, cx + tw * 0.5f, y + th, 9 * d, Draw.alpha(0xEE0D1320, al), Draw.alpha(t.color, (int) (al * 0.55f)), 1.2f * d);
            Draw.roundRect(cv, p, cx - tw * 0.5f, y + 5 * d, cx - tw * 0.5f + 3.5f * d, y + th - 5 * d, 1.6f * d, Draw.alpha(t.color, al), 0, 0);
            shadowText(cv, t.title, cx - tw * 0.5f + 14 * d, y + 16 * d, 9.4f * d, Draw.alpha(t.color, al), Paint.Align.LEFT, false, true);
            if (t.sub != null && !t.sub.isEmpty()) {
                Draw.wrapped(cv, tp, t.sub, cx - tw * 0.5f + 14 * d, y + 26 * d, tw - 26 * d, 7.6f * d, Draw.alpha(0xFFC9C0AE, al), Ui.SANS, Paint.Align.LEFT, 9.6f * d, 2);
            }
            y += th + 4 * d;
        }
    }
}
