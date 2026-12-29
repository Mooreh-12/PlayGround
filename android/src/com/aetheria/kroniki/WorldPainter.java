package com.aetheria.kroniki;

import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;

/** Rysuje świat: teren, strefy, dekoracje, potwory, NPC, gracza, efekty i pogodę. */
final class WorldPainter {
    private final GameView g;
    private GameEngine eng;
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint tp = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint gp = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final RectF oval = new RectF();
    private final Path path = new Path();
    private float w, h, d, U, ES;

    private static final class RenderItem {
        float y; int kind; Object o;
    }
    private final ArrayList<RenderItem> items = new ArrayList<>();

    WorldPainter(GameView view) { this.g = view; }

    private float sx(float wx) { return w * 0.5f + (wx - eng.x) * U; }
    private float sy(float wz) { return h * 0.5f + (wz - eng.z) * U * GameView.YS; }
    private static float dist(float ax, float az, float bx, float bz) {
        float dx = ax - bx, dz = az - bz;
        return (float) Math.sqrt(dx * dx + dz * dz);
    }

    private void shadowText(Canvas cv, String s, float x, float y, float sizePx, int color, Paint.Align align, boolean bold) {
        tp.setShader(null);
        tp.setTypeface(bold ? Ui.SANS_BOLD : Ui.SANS);
        tp.setTextSize(sizePx);
        tp.setTextAlign(align);
        tp.setStyle(Paint.Style.FILL);
        tp.setColor(color);
        tp.setShadowLayer(2.4f * d, 0f, 1.4f * d, 0xDD000000);
        cv.drawText(s, x, y, tp);
        tp.setShadowLayer(0, 0, 0, 0);
    }

    void draw(Canvas cv) {
        eng = g.eng;
        w = g.w; h = g.h; d = g.d; U = g.unit; ES = U * 1.35f;
        drawGround(cv);
        drawObjects(cv);
        drawFx(cv);
        drawLightWeather(cv);
    }

    // -----------------------------------------------------------------------
    // Teren
    // -----------------------------------------------------------------------
    private void drawGround(Canvas cv) {
        GameData.ZoneDef cur = eng.currentZone();
        p.setShader(new LinearGradient(0, 0, 0, h,
                new int[]{Draw.blend(cur.ground2, 0xFFFFFFFF, 0.14f), cur.ground1, Draw.blend(cur.ground1, 0xFF000000, 0.42f)},
                new float[]{0f, 0.5f, 1f}, Shader.TileMode.CLAMP));
        cv.drawRect(0, 0, w, h, p);
        p.setShader(null);

        float patchR = 30f * U;
        for (GameData.ZoneDef zn : GameData.ZONES) {
            float cx = sx(zn.x), cy = sy(zn.z);
            if (cx < -patchR * 1.2f || cx > w + patchR * 1.2f || cy < -patchR || cy > h + patchR) continue;
            gp.setShader(new RadialGradient(cx, cy, patchR,
                    new int[]{Draw.alpha(zn.ground1, 245), Draw.alpha(zn.ground1, 170), Draw.alpha(zn.ground1, 0)},
                    new float[]{0f, 0.64f, 1f}, Shader.TileMode.CLAMP));
            oval.set(cx - patchR, cy - patchR * GameView.YS, cx + patchR, cy + patchR * GameView.YS);
            cv.drawOval(oval, gp);
        }
        gp.setShader(null);

        // Ścieżki od Wilczej Polany do każdej krainy
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setStrokeWidth(0.95f * U);
        p.setColor(0x28EAD4A2);
        float hx = sx(GameEngine.HUB_X), hy = sy(GameEngine.HUB_Z);
        for (int i = 1; i < GameData.ZONES.length; i++) {
            GameData.ZoneDef zn = GameData.ZONES[i];
            cv.drawLine(hx, hy, sx(zn.x), sy(zn.z), p);
        }
        p.setStyle(Paint.Style.FILL);

        // Plac Wilczej Polany i ognisko
        Draw.oval(cv, p, hx, hy, 10.5f * U, 8.6f * U * GameView.YS, 0x2ED8BC86);
        Draw.ovalStroke(cv, p, hx, hy, 10.5f * U, 8.6f * U * GameView.YS, 0x55E6C375, 2f * d);

        // Jezioro Mgieł
        GameData.ZoneDef lake = GameData.ZONES[2];
        float lx = sx(lake.x), lz = sy(lake.z);
        float lrx = 15.5f * U, lry = 12.5f * U * GameView.YS;
        if (lx > -lrx - 20 && lx < w + lrx + 20 && lz > -lry - 20 && lz < h + lry + 20) {
            gp.setShader(new RadialGradient(lx - lrx * 0.25f, lz - lry * 0.3f, lrx * 1.25f,
                    new int[]{0xFF57AEC0, 0xFF2A7387, 0xFF143E4E},
                    new float[]{0f, 0.55f, 1f}, Shader.TileMode.CLAMP));
            oval.set(lx - lrx, lz - lry, lx + lrx, lz + lry);
            cv.drawOval(oval, gp);
            gp.setShader(null);
            Draw.ovalStroke(cv, p, lx, lz, lrx, lry, 0x667FD0E0, 2.2f * d);
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(1.3f * d);
            for (int i = 0; i < 5; i++) {
                float yy = lz - lry * 0.55f + i * lry * 0.28f;
                float off = (float) Math.sin(g.timeSec * 0.9f + i * 1.3f) * lrx * 0.12f;
                p.setColor(0x337FD0E0);
                cv.drawLine(lx - lrx * 0.45f + off, yy, lx + lrx * 0.25f + off, yy, p);
            }
            p.setStyle(Paint.Style.FILL);
        }
    }

    // -----------------------------------------------------------------------
    // Obiekty świata (sortowane po głębokości)
    // -----------------------------------------------------------------------
    private void drawObjects(Canvas cv) {
        items.clear();
        for (GameData.ZoneDef zn : GameData.ZONES) {
            if (Math.abs(zn.x - eng.x) > 70f || Math.abs(zn.z - eng.z) > 70f) continue;
        }
        for (GameEngine.Deco dc : eng.decos) {
            if (Math.abs(dc.x - eng.x) < 64f && Math.abs(dc.z - eng.z) < 64f) {
                RenderItem it = new RenderItem(); it.kind = 0; it.o = dc; it.y = dc.z;
                items.add(it);
            }
        }
        for (GameEngine.Mob m : eng.mobs) {
            if (m.dead) continue;
            if (Math.abs(m.x - eng.x) < 64f && Math.abs(m.z - eng.z) < 64f) {
                RenderItem it = new RenderItem(); it.kind = 1; it.o = m; it.y = m.z;
                items.add(it);
            }
        }
        if (!eng.dead && Math.abs(eng.x) < 999f) {
            RenderItem it = new RenderItem(); it.kind = 2; it.o = null; it.y = eng.z + 0.05f;
            items.add(it);
        }
        if (Math.abs(GameEngine.ALDRIC_X - eng.x) < 64f && Math.abs(GameEngine.ALDRIC_Z - eng.z) < 64f) {
            RenderItem it = new RenderItem(); it.kind = 3; it.o = null; it.y = GameEngine.ALDRIC_Z;
            items.add(it);
        }
        if (Math.abs(GameEngine.DOBROMIR_X - eng.x) < 64f && Math.abs(GameEngine.DOBROMIR_Z - eng.z) < 64f) {
            RenderItem it = new RenderItem(); it.kind = 4; it.o = null; it.y = GameEngine.DOBROMIR_Z;
            items.add(it);
        }
        if (Math.abs(GameEngine.HUB_X - eng.x) < 64f && Math.abs(GameEngine.HUB_Z - eng.z) < 64f) {
            RenderItem it = new RenderItem(); it.kind = 5; it.o = null; it.y = GameEngine.HUB_Z - 0.1f;
            items.add(it);
        }
        Collections.sort(items, new Comparator<RenderItem>() {
            @Override public int compare(RenderItem a, RenderItem b) { return Float.compare(a.y, b.y); }
        });
        for (RenderItem it : items) {
            switch (it.kind) {
                case 0: drawDeco(cv, (GameEngine.Deco) it.o); break;
                case 1: drawMob(cv, (GameEngine.Mob) it.o); break;
                case 2: drawPlayer(cv); break;
                case 3: drawNpc(cv, GameEngine.ALDRIC_X, GameEngine.ALDRIC_Z, true); break;
                case 4: drawNpc(cv, GameEngine.DOBROMIR_X, GameEngine.DOBROMIR_Z, false); break;
                case 5: drawCampfire(cv, sx(GameEngine.HUB_X), sy(GameEngine.HUB_Z)); break;
                default: break;
            }
        }
        // Pierścień celu
        if (eng.target != null && !eng.target.dead) {
            GameEngine.Mob m = eng.target;
            float pulse = 0.5f + 0.5f * (float) Math.sin(g.timeSec * 6f);
            float rx = (m.def.radius + 0.6f + pulse * 0.18f) * U;
            Draw.ovalStroke(cv, p, sx(m.x), sy(m.z), rx, rx * GameView.YS, Draw.alpha(GameData.C_GOLD_B, 190), 2.2f * d);
        }
    }

    private void drawDeco(Canvas cv, GameEngine.Deco dc) {
        float cx = sx(dc.x), cy = sy(dc.z);
        if (cx < -80 && cx > w + 80 && cy < -80 && cy > h + 80) return;
        if (cx < -90 * d || cx > w + 90 * d || cy < -120 * d || cy > h + 90 * d) return;
        float sz = dc.size * U;
        int seed = dc.seed;
        Draw.oval(cv, p, cx, cy, sz * 0.85f, sz * 0.34f, 0x55000000);
        cv.save();
        cv.translate(cx, cy);
        switch (dc.type) {
            case 0: { // sosna
                p.setColor(0xFF34261A);
                cv.drawRect(-sz * 0.1f, -sz * 0.9f, sz * 0.1f, 0, p);
                int[] cols = {0xFF2D5C3B, 0xFF255031, 0xFF1E4429, 0xFF183A22};
                for (int k = 3; k >= 0; k--) {
                    float top = -sz * (1.35f + k * 0.52f) - sz * 0.55f;
                    float bottom = top + sz * 1.05f;
                    float half = sz * (0.34f + k * 0.21f);
                    path.reset();
                    path.moveTo(0, top);
                    path.lineTo(half, bottom);
                    path.lineTo(half * 0.42f, bottom - sz * 0.17f);
                    path.lineTo(0, bottom + sz * 0.04f);
                    path.lineTo(-half * 0.42f, bottom - sz * 0.17f);
                    path.lineTo(-half, bottom);
                    path.close();
                    p.setColor(cols[k]);
                    cv.drawPath(path, p);
                    p.setColor(0x225ED08A);
                    path.reset();
                    path.moveTo(0, top);
                    path.lineTo(-half * 0.8f, bottom);
                    path.lineTo(-half * 0.2f, bottom - sz * 0.2f);
                    path.close();
                    cv.drawPath(path, p);
                }
                break;
            }
            case 1: { // dąb
                p.setColor(0xFF43301F);
                cv.drawRect(-sz * 0.13f, -sz * 1.7f, sz * 0.13f, 0, p);
                int base = 0xFF2F5F35;
                Draw.oval(cv, p, -sz * 0.55f, -sz * 2.0f, sz * 0.72f, sz * 0.62f, Draw.blend(base, 0xFF0D2A16, (seed % 7) * 0.03f));
                Draw.oval(cv, p, sz * 0.55f, -sz * 1.95f, sz * 0.7f, sz * 0.6f, base);
                Draw.oval(cv, p, 0, -sz * 2.55f, sz * 0.82f, sz * 0.7f, 0xFF35703D);
                Draw.oval(cv, p, -sz * 0.25f, -sz * 2.85f, sz * 0.55f, sz * 0.42f, 0xFF4C8A4D);
                Draw.oval(cv, p, sz * 0.35f, -sz * 2.25f, sz * 0.42f, sz * 0.34f, 0xFF438046);
                break;
            }
            case 2: { // skała
                path.reset();
                path.moveTo(-sz * 0.85f, 0);
                path.lineTo(-sz * 0.62f, -sz * 0.62f);
                path.lineTo(-sz * 0.12f, -sz * 0.98f);
                path.lineTo(sz * 0.5f, -sz * 0.74f);
                path.lineTo(sz * 0.86f, -sz * 0.15f);
                path.lineTo(sz * 0.62f, sz * 0.1f);
                path.close();
                p.setColor(0xFF6C727C); cv.drawPath(path, p);
                path.reset();
                path.moveTo(-sz * 0.62f, -sz * 0.62f);
                path.lineTo(-sz * 0.12f, -sz * 0.98f);
                path.lineTo(sz * 0.3f, -sz * 0.72f);
                path.lineTo(-sz * 0.2f, -sz * 0.42f);
                path.close();
                p.setColor(0xFF9AA1AC); cv.drawPath(path, p);
                p.setColor(0x33000000); cv.drawRect(-sz * 0.15f, -sz * 0.42f, sz * 0.06f, 0, p);
                if (seed % 3 == 0) Draw.oval(cv, p, -sz * 0.35f, -sz * 0.65f, sz * 0.22f, sz * 0.12f, 0x66558A4A);
                break;
            }
            case 3: { // kolumna ruin
                int stone = 0xFF8A8068, dark = 0xFF5E5745, light = 0xFFB3A888;
                p.setColor(dark); cv.drawRect(-sz * 0.5f, -sz * 0.28f, sz * 0.5f, 0, p);
                p.setColor(stone); cv.drawRect(-sz * 0.34f, -sz * 2.5f, sz * 0.34f, -sz * 0.25f, p);
                p.setColor(light); cv.drawRect(-sz * 0.34f, -sz * 2.5f, -sz * 0.16f, -sz * 0.25f, p);
                p.setColor(dark);
                cv.drawLine(-sz * 0.06f, -sz * 2.4f, -sz * 0.06f, -sz * 0.35f, p);
                cv.drawLine(sz * 0.12f, -sz * 2.4f, sz * 0.12f, -sz * 0.35f, p);
                path.reset();
                path.moveTo(-sz * 0.4f, -sz * 2.5f);
                path.lineTo(-sz * 0.1f, -sz * 2.85f);
                path.lineTo(sz * 0.14f, -sz * 2.55f);
                path.lineTo(sz * 0.4f, -sz * 2.42f);
                path.close();
                p.setColor(0xFF7C735E); cv.drawPath(path, p);
                p.setColor(0x88518A48);
                cv.drawRect(-sz * 0.34f, -sz * 1.2f, -sz * 0.1f, -sz * 0.45f, p);
                break;
            }
            case 4: { // uschnięte drzewo
                p.setColor(0xFF3F3229);
                path.reset();
                path.moveTo(-sz * 0.12f, 0);
                path.lineTo(-sz * 0.06f, -sz * 1.9f);
                path.lineTo(-sz * 0.5f, -sz * 2.55f);
                path.lineTo(-sz * 0.42f, -sz * 2.62f);
                path.lineTo(0, -sz * 2.05f);
                path.lineTo(sz * 0.5f, -sz * 2.65f);
                path.lineTo(sz * 0.58f, -sz * 2.56f);
                path.lineTo(sz * 0.1f, -sz * 1.85f);
                path.lineTo(sz * 0.32f, -sz * 1.35f);
                path.lineTo(sz * 0.2f, -sz * 1.28f);
                path.lineTo(0, -sz * 1.6f);
                path.lineTo(sz * 0.07f, 0);
                path.close();
                cv.drawPath(path, p);
                if (dc.zone == 6) Draw.oval(cv, p, sz * 0.18f, -sz * 1.95f, sz * 0.07f, sz * 0.07f, 0xFFFF8A3C);
                break;
            }
            case 5: { // trzciny
                for (int k = -3; k <= 3; k++) {
                    float bx = k * sz * 0.2f;
                    float top = -sz * (1.0f + ((k + 3) % 3) * 0.28f);
                    p.setStrokeWidth(sz * 0.09f);
                    p.setStyle(Paint.Style.STROKE);
                    p.setColor(k % 2 == 0 ? 0xFF6E8A45 : 0xFF849C55);
                    cv.drawLine(bx, 0, bx + k * sz * 0.06f, top, p);
                    p.setStyle(Paint.Style.FILL);
                    if (k % 2 == 0) Draw.oval(cv, p, bx + k * sz * 0.06f, top - sz * 0.12f, sz * 0.09f, sz * 0.2f, 0xFF6B4A2C);
                }
                break;
            }
            case 6: { // kwiaty
                int[] cols = {0xFFFF8FB4, 0xFFFFE27A, 0xFFB9A6FF, 0xFFEFF6FF};
                for (int k = -2; k <= 2; k++) {
                    float bx = k * sz * 0.28f;
                    float top = -sz * (0.55f + ((seed + k + 4) % 3) * 0.16f);
                    p.setStrokeWidth(sz * 0.07f); p.setStyle(Paint.Style.STROKE); p.setColor(0xFF4E8A48);
                    cv.drawLine(bx, 0, bx, top, p); p.setStyle(Paint.Style.FILL);
                    Draw.oval(cv, p, bx, top, sz * 0.16f, sz * 0.16f, cols[(seed + k + 8) % cols.length]);
                    Draw.oval(cv, p, bx, top, sz * 0.06f, sz * 0.06f, 0xFFFFF2A8);
                }
                break;
            }
            default: { // kryształ
                gp.setShader(new RadialGradient(0, -sz * 0.6f, sz * 1.3f,
                        new int[]{0x666AA8FF, 0x225B7BD6, 0x00000000}, new float[]{0f, 0.5f, 1f}, Shader.TileMode.CLAMP));
                cv.drawCircle(0, -sz * 0.6f, sz * 1.3f, gp);
                gp.setShader(null);
                path.reset();
                path.moveTo(0, -sz * 1.9f);
                path.lineTo(sz * 0.32f, -sz * 0.8f);
                path.lineTo(sz * 0.18f, 0);
                path.lineTo(-sz * 0.18f, 0);
                path.lineTo(-sz * 0.32f, -sz * 0.8f);
                path.close();
                p.setColor(0xFF6F8CFF); cv.drawPath(path, p);
                path.reset();
                path.moveTo(0, -sz * 1.9f); path.lineTo(sz * 0.32f, -sz * 0.8f); path.lineTo(0, -sz * 0.55f); path.close();
                p.setColor(0xFFA9BDFF); cv.drawPath(path, p);
                path.reset();
                path.moveTo(-sz * 0.55f, 0); path.lineTo(-sz * 0.42f, -sz * 0.9f); path.lineTo(-sz * 0.14f, 0); path.close();
                p.setColor(0xFF8C6FE0); cv.drawPath(path, p);
                path.reset();
                path.moveTo(sz * 0.12f, 0); path.lineTo(sz * 0.42f, -sz * 0.68f); path.lineTo(sz * 0.55f, 0); path.close();
                p.setColor(0xFF7F6AE0); cv.drawPath(path, p);
                break;
            }
        }
        cv.restore();
    }

    private void drawCampfire(Canvas cv, float cx, float cy) {
        float s = U * 1.15f;
        float flick = 0.82f + 0.18f * (float) Math.sin(g.timeSec * 9f);
        gp.setShader(new RadialGradient(cx, cy - s * 0.4f, s * 4.2f,
                new int[]{0x77FFB04A, 0x33FF8A2E, 0x00000000}, new float[]{0f, 0.45f, 1f}, Shader.TileMode.CLAMP));
        cv.drawCircle(cx, cy - s * 0.4f, s * 4.2f, gp);
        gp.setShader(null);
        for (int i = 0; i < 8; i++) {
            double a = i * Math.PI / 4.0 + 0.3;
            Draw.oval(cv, p, cx + (float) Math.cos(a) * s * 0.8f, cy + (float) Math.sin(a) * s * 0.38f, s * 0.22f, s * 0.15f, 0xFF6A6560);
        }
        p.setStrokeWidth(s * 0.2f); p.setStrokeCap(Paint.Cap.ROUND); p.setColor(0xFF4A2E18);
        p.setStyle(Paint.Style.STROKE);
        cv.drawLine(cx - s * 0.5f, cy + s * 0.1f, cx + s * 0.5f, cy - s * 0.2f, p);
        cv.drawLine(cx - s * 0.5f, cy - s * 0.2f, cx + s * 0.5f, cy + s * 0.1f, p);
        p.setStyle(Paint.Style.FILL);
        Draw.oval(cv, p, cx, cy - s * (0.45f * flick), s * 0.42f, s * (0.72f * flick), 0xFFFF7A1E);
        Draw.oval(cv, p, cx - s * 0.08f, cy - s * (0.55f * flick), s * 0.26f, s * (0.5f * flick), 0xFFFFB43A);
        Draw.oval(cv, p, cx, cy - s * (0.62f * flick), s * 0.13f, s * (0.3f * flick), 0xFFFFF0A8);
        for (int i = 0; i < 5; i++) {
            float ph = (g.timeSec * (0.5f + i * 0.07f) + i * 0.37f) % 1f;
            float ex = cx + (float) Math.sin(i * 2.1f + g.timeSec * 2f) * s * 0.4f;
            float ey = cy - s * 0.7f - ph * s * 2.6f;
            Draw.oval(cv, p, ex, ey, s * 0.07f * (1 - ph), s * 0.07f * (1 - ph), Draw.alpha(0xFFFFB43A, (int) ((1 - ph) * 220)));
        }
    }

    private void drawNpc(Canvas cv, float wx, float wz, boolean aldric) {
        float cx = sx(wx), cy = sy(wz);
        float S = ES * 1.05f;
        Draw.oval(cv, p, cx, cy, 0.95f * S, 0.38f * S, 0x77000000);
        cv.save();
        cv.translate(cx, cy);
        int robe = aldric ? 0xFF5B3F86 : 0xFF2F5D7A;
        int robeDark = Draw.blend(robe, 0xFF000000, 0.42f);
        int robeLight = Draw.blend(robe, 0xFFFFFFFF, 0.22f);
        path.reset();
        path.moveTo(-0.58f * S, 0);
        path.lineTo(-0.34f * S, -1.62f * S);
        path.lineTo(0.34f * S, -1.62f * S);
        path.lineTo(0.58f * S, 0);
        path.close();
        p.setColor(robe); cv.drawPath(path, p);
        p.setColor(robeDark); cv.drawRect(-0.3f * S, -1.1f * S, 0.3f * S, -0.98f * S, p);
        p.setColor(robeLight); cv.drawRect(-0.06f * S, -1.6f * S, 0.06f * S, -1.05f * S, p);
        Draw.oval(cv, p, 0, -1.95f * S, 0.36f * S, 0.38f * S, 0xFFE6C29A);
        if (aldric) {
            Draw.oval(cv, p, 0, -2.22f * S, 0.38f * S, 0.26f * S, 0xFFD9D6D0);
            path.reset(); path.moveTo(-0.3f * S, -1.62f * S); path.lineTo(0, -1.05f * S); path.lineTo(0.3f * S, -1.62f * S); path.close();
            p.setColor(0xFFE4E1DB); cv.drawPath(path, p);
            p.setStrokeWidth(0.11f * S); p.setStyle(Paint.Style.STROKE); p.setColor(0xFF5A3D22);
            cv.drawLine(0.62f * S, 0.05f * S, 0.7f * S, -2.25f * S, p);
            p.setStyle(Paint.Style.FILL);
            gp.setShader(new RadialGradient(0.7f * S, -2.4f * S, 0.55f * S,
                    new int[]{0xBBFFD77A, 0x33E6C375, 0x00000000}, new float[]{0f, 0.5f, 1f}, Shader.TileMode.CLAMP));
            cv.drawCircle(0.7f * S, -2.4f * S, 0.55f * S, gp);
            gp.setShader(null);
            Draw.oval(cv, p, 0.7f * S, -2.4f * S, 0.15f * S, 0.15f * S, 0xFFFFE9A6);
        } else {
            Draw.oval(cv, p, 0, -2.2f * S, 0.38f * S, 0.22f * S, 0xFF3B2B1E);
            p.setStrokeWidth(0.08f * S); p.setStyle(Paint.Style.STROKE); p.setColor(0xFF8A6A3A);
            cv.drawLine(0.6f * S, 0.1f * S, 1.1f * S, -2.7f * S, p);
            p.setStyle(Paint.Style.FILL);
            cv.drawLine(0.95f * S, -2.45f * S, 1.22f * S, -2.75f * S, p);
        }
        cv.restore();
        shadowText(cv, aldric ? "Starzec Aldric" : "Rybak Dobromir", cx, cy - 3.1f * S, 8.4f * d, 0xFFEFE7D6, Paint.Align.CENTER, true);
        if (aldric && eng.questIndex < GameData.QUESTS.length) {
            boolean ready = eng.questActive && eng.questProgress >= GameData.QUESTS[eng.questIndex].need;
            String mark = ready ? "?" : "!";
            float bob = (float) Math.sin(g.timeSec * 3.2f) * 2.5f * d;
            float mx = cx, my = cy - 3.9f * S + bob;
            gp.setShader(new RadialGradient(mx, my, 22 * d, new int[]{0x88FFD77A, 0x00FFD77A}, new float[]{0f, 1f}, Shader.TileMode.CLAMP));
            cv.drawCircle(mx, my, 22 * d, gp); gp.setShader(null);
            tp.setShader(null); tp.setTypeface(Ui.SERIF_BOLD); tp.setTextSize(20 * d); tp.setTextAlign(Paint.Align.CENTER);
            tp.setStyle(Paint.Style.FILL); tp.setColor(0xFFFFE4A6); tp.setShadowLayer(3 * d, 0, 1.5f * d, 0xDD3A2609);
            cv.drawText(mark, mx, my + 7 * d, tp);
            tp.setShadowLayer(0, 0, 0, 0);
        }
    }

    // -----------------------------------------------------------------------
    // Gracz
    // -----------------------------------------------------------------------
    private void drawPlayer(Canvas cv) {
        float cx = sx(eng.x), cy = sy(eng.z);
        float S = ES;
        int c = eng.cls.color;
        int cd = Draw.blend(c, 0xFF000000, 0.5f);
        int cl = Draw.blend(c, 0xFFFFFFFF, 0.35f);
        Draw.oval(cv, p, cx, cy, 1.0f * S, 0.4f * S, 0x77000000);
        Draw.ovalStroke(cv, p, cx, cy, 1.25f * S, 0.5f * S, Draw.alpha(c, 120), 1.8f * d);
        // wskaźnik kierunku
        float fa = eng.facing;
        float ax = cx + (float) Math.cos(fa) * 1.55f * S, ay = cy + (float) Math.sin(fa) * 1.55f * S * GameView.YS;
        path.reset();
        float tx = cx + (float) Math.cos(fa) * 2.15f * S, ty = cy + (float) Math.sin(fa) * 2.15f * S * GameView.YS;
        float pxr = cx + (float) Math.cos(fa + 1.57f) * 0.3f * S, pyr = cy + (float) Math.sin(fa + 1.57f) * 0.3f * S * GameView.YS;
        float pxl = cx - (float) Math.cos(fa + 1.57f) * 0.3f * S, pyl = cy - (float) Math.sin(fa + 1.57f) * 0.3f * S * GameView.YS;
        path.moveTo(tx, ty); path.lineTo(pxr, pyr); path.lineTo(pxl, pyl); path.close();
        p.setColor(Draw.alpha(cl, 180)); cv.drawPath(path, p);

        float bob = eng.moving ? (float) Math.sin(eng.anim * 11f) * 0.07f * S : 0f;
        cv.save();
        cv.translate(cx, cy + bob);

        // peleryna
        path.reset();
        path.moveTo(-0.5f * S, -1.62f * S);
        path.lineTo(0.5f * S, -1.62f * S);
        path.lineTo(0.76f * S, -0.12f * S);
        path.lineTo(0.28f * S, -0.34f * S);
        path.lineTo(0, -0.02f * S);
        path.lineTo(-0.28f * S, -0.34f * S);
        path.lineTo(-0.76f * S, -0.12f * S);
        path.close();
        p.setColor(cd); cv.drawPath(path, p);
        // nogi
        p.setColor(0xFF2A2018);
        cv.drawRoundRect(-0.34f * S, -0.62f * S, -0.08f * S, 0.02f * S, 0.08f * S, 0.08f * S, p);
        cv.drawRoundRect(0.08f * S, -0.62f * S, 0.34f * S, 0.02f * S, 0.08f * S, 0.08f * S, p);
        // tors
        Draw.roundRect(cv, p, -0.46f * S, -1.62f * S, 0.46f * S, -0.48f * S, 0.24f * S, c, 0x66000000, 1.4f * d);
        Draw.roundRect(cv, p, -0.46f * S, -1.12f * S, 0.46f * S, -0.94f * S, 0.05f * S, cd, 0, 0);
        Draw.oval(cv, p, 0, -1.15f * S, 0.11f * S, 0.11f * S, GameData.C_GOLD_B);
        // naramienniki
        Draw.oval(cv, p, -0.5f * S, -1.48f * S, 0.22f * S, 0.2f * S, cd);
        Draw.oval(cv, p, 0.5f * S, -1.48f * S, 0.22f * S, 0.2f * S, cd);
        Draw.oval(cv, p, -0.53f * S, -1.52f * S, 0.1f * S, 0.08f * S, cl);
        // głowa + kaptur
        Draw.oval(cv, p, 0, -2.0f * S, 0.42f * S, 0.42f * S, cd);
        Draw.oval(cv, p, 0, -1.93f * S, 0.3f * S, 0.32f * S, 0xFFE9C49C);
        Draw.oval(cv, p, -0.11f * S, -1.96f * S, 0.045f * S, 0.055f * S, 0xFF1E1A17);
        Draw.oval(cv, p, 0.11f * S, -1.96f * S, 0.045f * S, 0.055f * S, 0xFF1E1A17);
        Draw.roundRect(cv, p, -0.42f * S, -2.36f * S, 0.42f * S, -2.13f * S, 0.1f * S, cd, 0, 0);
        Draw.roundRect(cv, p, -0.42f * S, -2.13f * S, -0.26f * S, -1.72f * S, 0.08f * S, cd, 0, 0);
        Draw.roundRect(cv, p, 0.26f * S, -2.13f * S, 0.42f * S, -1.72f * S, 0.08f * S, cd, 0, 0);

        // broń
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeCap(Paint.Cap.ROUND);
        if (eng.cls.kind == 0) {
            p.setStrokeWidth(0.15f * S); p.setColor(0xFFD9DEE6);
            cv.drawLine(0.62f * S, -0.85f * S, 1.14f * S, -2.38f * S, p);
            p.setStrokeWidth(0.12f * S); p.setColor(0xFFE6C375);
            cv.drawLine(0.5f * S, -1.2f * S, 0.9f * S, -1.35f * S, p);
            p.setStrokeWidth(0.11f * S); p.setColor(0xFF5A3B22);
            cv.drawLine(0.56f * S, -0.62f * S, 0.66f * S, -0.98f * S, p);
        } else if (eng.cls.kind == 1) {
            p.setStrokeWidth(0.11f * S); p.setColor(0xFF8B6A3E);
            oval.set(0.5f * S, -1.45f * S, 1.15f * S, -0.55f * S);
            cv.drawArc(oval, -70, 140, false, p);
            p.setStrokeWidth(0.035f * S); p.setColor(0xFFE8E2D0);
            cv.drawLine(0.55f * S, -2.16f * S, 0.5f * S, -0.74f * S, p);
        } else {
            p.setStrokeWidth(0.11f * S); p.setColor(0xFF6B4A2A);
            cv.drawLine(0.6f * S, -0.25f * S, 0.86f * S, -2.38f * S, p);
            int orb = eng.cls.kind == 2 ? 0xFF7FB6FF : 0xFFFFE4A6;
            gp.setShader(new RadialGradient(0.86f * S, -2.5f * S, 0.55f * S,
                    new int[]{Draw.alpha(orb, 200), Draw.alpha(orb, 60), 0x00000000}, new float[]{0f, 0.45f, 1f}, Shader.TileMode.CLAMP));
            cv.drawCircle(0.86f * S, -2.5f * S, 0.55f * S, gp);
            gp.setShader(null);
            Draw.oval(cv, p, 0.86f * S, -2.5f * S, 0.17f * S, 0.17f * S, orb);
            if (eng.cls.kind == 3) {
                p.setStrokeWidth(0.07f * S); p.setColor(0xFFFFE4A6);
                cv.drawLine(0.86f * S, -2.82f * S, 0.86f * S, -2.2f * S, p);
                cv.drawLine(0.62f * S, -2.5f * S, 1.1f * S, -2.5f * S, p);
            }
        }
        p.setStyle(Paint.Style.FILL);
        cv.restore();

        shadowText(cv, eng.nick, cx, cy - 3.7f * S, 8.6f * d, GameData.C_GOLD_B, Paint.Align.CENTER, true);
    }

    // -----------------------------------------------------------------------
    // Potwory
    // -----------------------------------------------------------------------
    private void drawMob(Canvas cv, GameEngine.Mob m) {
        float cx = sx(m.x), cy = sy(m.z);
        if (cx < -80 * d || cx > w + 80 * d || cy < -110 * d || cy > h + 80 * d) return;
        float S = m.def.radius * ES;
        int col = m.def.color, dk = Draw.blend(col, 0xFF000000, 0.45f), lt = Draw.blend(col, 0xFFFFFFFF, 0.28f);
        float dir = eng.x >= m.x ? 1f : -1f;
        float wob = (float) Math.sin(m.anim * 3f) * 0.05f;

        Draw.oval(cv, p, cx, cy, 1.0f * S, 0.4f * S, 0x66000000);
        if (m.def.kind == 5 || m.def.kind == 7 || m.def.kind == 8) {
            int aura = m.def.kind == 7 ? 0xAAFF5A3A : (m.def.kind == 8 ? 0x88A98BFF : 0x777B6AD8);
            gp.setShader(new RadialGradient(cx, cy - 0.5f * S, 2.2f * S,
                    new int[]{aura, Draw.alpha(aura, 40), 0x00000000}, new float[]{0f, 0.5f, 1f}, Shader.TileMode.CLAMP));
            cv.drawCircle(cx, cy - 0.5f * S, 2.2f * S, gp); gp.setShader(null);
        }
        cv.save();
        cv.translate(cx, cy + wob * S);
        switch (m.def.kind) {
            case 0: { // wilk
                p.setStrokeWidth(0.14f * S); p.setColor(dk); p.setStyle(Paint.Style.STROKE);
                cv.drawLine(-0.55f * S, -0.35f * S, -0.62f * S, 0, p);
                cv.drawLine(0.45f * S, -0.35f * S, 0.52f * S, 0, p);
                p.setStyle(Paint.Style.FILL);
                Draw.oval(cv, p, 0, -0.62f * S, 0.92f * S, 0.46f * S, col);
                Draw.oval(cv, p, -0.15f * S, -0.78f * S, 0.62f * S, 0.24f * S, lt);
                Draw.oval(cv, p, dir * 0.82f * S, -0.86f * S, 0.4f * S, 0.36f * S, col);
                path.reset();
                path.moveTo(dir * 0.58f * S, -1.08f * S); path.lineTo(dir * 0.66f * S, -1.46f * S); path.lineTo(dir * 0.9f * S, -1.12f * S); path.close();
                p.setColor(dk); cv.drawPath(path, p);
                path.reset();
                path.moveTo(dir * 0.86f * S, -0.84f * S); path.lineTo(dir * 1.32f * S, -0.72f * S); path.lineTo(dir * 0.9f * S, -0.56f * S); path.close();
                p.setColor(lt); cv.drawPath(path, p);
                Draw.oval(cv, p, dir * 1.25f * S, -0.72f * S, 0.1f * S, 0.09f * S, 0xFF221E1E);
                Draw.oval(cv, p, dir * 0.92f * S, -0.96f * S, 0.07f * S, 0.07f * S, 0xFFFF5A3A);
                p.setStrokeWidth(0.13f * S); p.setStyle(Paint.Style.STROKE); p.setColor(dk);
                cv.drawLine(-0.85f * S, -0.72f * S, -1.3f * S, -0.95f * S, p);
                p.setStyle(Paint.Style.FILL);
                break;
            }
            case 1: { // dzik
                p.setColor(dk);
                cv.drawRect(-0.55f * S, -0.35f * S, -0.32f * S, 0, p);
                cv.drawRect(0.32f * S, -0.35f * S, 0.55f * S, 0, p);
                Draw.oval(cv, p, 0, -0.68f * S, 1.05f * S, 0.56f * S, col);
                Draw.oval(cv, p, -0.1f * S, -0.94f * S, 0.7f * S, 0.26f * S, dk);
                Draw.oval(cv, p, dir * 0.92f * S, -0.76f * S, 0.44f * S, 0.42f * S, col);
                Draw.oval(cv, p, dir * 1.28f * S, -0.66f * S, 0.24f * S, 0.22f * S, lt);
                p.setStrokeWidth(0.12f * S); p.setStyle(Paint.Style.STROKE); p.setColor(0xFFF2E8D0);
                cv.drawLine(dir * 1.12f * S, -0.52f * S, dir * 1.42f * S, -0.86f * S, p);
                cv.drawLine(dir * 1.26f * S, -0.5f * S, dir * 1.5f * S, -0.78f * S, p);
                p.setStyle(Paint.Style.FILL);
                Draw.oval(cv, p, dir * 0.98f * S, -0.88f * S, 0.08f * S, 0.07f * S, 0xFFFFD05A);
                break;
            }
            case 2: { // goblin
                p.setColor(dk);
                cv.drawRect(-0.38f * S, -0.4f * S, -0.14f * S, 0, p);
                cv.drawRect(0.14f * S, -0.4f * S, 0.38f * S, 0, p);
                Draw.oval(cv, p, 0, -0.95f * S, 0.48f * S, 0.56f * S, col);
                Draw.roundRect(cv, p, -0.4f * S, -0.95f * S, 0.4f * S, -0.68f * S, 0.08f * S, 0xFF5B3A22, 0, 0);
                Draw.oval(cv, p, 0, -1.68f * S, 0.42f * S, 0.4f * S, lt);
                path.reset(); path.moveTo(-0.34f * S, -1.78f * S); path.lineTo(-0.86f * S, -2.02f * S); path.lineTo(-0.36f * S, -1.5f * S); path.close();
                p.setColor(col); cv.drawPath(path, p);
                path.reset(); path.moveTo(0.34f * S, -1.78f * S); path.lineTo(0.86f * S, -2.02f * S); path.lineTo(0.36f * S, -1.5f * S); path.close();
                cv.drawPath(path, p);
                Draw.oval(cv, p, -0.14f * S, -1.72f * S, 0.08f * S, 0.06f * S, 0xFFFFE45A);
                Draw.oval(cv, p, 0.14f * S, -1.72f * S, 0.08f * S, 0.06f * S, 0xFFFFE45A);
                p.setStrokeWidth(0.14f * S); p.setStyle(Paint.Style.STROKE); p.setColor(0xFF6B4A2A);
                cv.drawLine(dir * 0.45f * S, -1.2f * S, dir * 0.92f * S, -2.2f * S, p);
                p.setStyle(Paint.Style.FILL);
                Draw.oval(cv, p, dir * 0.95f * S, -2.25f * S, 0.2f * S, 0.2f * S, 0xFF7E7A72);
                break;
            }
            case 3: { // szkielet
                p.setColor(dk); p.setStrokeWidth(0.12f * S); p.setStyle(Paint.Style.STROKE);
                cv.drawLine(-0.2f * S, -0.55f * S, -0.24f * S, 0, p);
                cv.drawLine(0.2f * S, -0.55f * S, 0.24f * S, 0, p);
                p.setStyle(Paint.Style.FILL);
                for (int i = 0; i < 3; i++) Draw.oval(cv, p, 0, -(0.68f + i * 0.2f) * S, (0.3f - i * 0.04f) * S, 0.1f * S, col);
                p.setStrokeWidth(0.07f * S); p.setStyle(Paint.Style.STROKE); p.setColor(col);
                cv.drawLine(0, -1.18f * S, 0, -0.55f * S, p);
                cv.drawLine(-0.4f * S, -1.28f * S, -0.58f * S, -0.78f * S, p);
                cv.drawLine(0.4f * S, -1.28f * S, 0.62f * S, -0.92f * S, p);
                p.setStyle(Paint.Style.FILL);
                Draw.oval(cv, p, 0, -1.7f * S, 0.38f * S, 0.4f * S, col);
                Draw.oval(cv, p, -0.13f * S, -1.72f * S, 0.09f * S, 0.1f * S, 0xFF1C1B22);
                Draw.oval(cv, p, 0.13f * S, -1.72f * S, 0.09f * S, 0.1f * S, 0xFF1C1B22);
                Draw.oval(cv, p, 0, -1.55f * S, 0.07f * S, 0.05f * S, 0xFF1C1B22);
                p.setStrokeWidth(0.11f * S); p.setStyle(Paint.Style.STROKE); p.setColor(0xFFB0A896);
                cv.drawLine(0.6f * S, -0.95f * S, 1.12f * S, -2.2f * S, p);
                p.setStyle(Paint.Style.FILL);
                break;
            }
            case 4: { // bagienny pływak
                Draw.oval(cv, p, 0, -0.55f * S, 0.82f * S, 0.62f * S, col);
                Draw.oval(cv, p, 0, -0.42f * S, 0.92f * S, 0.34f * S, dk);
                Draw.oval(cv, p, -0.18f * S, -0.78f * S, 0.4f * S, 0.25f * S, lt);
                Draw.oval(cv, p, -0.26f * S, -0.76f * S, 0.13f * S, 0.15f * S, 0xFFEFFFE0);
                Draw.oval(cv, p, 0.26f * S, -0.76f * S, 0.13f * S, 0.15f * S, 0xFFEFFFE0);
                Draw.oval(cv, p, -0.26f * S, -0.75f * S, 0.06f * S, 0.08f * S, 0xFF16241A);
                Draw.oval(cv, p, 0.26f * S, -0.75f * S, 0.06f * S, 0.08f * S, 0xFF16241A);
                for (int i = 0; i < 3; i++) {
                    float bx = (-0.45f + i * 0.45f) * S;
                    p.setStrokeWidth(0.08f * S); p.setStyle(Paint.Style.STROKE); p.setColor(0xAA7FC08A);
                    cv.drawLine(bx, -0.2f * S, bx + (float) Math.sin(m.anim * 2 + i) * 0.08f * S, 0.1f * S, p);
                    p.setStyle(Paint.Style.FILL);
                }
                break;
            }
            case 5: { // zjawa
                path.reset();
                path.moveTo(0, -2.15f * S);
                path.quadTo(0.75f * S, -1.95f * S, 0.62f * S, -0.85f * S);
                path.lineTo(0.48f * S, -0.25f * S);
                path.lineTo(0.22f * S, -0.6f * S);
                path.lineTo(0, -0.12f * S);
                path.lineTo(-0.22f * S, -0.6f * S);
                path.lineTo(-0.48f * S, -0.25f * S);
                path.lineTo(-0.62f * S, -0.85f * S);
                path.quadTo(-0.75f * S, -1.95f * S, 0, -2.15f * S);
                path.close();
                p.setColor(dk); cv.drawPath(path, p);
                Draw.oval(cv, p, 0, -1.62f * S, 0.36f * S, 0.4f * S, 0xFF231E3C);
                Draw.oval(cv, p, -0.13f * S, -1.66f * S, 0.08f * S, 0.07f * S, 0xFF8FE6FF);
                Draw.oval(cv, p, 0.13f * S, -1.66f * S, 0.08f * S, 0.07f * S, 0xFF8FE6FF);
                Draw.oval(cv, p, -0.38f * S, -1.1f * S, 0.1f * S, 0.16f * S, lt);
                Draw.oval(cv, p, 0.38f * S, -1.1f * S, 0.1f * S, 0.16f * S, lt);
                break;
            }
            case 6: { // kamienny kolos
                p.setColor(dk);
                cv.drawRect(-0.55f * S, -0.55f * S, -0.18f * S, 0, p);
                cv.drawRect(0.18f * S, -0.55f * S, 0.55f * S, 0, p);
                Draw.roundRect(cv, p, -0.68f * S, -1.62f * S, 0.68f * S, -0.45f * S, 0.16f * S, col, 0x55000000, 2f * d);
                Draw.roundRect(cv, p, -0.92f * S, -1.62f * S, -0.5f * S, -0.82f * S, 0.16f * S, Draw.blend(col, 0xFFFFFFFF, 0.16f), 0, 0);
                Draw.roundRect(cv, p, 0.5f * S, -1.62f * S, 0.92f * S, -0.82f * S, 0.16f * S, Draw.blend(col, 0xFFFFFFFF, 0.16f), 0, 0);
                Draw.roundRect(cv, p, -0.36f * S, -2.1f * S, 0.36f * S, -1.62f * S, 0.12f * S, lt, 0, 0);
                Draw.oval(cv, p, -0.14f * S, -1.88f * S, 0.08f * S, 0.06f * S, 0xFF7FE8FF);
                Draw.oval(cv, p, 0.14f * S, -1.88f * S, 0.08f * S, 0.06f * S, 0xFF7FE8FF);
                Draw.oval(cv, p, 0, -1.12f * S, 0.22f * S, 0.22f * S, 0xFF7FE8FF);
                Draw.oval(cv, p, -0.45f * S, -0.62f * S, 0.28f * S, 0.14f * S, 0x88568A4A);
                break;
            }
            case 7: { // boss — Cień Vorthraxa
                path.reset();
                path.moveTo(-0.2f * S, -1.7f * S); path.lineTo(-1.7f * S, -2.9f * S); path.lineTo(-1.2f * S, -1.35f * S); path.lineTo(-0.55f * S, -0.7f * S); path.close();
                p.setColor(0xFF2A1216); cv.drawPath(path, p);
                path.reset();
                path.moveTo(0.2f * S, -1.7f * S); path.lineTo(1.7f * S, -2.9f * S); path.lineTo(1.2f * S, -1.35f * S); path.lineTo(0.55f * S, -0.7f * S); path.close();
                cv.drawPath(path, p);
                Draw.oval(cv, p, -0.38f * S, -0.42f * S, 0.32f * S, 0.45f * S, 0xFF3B1618);
                Draw.oval(cv, p, 0.38f * S, -0.42f * S, 0.32f * S, 0.45f * S, 0xFF3B1618);
                Draw.oval(cv, p, 0, -1.18f * S, 0.72f * S, 0.82f * S, col);
                Draw.oval(cv, p, 0, -1.05f * S, 0.46f * S, 0.52f * S, 0xFF6E2024);
                Draw.oval(cv, p, 0, -1.18f * S, 0.2f * S, 0.24f * S, 0xFFFF7A3A);
                Draw.oval(cv, p, 0, -2.15f * S, 0.5f * S, 0.48f * S, 0xFF7A272B);
                path.reset(); path.moveTo(-0.42f * S, -2.5f * S); path.lineTo(-0.82f * S, -3.25f * S); path.lineTo(-0.16f * S, -2.62f * S); path.close();
                p.setColor(0xFF38171A); cv.drawPath(path, p);
                path.reset(); path.moveTo(0.42f * S, -2.5f * S); path.lineTo(0.82f * S, -3.25f * S); path.lineTo(0.16f * S, -2.62f * S); path.close();
                cv.drawPath(path, p);
                Draw.oval(cv, p, -0.2f * S, -2.18f * S, 0.11f * S, 0.08f * S, 0xFFFFC04A);
                Draw.oval(cv, p, 0.2f * S, -2.18f * S, 0.11f * S, 0.08f * S, 0xFFFFC04A);
                break;
            }
            default: { // Kamień Metin
                Draw.oval(cv, p, 0, -0.15f * S, 0.95f * S, 0.34f * S, 0x88000000);
                path.reset();
                path.moveTo(-0.55f * S, 0);
                path.lineTo(-0.42f * S, -1.85f * S);
                path.lineTo(-0.05f * S, -2.35f * S);
                path.lineTo(0.42f * S, -1.9f * S);
                path.lineTo(0.6f * S, 0);
                path.close();
                p.setColor(0xFF5C6474); cv.drawPath(path, p);
                path.reset();
                path.moveTo(-0.55f * S, 0); path.lineTo(-0.42f * S, -1.85f * S); path.lineTo(-0.05f * S, -2.35f * S); path.lineTo(-0.1f * S, 0); path.close();
                p.setColor(0xFF7C8798); cv.drawPath(path, p);
                p.setStrokeWidth(0.09f * S); p.setStyle(Paint.Style.STROKE);
                float glow = 0.6f + 0.4f * (float) Math.sin(m.anim * 2.6f);
                p.setColor(Draw.alpha(0xFFB79BFF, (int) (140 + 115 * glow)));
                cv.drawLine(-0.12f * S, -1.7f * S, 0.18f * S, -1.25f * S, p);
                cv.drawLine(0.18f * S, -1.25f * S, -0.05f * S, -0.82f * S, p);
                cv.drawLine(-0.24f * S, -0.72f * S, 0.24f * S, -0.58f * S, p);
                p.setStyle(Paint.Style.FILL);
                Draw.oval(cv, p, 0, -1.2f * S, 0.11f * S, 0.11f * S, Draw.alpha(0xFFE2D4FF, (int) (160 + 90 * glow)));
                break;
            }
        }
        if (m.hitFlash > 0f) {
            int a = (int) Math.min(150, m.hitFlash * 700);
            Draw.oval(cv, p, 0, -0.95f * S, 0.85f * S, 0.95f * S, Draw.alpha(0xFFFFFFFF, a));
        }
        cv.restore();

        // pasek życia i nazwa
        boolean show = m == eng.target || m.hp < m.maxHp || dist(eng.x, eng.z, m.x, m.z) < 16f;
        if (show) {
            float topY = cy - (m.def.kind == 7 ? 3.3f : 2.5f) * S - 4f * d;
            float bw = Math.max(34f * d, m.def.radius * 2.5f * U);
            float bh = 4.2f * d;
            Draw.roundRect(cv, p, cx - bw / 2f, topY, cx + bw / 2f, topY + bh, bh / 2f, 0xCC05070C, 0, 0);
            float frac = Math.max(0f, Math.min(1f, m.hp / m.maxHp));
            if (frac > 0f) {
                int hpCol = m == eng.target ? 0xFFF0C050 : 0xFFE05048;
                Draw.roundRect(cv, p, cx - bw / 2f + d, topY + d, cx - bw / 2f + d + (bw - 2 * d) * frac, topY + bh - d, (bh - 2 * d) / 2f, hpCol, 0, 0);
            }
            String label = (m.def.kind == 7 ? "BOSS · " : "") + m.def.name + "  Lv " + m.def.level;
            int nameCol = m == eng.target ? GameData.C_GOLD_B : (m.def.kind == 8 ? 0xFFC9B8FF : (m.def.kind == 7 ? 0xFFFF9A6A : 0xFFEDE4D2));
            shadowText(cv, label, cx, topY - 5f * d, 8.0f * d, nameCol, Paint.Align.CENTER, true);
        }
    }

    // -----------------------------------------------------------------------
    // Efekty świata
    // -----------------------------------------------------------------------
    private void drawFx(Canvas cv) {
        for (GameEngine.RingFx r : eng.rings) {
            float t = 1f - r.life / r.maxLife;
            float rad = Math.max(0.1f, r.maxRadius * t) * U;
            int a = (int) (220 * (1f - t));
            Draw.ovalStroke(cv, p, sx(r.x), sy(r.z), rad, rad * GameView.YS, Draw.alpha(r.color, a), Math.max(1.5f, (1f - t) * 5f * d));
        }
        for (GameEngine.SlashFx s : eng.slashes) {
            float t = s.life / 0.22f;
            float cx = sx(s.x), cy = sy(s.z);
            float rr = s.range * U * 1.9f;
            oval.set(cx - rr, cy - rr * GameView.YS, cx + rr, cy + rr * GameView.YS);
            p.setShader(null); p.setStyle(Paint.Style.STROKE);
            p.setStrokeCap(Paint.Cap.ROUND);
            p.setStrokeWidth((4.5f * t + 1f) * d);
            p.setColor(Draw.alpha(s.color, (int) (220 * t)));
            float deg = (float) Math.toDegrees(s.angle);
            cv.drawArc(oval, deg - 65f, 130f, false, p);
            p.setStyle(Paint.Style.FILL);
        }
        for (GameEngine.Particle pt : eng.particles) {
            float t = pt.life / pt.maxLife;
            float rad = pt.size * U * 0.38f * (0.5f + 0.5f * t);
            Draw.oval(cv, p, sx(pt.x), sy(pt.z) - 0.5f * U, rad, rad, Draw.alpha(pt.color, (int) (235 * t)));
        }
        for (GameEngine.FloatText ft : eng.texts) {
            float a = Math.min(1f, ft.life / 0.35f);
            tp.setShader(null);
            tp.setTypeface(Ui.SANS_BOLD);
            tp.setTextSize(ft.size * 10.5f * d);
            tp.setTextAlign(Paint.Align.CENTER);
            tp.setStyle(Paint.Style.FILL);
            tp.setColor(Draw.alpha(ft.color, (int) (255 * a)));
            tp.setShadowLayer(2.2f * d, 0, 1.3f * d, 0xCC000000);
            cv.drawText(ft.text, sx(ft.x), sy(ft.z), tp);
            tp.setShadowLayer(0, 0, 0, 0);
        }
    }

    // -----------------------------------------------------------------------
    // Zmierzch / noc / deszcz / mgła / winieta
    // -----------------------------------------------------------------------
    private void drawLightWeather(Canvas cv) {
        if (eng.timeMode == 1) {
            cv.drawColor(0x28FF8A3C);
        } else if (eng.timeMode == 2) {
            gp.setShader(new RadialGradient(w * 0.5f, h * 0.5f, Math.max(w, h) * 0.72f,
                    new int[]{0x22071026, 0x77071026, 0xCC071026}, new float[]{0f, 0.45f, 1f}, Shader.TileMode.CLAMP));
            cv.drawRect(0, 0, w, h, gp);
            gp.setShader(null);
            // świetliki
            for (int i = 0; i < 16; i++) {
                float fx = ((i * 131 + 37) % 100) / 100f * w + (float) Math.sin(g.timeSec * 0.6f + i) * 24f * d;
                float fy = ((i * 71 + 19) % 100) / 100f * h + (float) Math.cos(g.timeSec * 0.5f + i * 1.7f) * 18f * d;
                float a = 0.3f + 0.5f * (float) Math.abs(Math.sin(g.timeSec * 1.4f + i));
                Draw.oval(cv, p, fx, fy, 2.2f * d, 2.2f * d, Draw.alpha(0xFFD8FF9A, (int) (a * 220)));
            }
        }
        if (eng.weather == 1) {
            p.setShader(null);
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(1.15f * d);
            p.setColor(0x55B8D4F0);
            float fall = g.timeSec;
            for (int i = 0; i < 110; i++) {
                float px = ((i * 197 + (int) (fall * 240f) * (1 + i % 3)) % (w + 160)) - 80;
                float py = ((i * 113 + (int) (fall * 860f) * (1 + i % 2)) % (h + 120)) - 60;
                cv.drawLine(px, py, px - 7 * d, py + 19 * d, p);
            }
            p.setStyle(Paint.Style.FILL);
        } else if (eng.weather == 2) {
            cv.drawColor(0x2E8CA0A8);
            for (int i = 0; i < 4; i++) {
                float fx = w * (0.15f + i * 0.28f) + (float) Math.sin(g.timeSec * 0.25f + i) * 80 * d;
                float fy = h * (0.35f + (i % 2) * 0.3f);
                gp.setShader(new RadialGradient(fx, fy, w * 0.32f,
                        new int[]{0x338FA3A8, 0x118FA3A8, 0x00000000}, new float[]{0f, 0.5f, 1f}, Shader.TileMode.CLAMP));
                oval.set(fx - w * 0.32f, fy - h * 0.16f, fx + w * 0.32f, fy + h * 0.16f);
                cv.drawOval(oval, gp);
            }
            gp.setShader(null);
        }
        // Winieta
        gp.setShader(new RadialGradient(w * 0.5f, h * 0.5f, Math.max(w, h) * 0.78f,
                new int[]{0x00000000, 0x00000000, 0x77000000}, new float[]{0f, 0.62f, 1f}, Shader.TileMode.CLAMP));
        cv.drawRect(0, 0, w, h, gp);
        gp.setShader(null);
        // Błysk poziomu
        if (g.levelFlash > 0f) {
            int a = (int) (Math.min(1f, g.levelFlash / 0.7f) * 110);
            gp.setShader(new RadialGradient(w * 0.5f, h * 0.5f, Math.max(w, h) * 0.7f,
                    new int[]{0x00000000, Draw.alpha(GameData.C_GOLD_B, a)}, new float[]{0.55f, 1f}, Shader.TileMode.CLAMP));
            cv.drawRect(0, 0, w, h, gp);
            gp.setShader(null);
        }
    }
}
