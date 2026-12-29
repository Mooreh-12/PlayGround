package com.aetheria.kroniki;

import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;

/** Wspólne operacje rysujące (kolory, panele, tekst, zawijanie). */
public final class Draw {
    private Draw() {}

    public static int blend(int a, int b, float t) {
        t = Math.max(0f, Math.min(1f, t));
        int ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
        int br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
        int r = Math.round(ar + (br - ar) * t);
        int g = Math.round(ag + (bg - ag) * t);
        int bl = Math.round(ab + (bb - ab) * t);
        return Color.rgb(r, g, bl);
    }

    public static int alpha(int color, int a) {
        a = Math.max(0, Math.min(255, a));
        return (color & 0x00FFFFFF) | (a << 24);
    }

    public static void roundRect(Canvas cv, Paint p, float l, float t, float r, float b, float rad, int fill, int stroke, float strokeW) {
        p.setShader(null);
        p.setStyle(Paint.Style.FILL);
        p.setColor(fill);
        cv.drawRoundRect(l, t, r, b, rad, rad, p);
        if (stroke != 0) {
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(strokeW > 0 ? strokeW : 1f);
            p.setColor(stroke);
            cv.drawRoundRect(l, t, r, b, rad, rad, p);
            p.setStyle(Paint.Style.FILL);
        }
    }

    public static void oval(Canvas cv, Paint p, float cx, float cy, float rx, float ry, int fill) {
        p.setShader(null);
        p.setStyle(Paint.Style.FILL);
        p.setColor(fill);
        cv.drawOval(cx - rx, cy - ry, cx + rx, cy + ry, p);
    }

    public static void ovalStroke(Canvas cv, Paint p, float cx, float cy, float rx, float ry, int color, float width) {
        p.setShader(null);
        p.setStyle(Paint.Style.STROKE);
        p.setColor(color);
        p.setStrokeWidth(width);
        cv.drawOval(cx - rx, cy - ry, cx + rx, cy + ry, p);
        p.setStyle(Paint.Style.FILL);
    }

    public static void text(Canvas cv, Paint tp, String s, float x, float y, float sizePx, int color, Typeface tf, Paint.Align align) {
        tp.setShader(null);
        tp.setTypeface(tf);
        tp.setTextSize(sizePx);
        tp.setColor(color);
        tp.setTextAlign(align);
        tp.setShadowLayer(0, 0, 0, 0);
        tp.setStyle(Paint.Style.FILL);
        cv.drawText(s == null ? "" : s, x, y, tp);
    }

    /** Rysuje zawinięty tekst; zwraca wysokość zajętą w pikselach. */
    public static float wrapped(Canvas cv, Paint tp, String text, float x, float y, float maxWidth, float sizePx,
                                int color, Typeface tf, Paint.Align align, float lineH, int maxLines) {
        if (text == null || text.isEmpty()) return 0f;
        tp.setShader(null);
        tp.setTypeface(tf);
        tp.setTextSize(sizePx);
        tp.setTextAlign(align);
        tp.setColor(color);
        tp.setStyle(Paint.Style.FILL);
        tp.setShadowLayer(0, 0, 0, 0);
        String[] words = text.split(" ");
        StringBuilder line = new StringBuilder();
        int lines = 0;
        float curY = y;
        for (String word : words) {
            String test = line.length() == 0 ? word : line + " " + word;
            if (tp.measureText(test) > maxWidth && line.length() > 0) {
                cv.drawText(line.toString(), x, curY, tp);
                lines++;
                curY += lineH;
                line.setLength(0);
                line.append(word);
                if (lines >= maxLines) return lines * lineH;
            } else {
                line.setLength(0);
                line.append(test);
            }
        }
        if (line.length() > 0 && lines < maxLines) {
            cv.drawText(line.toString(), x, curY, tp);
            lines++;
            curY += lineH;
        }
        return curY - y;
    }

    public static float dp(GameView g, float v) { return v * g.d; }
}
