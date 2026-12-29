package com.aetheria.kroniki;

import android.content.Context;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.util.TypedValue;
import android.widget.TextView;

/** Drobne helpery UI — zaokrąglone panele, złote przyciski, typografia. */
public final class Ui {
    private Ui() {}

    public static final Typeface SERIF_BOLD = Typeface.create(Typeface.SERIF, Typeface.BOLD);
    public static final Typeface SERIF = Typeface.create(Typeface.SERIF, Typeface.NORMAL);
    public static final Typeface SANS = Typeface.create(Typeface.SANS_SERIF, Typeface.NORMAL);
    public static final Typeface SANS_BOLD = Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD);
    public static final Typeface SANS_MED = Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD);

    public static float dp(Context c, float v) {
        return v * c.getResources().getDisplayMetrics().density;
    }

    public static int sp(Context c, float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, v, c.getResources().getDisplayMetrics()));
    }

    public static GradientDrawable rect(int fill, int stroke, float radiusDp, Context c) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        g.setCornerRadius(dp(c, radiusDp));
        if (stroke != 0) g.setStroke(Math.max(1, Math.round(dp(c, 1))), stroke);
        return g;
    }

    public static GradientDrawable grad(int top, int bottom, int stroke, float radiusDp, Context c) {
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{top, bottom});
        g.setCornerRadius(dp(c, radiusDp));
        if (stroke != 0) g.setStroke(Math.max(1, Math.round(dp(c, 1))), stroke);
        return g;
    }

    public static GradientDrawable goldButton(Context c, float radiusDp) {
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                new int[]{0xFFFFE7AD, 0xFFDDB15B});
        g.setCornerRadius(dp(c, radiusDp));
        g.setStroke(Math.max(1, Math.round(dp(c, 1))), 0xFFFFEDC0);
        return g;
    }

    public static GradientDrawable ghostButton(Context c, float radiusDp) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(0x14FFFFFF);
        g.setCornerRadius(dp(c, radiusDp));
        g.setStroke(Math.max(1, Math.round(dp(c, 1))), 0x33FFFFFF);
        return g;
    }

    public static GradientDrawable inputBg(Context c, float radiusDp) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(0xCC050912);
        g.setCornerRadius(dp(c, radiusDp));
        g.setStroke(Math.max(1, Math.round(dp(c, 1))), 0x66E6C375);
        return g;
    }

    public static TextView text(Context c, String s, float sizeSp, int color, Typeface tf) {
        TextView tv = new TextView(c);
        tv.setText(s);
        tv.setTextSize(sizeSp);
        tv.setTextColor(color);
        tv.setTypeface(tf);
        tv.setIncludeFontPadding(false);
        return tv;
    }
}
