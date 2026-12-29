package com.aetheria.kroniki;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.Shader;
import android.view.View;

import java.util.Random;

/**
 * Malowany proceduralnie pejzaż fantasy (niebo, księżyc, góry, zamek, las, iskry)
 * używany jako tło ekranu logowania i wyboru bohatera. Brak jakichkolwiek plików graficznych.
 */
public final class BackgroundView extends View {
    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint glow = new Paint(Paint.ANTI_ALIAS_FLAG);
    private long startNs;
    private float[] starsX, starsY, starsR, starsTw;
    private float[] emberX, emberY, emberV, emberS, emberPh;
    private final Random rnd = new Random(4242);

    public BackgroundView(Context context) {
        super(context);
        setLayerType(LAYER_TYPE_HARDWARE, null);
        starsX = new float[90]; starsY = new float[90]; starsR = new float[90]; starsTw = new float[90];
        for (int i = 0; i < 90; i++) {
            starsX[i] = rnd.nextFloat(); starsY[i] = rnd.nextFloat() * 0.62f;
            starsR[i] = 0.6f + rnd.nextFloat() * 1.6f; starsTw[i] = rnd.nextFloat() * 6.28f;
        }
        emberX = new float[46]; emberY = new float[46]; emberV = new float[46]; emberS = new float[46]; emberPh = new float[46];
        for (int i = 0; i < 46; i++) {
            emberX[i] = rnd.nextFloat(); emberY[i] = rnd.nextFloat();
            emberV[i] = 0.012f + rnd.nextFloat() * 0.03f;
            emberS[i] = 1.2f + rnd.nextFloat() * 2.6f;
            emberPh[i] = rnd.nextFloat() * 6.28f;
        }
        startNs = System.nanoTime();
    }

    @Override
    protected void onAttachedToWindow() {
        super.onAttachedToWindow();
        postOnAnimation(frame);
    }

    @Override
    protected void onDetachedFromWindow() {
        removeCallbacks(frame);
        super.onDetachedFromWindow();
    }

    private final Runnable frame = new Runnable() {
        @Override public void run() {
            invalidate();
            postOnAnimation(this);
        }
    };

    private float t() {
        return (System.nanoTime() - startNs) / 1_000_000_000f;
    }

    @Override
    protected void onDraw(Canvas cv) {
        int w = getWidth(), h = getHeight();
        if (w <= 0 || h <= 0) return;
        float tt = t();
        float d = getResources().getDisplayMetrics().density;

        // Niebo
        paint.setShader(new LinearGradient(0, 0, 0, h,
                new int[]{0xFF050810, 0xFF0B1626, 0xFF1E2C3E, 0xFF4A3324, 0xFF241A15},
                new float[]{0f, 0.34f, 0.62f, 0.84f, 1f}, Shader.TileMode.CLAMP));
        cv.drawRect(0, 0, w, h, paint);
        paint.setShader(null);

        // Gwiazdy
        for (int i = 0; i < starsX.length; i++) {
            float tw = 0.45f + 0.55f * (float) Math.abs(Math.sin(tt * 0.9f + starsTw[i]));
            paint.setColor(Color.argb((int) (tw * 190), 255, 240, 214));
            cv.drawCircle(starsX[i] * w, starsY[i] * h, starsR[i] * d * 0.55f, paint);
        }

        // Księżyc z poświatą
        float mx = w * 0.73f, my = h * 0.24f;
        glow.setShader(new RadialGradient(mx, my, h * 0.62f,
                new int[]{0x66FFD98A, 0x22E6A85C, 0x00000000}, new float[]{0f, 0.36f, 1f}, Shader.TileMode.CLAMP));
        cv.drawCircle(mx, my, h * 0.62f, glow);
        glow.setShader(null);
        paint.setColor(0xFFFFE9BC);
        cv.drawCircle(mx, my, h * 0.075f, paint);
        paint.setColor(0x33FFD68A);
        cv.drawCircle(mx - h * 0.02f, my - h * 0.015f, h * 0.05f, paint);

        // Warstwy gór
        drawRidge(cv, w, h, 0.60f, 0.16f, 0xFF172437, 3, 0.8f, 0.5f);
        drawRidge(cv, w, h, 0.70f, 0.13f, 0xFF101B2B, 5, 1.3f, 1.1f);

        // Zamek / ruiny na wzgórzu
        drawCastle(cv, w, h, d, tt);

        // Mgła nad doliną
        paint.setColor(0x163B5A78);
        cv.drawRect(0, h * 0.72f, w, h * 0.86f, paint);

        // Przedni grunt
        paint.setShader(new LinearGradient(0, h * 0.78f, 0, h,
                new int[]{0xFF0E1A16, 0xFF070D0B}, null, Shader.TileMode.CLAMP));
        cv.drawRect(0, h * 0.78f, w, h, paint);
        paint.setShader(null);

        // Sosny na pierwszym planie
        drawPines(cv, w, h, d, 0.04f, 0.34f, 0.78f, 1.0f, 0xFF060B0A);
        drawPines(cv, w, h, d, 0.86f, 1.06f, 0.80f, 1.15f, 0xFF070C0B);

        // Iskry / świetliki
        for (int i = 0; i < emberX.length; i++) {
            float y = (emberY[i] - tt * emberV[i]) % 1f;
            if (y < 0) y += 1f;
            float x = emberX[i] + (float) Math.sin(tt * 0.7f + emberPh[i]) * 0.018f;
            float a = 0.35f + 0.5f * (float) Math.abs(Math.sin(tt * 1.6f + emberPh[i]));
            paint.setColor(Color.argb((int) (a * 190), 255, 196 + (i % 3) * 14, 110 + (i % 4) * 16));
            cv.drawCircle(x * w, y * h, emberS[i] * d * 0.5f, paint);
        }

        // Winieta i przyciemnienie lewej strony pod tekst
        paint.setShader(new LinearGradient(0, 0, w * 0.75f, 0, new int[]{0xE605080E, 0x9905080E, 0x0005080E}, new float[]{0f, 0.55f, 1f}, Shader.TileMode.CLAMP));
        cv.drawRect(0, 0, w, h, paint);
        paint.setShader(new RadialGradient(w * 0.5f, h * 0.45f, Math.max(w, h) * 0.78f,
                new int[]{0x00000000, 0x00000000, 0xAA02040A}, new float[]{0f, 0.62f, 1f}, Shader.TileMode.CLAMP));
        cv.drawRect(0, 0, w, h, paint);
        paint.setShader(null);
    }

    private void drawRidge(Canvas cv, int w, int h, float baseY, float amp, int color, int seed, float freq, float phase) {
        Path p = new Path();
        p.moveTo(0, h);
        for (int x = 0; x <= w; x += Math.max(4, w / 96)) {
            float u = x / (float) w;
            float y = baseY * h
                    - (float) Math.sin(u * 6.2832f * freq + phase + seed) * amp * h * 0.42f
                    - (float) Math.sin(u * 6.2832f * freq * 2.3f + seed * 1.7f) * amp * h * 0.2f
                    - (float) Math.sin(u * 6.2832f * freq * 0.45f + phase) * amp * h * 0.5f;
            p.lineTo(x, y);
        }
        p.lineTo(w, h);
        p.close();
        paint.setColor(color);
        cv.drawPath(p, paint);
    }

    private void drawCastle(Canvas cv, int w, int h, float d, float tt) {
        float cx = w * 0.70f, base = h * 0.77f;
        float s = h * 0.0022f;
        paint.setColor(0xFF0B131E);
        // wzgórze
        Path hill = new Path();
        hill.moveTo(cx - 150 * s * d, base);
        hill.quadTo(cx, base - 26 * s * d, cx + 165 * s * d, base + 2 * s * d);
        hill.lineTo(cx + 200 * s * d, base + 30 * s * d);
        hill.lineTo(cx - 185 * s * d, base + 30 * s * d);
        hill.close();
        cv.drawPath(hill, paint);
        // mury i wieże
        cv.drawRect(cx - 64 * s * d, base - 54 * s * d, cx + 72 * s * d, base, paint);
        int[] tx = {-78, -34, 44, 78};
        int[] th = {108, 84, 96, 122};
        int[] tw = {26, 22, 24, 28};
        for (int i = 0; i < 4; i++) {
            float left = cx + tx[i] * s * d - tw[i] * s * d * 0.5f;
            float right = cx + tx[i] * s * d + tw[i] * s * d * 0.5f;
            float top = base - th[i] * s * d;
            cv.drawRect(left, top, right, base, paint);
            Path roof = new Path();
            roof.moveTo(left - 6 * s * d, top);
            roof.lineTo((left + right) * 0.5f, top - 34 * s * d);
            roof.lineTo(right + 6 * s * d, top);
            roof.close();
            cv.drawPath(roof, paint);
            // okna
            if (i != 1) {
                paint.setColor(0xCCFFC56A);
                cv.drawRect((left + right) * 0.5f - 2.2f * s * d, top + 22 * s * d, (left + right) * 0.5f + 2.2f * s * d, top + 34 * s * d, paint);
                paint.setColor(0xFF0B131E);
            }
        }
        // brama
        paint.setColor(0xFF1A2433);
        cv.drawRect(cx - 12 * s * d, base - 36 * s * d, cx + 12 * s * d, base, paint);
        // okna w murze
        paint.setColor(Color.argb((int) (150 + 80 * Math.abs(Math.sin(tt * 1.3f))), 255, 197, 106));
        cv.drawRect(cx - 42 * s * d, base - 42 * s * d, cx - 34 * s * d, base - 32 * s * d, paint);
        cv.drawRect(cx + 20 * s * d, base - 44 * s * d, cx + 28 * s * d, base - 34 * s * d, paint);
        paint.setColor(0xFF0B131E);
    }

    private void drawPines(Canvas cv, int w, int h, float d, float fromX, float toX, float baseY, float scale, int color) {
        Random r = new Random((long) (fromX * 10000) + 77);
        int count = 16;
        paint.setColor(color);
        for (int i = 0; i < count; i++) {
            float u = fromX + (toX - fromX) * (i / (float) (count - 1));
            float bx = u * w;
            float by = baseY * h + r.nextFloat() * h * 0.16f;
            float size = (h * (0.16f + r.nextFloat() * 0.22f)) * scale;
            // pień
            cv.drawRect(bx - size * 0.035f, by - size * 0.25f, bx + size * 0.035f, by, paint);
            for (int k = 0; k < 4; k++) {
                float top = by - size * (0.35f + k * 0.24f) - size * 0.28f;
                float half = size * (0.30f - k * 0.055f);
                float bottom = by - size * (0.18f + k * 0.22f);
                Path p = new Path();
                p.moveTo(bx, top);
                p.lineTo(bx + half, bottom);
                p.lineTo(bx + half * 0.35f, bottom - size * 0.02f);
                p.lineTo(bx, bottom + size * 0.03f);
                p.lineTo(bx - half * 0.35f, bottom - size * 0.02f);
                p.lineTo(bx - half, bottom);
                p.close();
                cv.drawPath(p, paint);
            }
        }
    }
}
