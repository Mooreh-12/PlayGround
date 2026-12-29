package com.aetheria.kroniki;

import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;

import java.util.Map;

/** Rysuje okno menu gry oraz panel administratora (dostępny wyłącznie dla nicku „Kuba”). */
final class MenuPainter {
    private final GameView g;
    private final GameEngine eng;
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint tp = new Paint(Paint.ANTI_ALIAS_FLAG);
    private float d, w, h;

    MenuPainter(GameView view) {
        this.g = view;
        this.eng = view.eng;
    }

    private void shadowText(Canvas cv, String s, float x, float y, float sizePx, int color, Paint.Align align, boolean serif) {
        tp.setShader(null);
        tp.setTypeface(serif ? Ui.SERIF_BOLD : Ui.SANS_BOLD);
        tp.setTextSize(sizePx);
        tp.setTextAlign(align);
        tp.setStyle(Paint.Style.FILL);
        tp.setColor(color);
        tp.setShadowLayer(2.2f * d, 0f, 1.3f * d, 0xCC000000);
        cv.drawText(s == null ? "" : s, x, y, tp);
        tp.setShadowLayer(0, 0, 0, 0);
    }

    private void drawPanelBg(Canvas cv, RectF r, int stroke) {
        p.setShader(new LinearGradient(r.left, r.top, r.right, r.bottom, new int[]{0xF21B2334, 0xF2090D16}, null, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
        cv.drawRoundRect(r, 14 * d, 14 * d, p);
        p.setShader(null);
        Draw.roundRect(cv, p, r.left, r.top, r.right, r.bottom, 14 * d, 0x00000000, stroke, 1.7f * d);
    }

    private void drawButton(Canvas cv, RectF r, String label, boolean primary, boolean accent, boolean on) {
        float rad = 9 * d;
        if (primary) {
            p.setShader(new LinearGradient(r.left, r.top, r.left, r.bottom, new int[]{0xFFFFE7AD, 0xFFDDB15B}, null, Shader.TileMode.CLAMP));
            p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
            cv.drawRoundRect(r, rad, rad, p);
            p.setShader(null);
            Draw.roundRect(cv, p, r.left, r.top, r.right, r.bottom, rad, 0x00000000, 0xFFFFEDC0, 1.3f * d);
            Draw.text(cv, tp, label, r.centerX(), r.centerY() + 3.3f * d, 9.6f * d, 0xFF241708, Ui.SANS_BOLD, Paint.Align.CENTER);
        } else {
            int fill = on ? 0xEE2B2238 : 0xEE101827;
            int stroke = accent ? 0xBBE6C375 : (on ? 0xAAB79BFF : 0x55E6C375);
            Draw.roundRect(cv, p, r.left, r.top, r.right, r.bottom, rad, fill, stroke, 1.3f * d);
            if (on) Draw.roundRect(cv, p, r.left, r.top + 4 * d, r.left + 3 * d, r.bottom - 4 * d, 1.5f * d, 0xFFB79BFF, 0, 0);
            Draw.text(cv, tp, label, r.centerX(), r.centerY() + 3.3f * d, 9.2f * d, accent ? GameData.C_GOLD_B : 0xFFEFE7D6, Ui.SANS_BOLD, Paint.Align.CENTER);
        }
    }

    // -----------------------------------------------------------------------
    // Menu gry
    // -----------------------------------------------------------------------
    void drawMenu(Canvas cv) {
        d = g.d; w = g.w; h = g.h;
        cv.drawColor(0xB305080D);
        RectF mp = g.menuPanel;
        drawPanelBg(cv, mp, 0xAAE6C375);
        shadowText(cv, "MENU GRY", mp.left + 20 * d, mp.top + 28 * d, 17 * d, GameData.C_GOLD_B, Paint.Align.LEFT, true);
        Draw.text(cv, tp, "Kroniki Aetherii · gra offline", mp.right - 18 * d, mp.top + 26 * d, 7.6f * d, GameData.C_MUTED, Ui.SANS, Paint.Align.RIGHT);
        Draw.roundRect(cv, p, mp.left + 18 * d, mp.top + 37 * d, mp.right - 18 * d, mp.top + 38 * d, 0.5f * d, 0x33E6C375, 0, 0);

        float lx = mp.left + 20 * d;
        float maxW = (mp.right - mp.left) * 0.50f - 24 * d;
        float y = mp.top + 60 * d;
        shadowText(cv, eng.nick + (eng.admin ? "  ★ ADMIN" : ""), lx, y, 12.5f * d, eng.admin ? GameData.C_GOLD_B : 0xFFFFF2DA, Paint.Align.LEFT, true);
        y += 14 * d;
        Draw.text(cv, tp, eng.cls.name + " · poziom " + eng.level + " · " + eng.currentZone().name, lx, y, 8.2f * d, GameData.C_MUTED, Ui.SANS, Paint.Align.LEFT);
        y += 14 * d;

        float xpNeed = GameData.xpToNext(eng.level);
        drawStatRow(cv, lx, y, maxW, "Życie", eng.hp + " / " + eng.maxHp(), GameData.C_HP, eng.hp / (float) eng.maxHp());
        y += 13 * d;
        drawStatRow(cv, lx, y, maxW, "Mana", eng.mp + " / " + eng.maxMp(), GameData.C_MP, eng.mp / (float) Math.max(1, eng.maxMp()));
        y += 13 * d;
        drawStatRow(cv, lx, y, maxW, "Doświadczenie", Math.round(eng.xp) + " / " + xpNeed, GameData.C_XP, eng.xp / xpNeed);
        y += 15 * d;
        Draw.text(cv, tp, "Złoto: " + eng.gold + "   ·   Czas gry: " + eng.playTimeText(), lx, y, 8.2f * d, 0xFFEFE7D6, Ui.SANS_BOLD, Paint.Align.LEFT);
        y += 13 * d;
        Draw.text(cv, tp, "Pokonani wrogowie: " + totalKills() + "   ·   Złowione ryby: " + eng.fishCaught, lx, y, 8.2f * d, 0xFFEFE7D6, Ui.SANS, Paint.Align.LEFT);
        y += 15 * d;
        Draw.text(cv, tp, "ZADANIE", lx, y, 6.8f * d, GameData.C_GOLD, Ui.SANS_BOLD, Paint.Align.LEFT);
        y += 11 * d;
        Draw.text(cv, tp, eng.questTitle(), lx, y, 9.4f * d, 0xFFF4E9D6, Ui.SERIF_BOLD, Paint.Align.LEFT);
        y += 14 * d;
        Draw.text(cv, tp, "EKWIPUNEK", lx, y, 6.8f * d, GameData.C_GOLD, Ui.SANS_BOLD, Paint.Align.LEFT);
        y += 12 * d;
        int shown = 0;
        if (eng.items.isEmpty()) {
            Draw.text(cv, tp, "Plecak jest pusty.", lx, y, 8f * d, GameData.C_MUTED, Ui.SANS, Paint.Align.LEFT);
        } else {
            for (Map.Entry<String, Integer> e : eng.items.entrySet()) {
                if (e.getValue() <= 0) continue;
                if (shown >= 5) break;
                GameData.ItemDef def = GameData.itemById(e.getKey());
                if (y > mp.bottom - 10 * d) break;
                Draw.oval(cv, p, lx + 4 * d, y - 2.5f * d, 2.8f * d, 2.8f * d, def.color);
                Draw.text(cv, tp, def.name + "  ×" + e.getValue(), lx + 12 * d, y, 8f * d, 0xFFE4DAC8, Ui.SANS, Paint.Align.LEFT);
                y += 11 * d;
                shown++;
            }
        }

        // Przyciski
        int potions = eng.items.containsKey("mikstura") ? eng.items.get("mikstura") : 0;
        String[] labels = {
                "Wróć do gry",
                "Wypij miksturę  (" + potions + ")",
                "Zapisz grę",
                "Wyloguj się",
                "Panel administratora"
        };
        for (int i = 0; i < g.menuCount && i < 5; i++) {
            RectF br = g.menuRects[i];
            boolean primary = i == 0;
            boolean accent = i == 4;
            boolean on = i == 4;
            drawButton(cv, br, labels[i], primary, accent, on);
            if (i == 4) {
                Draw.text(cv, tp, "tylko dla nicku Kuba", br.centerX(), br.bottom + 9 * d, 6.6f * d, 0xFFB79BFF, Ui.SANS, Paint.Align.CENTER);
            }
        }
    }

    private void drawStatRow(Canvas cv, float x, float y, float maxW, String label, String value, int color, float frac) {
        Draw.text(cv, tp, label, x, y, 8f * d, 0xFFC9BFAD, Ui.SANS, Paint.Align.LEFT);
        Draw.text(cv, tp, value, x + maxW, y, 8f * d, 0xFFEFE7D6, Ui.SANS_BOLD, Paint.Align.RIGHT);
        float ly = y + 3.5f * d;
        Draw.roundRect(cv, p, x, ly, x + maxW, ly + 4 * d, 2 * d, 0xCC05070C, 0, 0);
        float f = Math.max(0f, Math.min(1f, frac));
        if (f > 0) Draw.roundRect(cv, p, x + 0.8f * d, ly + 0.8f * d, x + 0.8f * d + (maxW - 1.6f * d) * f, ly + 3.2f * d, 1.3f * d, color, 0, 0);
    }

    private int totalKills() {
        int sum = 0;
        for (Map.Entry<String, Integer> e : eng.killCounts.entrySet()) sum += e.getValue();
        return sum;
    }

    // -----------------------------------------------------------------------
    // Panel administratora
    // -----------------------------------------------------------------------
    void drawAdmin(Canvas cv) {
        d = g.d; w = g.w; h = g.h;
        cv.drawColor(0xB805080D);
        RectF ap = g.adminPanel;
        drawPanelBg(cv, ap, 0xBBE6C375);
        shadowText(cv, "PANEL ADMINISTRATORA", ap.left + 20 * d, ap.top + 28 * d, 16 * d, GameData.C_GOLD_B, Paint.Align.LEFT, true);
        Draw.text(cv, tp, "Konto: Kuba · uprawnienia aktywne · tylko Ty widzisz ten panel", ap.right - 20 * d, ap.top + 26 * d, 8f * d, 0xFFB79BFF, Ui.SANS_BOLD, Paint.Align.RIGHT);
        Draw.roundRect(cv, p, ap.left + 18 * d, ap.top + 37 * d, ap.right - 18 * d, ap.top + 38 * d, 0.5f * d, 0x44B79BFF, 0, 0);

        String[] labels = {
                "Czas świata: " + GameEngine.TIME_NAMES[eng.timeMode % 3],
                "Pogoda: " + GameEngine.WEATHER_NAMES[eng.weather % 3],
                "Mnożnik XP: x" + GameEngine.fmtMult(eng.xpMult),
                "Mnożnik złota: x" + GameEngine.fmtMult(eng.goldMult),
                "Ulecz bohatera",
                "Dodaj +500 XP",
                "Przywołaj Cień Vorthraxa",
                "Teleport: Wilcza Polana",
                "Teleport: Pustka Popiołów",
                "← Wróć do menu"
        };
        for (int i = 0; i < 10; i++) {
            boolean toggleOn = (i == 0 && eng.timeMode != 0) || (i == 1 && eng.weather != 0)
                    || (i == 2 && eng.xpMult > 1.01f) || (i == 3 && eng.goldMult > 1.01f);
            boolean primary = i == 9;
            drawButton(cv, g.adminRects[i], labels[i], primary, false, toggleOn);
        }
    }
}
