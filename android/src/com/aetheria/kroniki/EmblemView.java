package com.aetheria.kroniki;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Shader;
import android.view.View;

/** Złota pieczęć z koroną — godło Kronik Aetherii rysowane wektorowo. */
final class EmblemView extends View {
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path path = new Path();
    private final int sizeDp;

    EmblemView(Context c, int sizeDp) {
        super(c);
        this.sizeDp = sizeDp;
    }

    @Override
    protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
        int px = Math.round(sizeDp * getResources().getDisplayMetrics().density);
        setMeasuredDimension(px, px);
    }

    @Override
    protected void onDraw(Canvas cv) {
        float w = getWidth(), h = getHeight();
        if (w <= 0) return;
        float cx = w * 0.5f, cy = h * 0.5f;
        float r = Math.min(w, h) * 0.47f;
        // poświata
        p.setShader(new android.graphics.RadialGradient(cx, cy, r * 1.25f,
                new int[]{0x55FFD77A, 0x00FFD77A}, new float[]{0f, 1f}, Shader.TileMode.CLAMP));
        cv.drawCircle(cx, cy, r * 1.25f, p);
        p.setShader(null);
        // obrócony kwadrat (romb)
        path.reset();
        path.moveTo(cx, cy - r);
        path.lineTo(cx + r, cy);
        path.lineTo(cx, cy + r);
        path.lineTo(cx - r, cy);
        path.close();
        p.setShader(new LinearGradient(cx - r, cy - r, cx + r, cy + r,
                new int[]{0xFFFFEBB5, 0xFFDDAE56, 0xFF9A6F29}, new float[]{0f, 0.55f, 1f}, Shader.TileMode.CLAMP));
        p.setStyle(Paint.Style.FILL);
        cv.drawPath(path, p);
        p.setShader(null);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(Math.max(1f, r * 0.06f));
        p.setColor(0xAAFFF3CF);
        cv.drawPath(path, p);
        // wewnętrzny ciemny romb
        path.reset();
        float ir = r * 0.72f;
        path.moveTo(cx, cy - ir);
        path.lineTo(cx + ir, cy);
        path.lineTo(cx, cy + ir);
        path.lineTo(cx - ir, cy);
        path.close();
        p.setColor(0xFF171D2C);
        p.setStyle(Paint.Style.FILL);
        cv.drawPath(path, p);
        // korona
        float s = r * 0.52f;
        p.setColor(0xFFFFE4A6);
        path.reset();
        path.moveTo(cx - s, cy + s * 0.42f);
        path.lineTo(cx - s * 1.02f, cy - s * 0.42f);
        path.lineTo(cx - s * 0.45f, cy + s * 0.02f);
        path.lineTo(cx, cy - s * 0.62f);
        path.lineTo(cx + s * 0.45f, cy + s * 0.02f);
        path.lineTo(cx + s * 1.02f, cy - s * 0.42f);
        path.lineTo(cx + s, cy + s * 0.42f);
        path.close();
        cv.drawPath(path, p);
        p.setColor(0xFF171D2C);
        cv.drawCircle(cx, cy - s * 0.66f, s * 0.13f, p);
        cv.drawCircle(cx - s * 1.02f, cy - s * 0.48f, s * 0.13f, p);
        cv.drawCircle(cx + s * 1.02f, cy - s * 0.48f, s * 0.13f, p);
    }
}
