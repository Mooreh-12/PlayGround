package com.aetheria.kroniki;

import android.app.Activity;
import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;

import org.json.JSONObject;

import java.util.Locale;

/**
 * Ekran startowy — wybór klasy bohatera, kontynuacja zapisu i wylogowanie.
 * W pełni natywny (widżety Androida, zero WebView).
 */
final class StartScreen {
    interface Callback {
        void onStart(GameData.ClassDef cls, boolean continueSave);
        void onLogout();
    }

    private final Activity act;
    private final AccountStore store;
    private final AccountStore.Account account;
    private final Callback cb;
    private final float d;
    private final float widthDp, heightDp;

    private String selectedId = "warrior";
    private boolean useSaved = false;
    private JSONObject saved;

    private final LinearLayout[] cards = new LinearLayout[GameData.CLASSES.length];
    private TextView quoteView;

    private TextView detailTagline, detailDesc, sumName, sumRole, sumNote;
    private TextView startBtn, deleteBtn, saveNote;
    private final ProgressBar[] statBars = new ProgressBar[4];
    private final TextView[] statVals = new TextView[4];
    private final TextView[] skillNames = new TextView[3];
    private final TextView[] skillSubs = new TextView[3];
    private ClassIconView sumIcon;
    private LinearLayout detailPanel;
    private int lastDetailColor = -1;

    StartScreen(Activity act, AccountStore store, AccountStore.Account account, Callback cb) {
        this.act = act;
        this.store = store;
        this.account = account;
        this.cb = cb;
        this.d = act.getResources().getDisplayMetrics().density;
        this.widthDp = act.getResources().getDisplayMetrics().widthPixels / d;
        this.heightDp = act.getResources().getDisplayMetrics().heightPixels / d;
    }

    private int dp(float v) { return Math.round(v * d); }

    private LinearLayout.LayoutParams lp(int w, int h, float weight) {
        return new LinearLayout.LayoutParams(w, h, weight);
    }

    private TextView text(String s, float sp, int color, boolean bold, boolean serif) {
        TextView tv = new TextView(act);
        tv.setText(s);
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, sp);
        tv.setTextColor(color);
        tv.setTypeface(serif ? (bold ? Ui.SERIF_BOLD : Ui.SERIF) : (bold ? Ui.SANS_BOLD : Ui.SANS));
        tv.setIncludeFontPadding(false);
        return tv;
    }

    private GradientDrawable panelBg() {
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xF21B2334, 0xF2090D16});
        g.setCornerRadius(dp(14));
        g.setStroke(dp(1.2f), 0x88E6C375);
        return g;
    }

    private GradientDrawable goldButtonBg() {
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xFFFFE7AD, 0xFFDDB15B});
        g.setCornerRadius(dp(10));
        g.setStroke(dp(1.2f), 0xFFFFEDC0);
        return g;
    }

    private GradientDrawable ghostButtonBg() {
        GradientDrawable g = new GradientDrawable();
        g.setColor(0x14FFFFFF);
        g.setCornerRadius(dp(9));
        g.setStroke(dp(1), 0x33FFFFFF);
        return g;
    }

    View build() {
        saved = store.loadSave(account);
        useSaved = saved != null;
        selectedId = saved != null ? GameData.classById(saved.optString("cls", "warrior")).id : "warrior";

        FrameLayout root = new FrameLayout(act);
        root.addView(new BackgroundView(act), new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        boolean compact = widthDp < 760 || heightDp < 400;
        LinearLayout row = new LinearLayout(act);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setPadding(dp(compact ? 12 : 20), dp(compact ? 6 : 12), dp(compact ? 12 : 20), dp(compact ? 6 : 10));
        row.setGravity(Gravity.CENTER_VERTICAL);
        root.addView(row, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        // ============ LEWA KOLUMNA — wybór klasy ============
        ScrollView leftScroll = new ScrollView(act);
        leftScroll.setFillViewport(true);
        leftScroll.setVerticalScrollBarEnabled(false);
        LinearLayout left = new LinearLayout(act);
        left.setOrientation(LinearLayout.VERTICAL);
        left.setPadding(0, 0, dp(6), 0);
        leftScroll.addView(left, new ScrollView.LayoutParams(ScrollView.LayoutParams.MATCH_PARENT, ScrollView.LayoutParams.WRAP_CONTENT));
        row.addView(leftScroll, lp(0, LinearLayout.LayoutParams.MATCH_PARENT, 1.38f));

        LinearLayout brand = new LinearLayout(act);
        brand.setOrientation(LinearLayout.HORIZONTAL);
        brand.setGravity(Gravity.CENTER_VERTICAL);
        int emb = compact ? 34 : 44;
        brand.addView(new EmblemView(act, emb), lp(dp(emb), dp(emb), 0));
        LinearLayout brandText = new LinearLayout(act);
        brandText.setOrientation(LinearLayout.VERTICAL);
        brandText.setPadding(dp(10), 0, 0, 0);
        TextView kicker = text("OTWARTY ŚWIAT · MMORPG FANTASY", 7.2f, GameData.C_GOLD, true, false);
        kicker.setLetterSpacing(0.16f);
        TextView title = text("KRONIKI AETHERII", compact ? 19f : 23f, GameData.C_GOLD_B, true, true);
        title.setLetterSpacing(0.05f);
        title.setShadowLayer(dp(5), 0, dp(2), 0xDD3A2609);
        LinearLayout.LayoutParams tlp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        tlp.topMargin = dp(2);
        brandText.addView(kicker);
        brandText.addView(title, tlp);
        brand.addView(brandText);
        left.addView(brand);

        // Panel wyboru
        LinearLayout creation = new LinearLayout(act);
        creation.setOrientation(LinearLayout.VERTICAL);
        creation.setBackground(panelBg());
        creation.setPadding(dp(12), dp(9), dp(12), dp(10));
        LinearLayout.LayoutParams crLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        crLp.topMargin = dp(8);
        left.addView(creation, crLp);

        LinearLayout nickRow = new LinearLayout(act);
        nickRow.setOrientation(LinearLayout.HORIZONTAL);
        nickRow.setGravity(Gravity.CENTER_VERTICAL);
        TextView heroLabel = text("BOHATER", 7f, GameData.C_GOLD, true, false);
        heroLabel.setLetterSpacing(0.12f);
        nickRow.addView(heroLabel);
        TextView nickVal = text(account.nick + (account.guest ? "  (gość)" : "") + (account.admin && !account.guest ? "  ★" : ""),
                compact ? 15f : 17f, 0xFFFFF3DC, true, true);
        LinearLayout.LayoutParams nvlp = lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        nvlp.leftMargin = dp(10);
        nickRow.addView(nickVal, nvlp);
        TextView fixed = text("nick przypisany do konta", 7f, GameData.C_FAINT, false, false);
        nickRow.addView(fixed);
        creation.addView(nickRow);

        TextView secLabel = text("WYBIERZ KLASĘ", 7f, GameData.C_GOLD, true, false);
        secLabel.setLetterSpacing(0.14f);
        LinearLayout.LayoutParams sl = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        sl.topMargin = dp(8);
        creation.addView(secLabel, sl);

        LinearLayout cardsRow = new LinearLayout(act);
        cardsRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams cardsLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        cardsLp.topMargin = dp(5);
        creation.addView(cardsRow, cardsLp);

        for (int i = 0; i < GameData.CLASSES.length; i++) {
            final GameData.ClassDef c = GameData.CLASSES[i];
            LinearLayout card = new LinearLayout(act);
            card.setOrientation(LinearLayout.VERTICAL);
            card.setPadding(dp(7), dp(6), dp(7), dp(6));
            card.setClickable(true);
            card.setFocusable(true);

            View bar = new View(act);
            GradientDrawable barBg = new GradientDrawable();
            barBg.setColor(c.color);
            barBg.setCornerRadius(dp(2));
            bar.setBackground(barBg);
            LinearLayout.LayoutParams barLp = lp(dp(22), dp(3), 0);
            card.addView(bar, barLp);

            TextView name = text(c.name, compact ? 10.5f : 12f, 0xFFFFF4E2, true, true);
            LinearLayout.LayoutParams nlp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
            nlp.topMargin = dp(5);
            card.addView(name, nlp);

            TextView role = text(c.title, 7f, GameData.C_MUTED, false, false);
            LinearLayout.LayoutParams rlp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
            rlp.topMargin = dp(2);
            card.addView(role, rlp);

            TextView meta = text(c.hp + " HP · " + c.atk + " ATK", 6.8f, Draw.blend(c.color, 0xFFFFFFFF, 0.25f), true, false);
            LinearLayout.LayoutParams mlp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
            mlp.topMargin = dp(5);
            card.addView(meta, mlp);

            LinearLayout.LayoutParams clp = lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
            if (i > 0) clp.leftMargin = dp(5);
            card.setOnClickListener(v -> selectClass(c.id, true));
            cards[i] = card;
            cardsRow.addView(card, clp);
        }

        // Szczegóły klasy
        detailPanel = new LinearLayout(act);
        detailPanel.setOrientation(LinearLayout.VERTICAL);
        detailPanel.setPadding(dp(10), dp(8), dp(10), dp(8));
        LinearLayout.LayoutParams dlp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        dlp.topMargin = dp(7);
        creation.addView(detailPanel, dlp);

        detailTagline = text("", compact ? 11.5f : 13f, GameData.C_GOLD_B, true, true);
        detailPanel.addView(detailTagline);
        detailDesc = text("", compact ? 8.4f : 9.2f, 0xFFCFC6B4, false, false);
        detailDesc.setLineSpacing(dp(1.5f), 1f);
        LinearLayout.LayoutParams ddlp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        ddlp.topMargin = dp(3);
        detailPanel.addView(detailDesc, ddlp);

        LinearLayout detailCols = new LinearLayout(act);
        detailCols.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams dclp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        dclp.topMargin = dp(6);
        detailPanel.addView(detailCols, dclp);

        LinearLayout stats = new LinearLayout(act);
        stats.setOrientation(LinearLayout.VERTICAL);
        detailCols.addView(stats, lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        String[] statLabels = {"Życie", "Mana", "Atak", "Zasięg"};
        int[] statMax = {260, 130, 26, 100};
        for (int i = 0; i < 4; i++) {
            LinearLayout rowS = new LinearLayout(act);
            rowS.setOrientation(LinearLayout.HORIZONTAL);
            rowS.setGravity(Gravity.CENTER_VERTICAL);
            TextView lab = text(statLabels[i], 7.4f, GameData.C_MUTED, false, false);
            rowS.addView(lab, lp(dp(42), LinearLayout.LayoutParams.WRAP_CONTENT, 0));
            ProgressBar pb = new ProgressBar(act, null, android.R.attr.progressBarStyleHorizontal);
            pb.setMax(100);
            pb.setMinimumHeight(dp(6));
            pb.setMinimumWidth(dp(60));
            LinearLayout.LayoutParams pblp = lp(0, dp(7), 1f);
            pblp.leftMargin = dp(4);
            pblp.rightMargin = dp(6);
            rowS.addView(pb, pblp);
            TextView val = text("0", 7.4f, 0xFFEFE7D6, true, false);
            val.setGravity(Gravity.RIGHT);
            rowS.addView(val, lp(dp(34), LinearLayout.LayoutParams.WRAP_CONTENT, 0));
            LinearLayout.LayoutParams rslp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
            if (i > 0) rslp.topMargin = dp(3);
            stats.addView(rowS, rslp);
            statBars[i] = pb;
            statVals[i] = val;
            // (wartości i max ustawiane w updateUI)
            statBars[i].setTag(statMax[i]);
        }

        LinearLayout skills = new LinearLayout(act);
        skills.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams skLp = lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1.05f);
        skLp.leftMargin = dp(10);
        detailCols.addView(skills, skLp);
        int[] costs = {0, 1, 2};
        for (int i = 0; i < 3; i++) {
            LinearLayout skRow = new LinearLayout(act);
            skRow.setOrientation(LinearLayout.HORIZONTAL);
            skRow.setGravity(Gravity.CENTER_VERTICAL);
            TextView num = text(String.valueOf(i + 1), 7.2f, 0xFF1A1206, true, true);
            num.setGravity(Gravity.CENTER);
            GradientDrawable badge = new GradientDrawable();
            badge.setColor(GameData.C_GOLD_B);
            badge.setCornerRadius(dp(4));
            num.setBackground(badge);
            skRow.addView(num, lp(dp(15), dp(15), 0));
            LinearLayout skText = new LinearLayout(act);
            skText.setOrientation(LinearLayout.VERTICAL);
            skillNames[i] = text("", 7.8f, 0xFFFFF3DF, true, false);
            skillSubs[i] = text(costs[i] == 0 ? "podstawowy atak" : "umiejętność klasowa", 6.4f, GameData.C_MUTED, false, false);
            skText.addView(skillNames[i]);
            skText.addView(skillSubs[i]);
            LinearLayout.LayoutParams sktlp = lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
            sktlp.leftMargin = dp(6);
            skRow.addView(skText, sktlp);
            LinearLayout.LayoutParams srlp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
            if (i > 0) srlp.topMargin = dp(4);
            skills.addView(skRow, srlp);
        }

        // ============ PRAWA KOLUMNA — konto i start ============
        ScrollView rightScroll = new ScrollView(act);
        rightScroll.setFillViewport(true);
        rightScroll.setVerticalScrollBarEnabled(false);
        LinearLayout right = new LinearLayout(act);
        right.setOrientation(LinearLayout.VERTICAL);
        right.setPadding(dp(6), 0, 0, 0);
        right.setGravity(Gravity.CENTER_VERTICAL);
        rightScroll.addView(right, new ScrollView.LayoutParams(ScrollView.LayoutParams.MATCH_PARENT, ScrollView.LayoutParams.WRAP_CONTENT));
        LinearLayout.LayoutParams rslp = lp(0, LinearLayout.LayoutParams.MATCH_PARENT, 0.86f);
        rslp.leftMargin = dp(10);
        row.addView(rightScroll, rslp);

        LinearLayout sumPanel = new LinearLayout(act);
        sumPanel.setOrientation(LinearLayout.VERTICAL);
        sumPanel.setBackground(panelBg());
        sumPanel.setPadding(dp(12), dp(10), dp(12), dp(10));
        right.addView(sumPanel, lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0));

        // konto
        LinearLayout accRow = new LinearLayout(act);
        accRow.setOrientation(LinearLayout.HORIZONTAL);
        accRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout accText = new LinearLayout(act);
        accText.setOrientation(LinearLayout.VERTICAL);
        accText.addView(text("ZALOGOWANE KONTO", 6.6f, GameData.C_GOLD, true, false));
        TextView accNick = text(account.nick + (account.guest ? " (gość)" : ""), 11f, 0xFFFFF3DC, true, true);
        accText.addView(accNick);
        accRow.addView(accText, lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        TextView logout = text("Wyloguj", 7.8f, 0xFFE9DFCE, true, false);
        logout.setGravity(Gravity.CENTER);
        logout.setBackground(ghostButtonBg());
        logout.setPadding(dp(10), dp(6), dp(10), dp(6));
        logout.setClickable(true);
        logout.setOnClickListener(v -> cb.onLogout());
        accRow.addView(logout);
        sumPanel.addView(accRow);

        View divider = new View(act);
        GradientDrawable divBg = new GradientDrawable();
        divBg.setColor(0x33E6C375);
        divider.setBackground(divBg);
        LinearLayout.LayoutParams dvLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(1), 0);
        dvLp.topMargin = dp(8);
        dvLp.bottomMargin = dp(8);
        sumPanel.addView(divider, dvLp);

        // podsumowanie bohatera
        LinearLayout heroRow = new LinearLayout(act);
        heroRow.setOrientation(LinearLayout.HORIZONTAL);
        heroRow.setGravity(Gravity.CENTER_VERTICAL);
        int iconSize = compact ? 46 : 56;
        sumIcon = new ClassIconView(act, iconSize);
        heroRow.addView(sumIcon, lp(dp(iconSize), dp(iconSize), 0));
        LinearLayout heroText = new LinearLayout(act);
        heroText.setOrientation(LinearLayout.VERTICAL);
        heroText.setPadding(dp(10), 0, 0, 0);
        sumName = text(account.nick, compact ? 14.5f : 17f, 0xFFFFF4E2, true, true);
        sumRole = text("", 8.4f, GameData.C_MUTED, false, false);
        heroText.addView(sumName);
        heroText.addView(sumRole);
        heroRow.addView(heroText, lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        sumPanel.addView(heroRow);

        TextView quote = text("", compact ? 8.2f : 9f, 0xFFD8CDB8, false, false);
        quote.setLineSpacing(dp(1.5f), 1f);
        quote.setPadding(dp(8), dp(5), dp(8), dp(5));
        LinearLayout.LayoutParams qlp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        qlp.topMargin = dp(7);
        quoteView = quote;
        sumPanel.addView(quote, qlp);

        saveNote = text("", 8f, 0xFFC9E9C1, false, false);
        saveNote.setLineSpacing(dp(1.5f), 1f);
        GradientDrawable saveBg = new GradientDrawable();
        saveBg.setColor(0x177ED36C);
        saveBg.setCornerRadius(dp(8));
        saveBg.setStroke(dp(1), 0x407ED36C);
        saveNote.setBackground(saveBg);
        saveNote.setPadding(dp(8), dp(6), dp(8), dp(6));
        LinearLayout.LayoutParams snlp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        snlp.topMargin = dp(8);
        sumPanel.addView(saveNote, snlp);

        startBtn = text("Rozpocznij przygodę", 13f, 0xFF241708, true, false);
        startBtn.setGravity(Gravity.CENTER);
        startBtn.setBackground(goldButtonBg());
        startBtn.setClickable(true);
        startBtn.setFocusable(true);
        LinearLayout.LayoutParams sblp = lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(compact ? 38 : 44), 0);
        sblp.topMargin = dp(10);
        startBtn.setOnClickListener(v -> cbtStart());
        sumPanel.addView(startBtn, sblp);

        deleteBtn = text("Usuń zapis i zacznij od nowa", 8.2f, 0xFFE9DFCE, true, false);
        deleteBtn.setGravity(Gravity.CENTER);
        deleteBtn.setBackground(ghostButtonBg());
        deleteBtn.setClickable(true);
        LinearLayout.LayoutParams dblp = lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(30), 0);
        dblp.topMargin = dp(6);
        deleteBtn.setOnClickListener(v -> {
            store.deleteSave(account);
            saved = null;
            useSaved = false;
            updateUI();
            startBtn.setText("Rozpocznij nową przygodę");
        });
        sumPanel.addView(deleteBtn, dblp);

        sumNote = text("Konto i postęp zapisują się automatycznie na tym urządzeniu. Gra działa w pełni offline.", 7f, GameData.C_FAINT, false, false);
        sumNote.setGravity(Gravity.CENTER_HORIZONTAL);
        sumNote.setLineSpacing(dp(1.5f), 1f);
        LinearLayout.LayoutParams sumNoteLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        sumNoteLp.topMargin = dp(7);
        sumPanel.addView(sumNote, sumNoteLp);

        updateUI();
        return root;
    }

    private void cbtStart() {
        GameData.ClassDef cls = GameData.classById(selectedId);
        cb.onStart(cls, useSaved && saved != null);
    }

    private void selectClass(String id, boolean byUser) {
        selectedId = id;
        if (byUser) {
            useSaved = saved != null && id.equals(saved.optString("cls", "warrior"));
        }
        updateUI();
    }

    private void updateUI() {
        GameData.ClassDef cls = GameData.classById(selectedId);
        boolean hasSave = saved != null;

        // karty klas
        for (int i = 0; i < cards.length; i++) {
            GameData.ClassDef c = GameData.CLASSES[i];
            boolean active = c.id.equals(selectedId);
            GradientDrawable bg = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, active
                    ? new int[]{Draw.blend(c.color, 0xFF1A2030, 0.78f), 0xF20E121C}
                    : new int[]{0xCC2C3244, 0xDD0E111A});
            bg.setCornerRadius(dp(9));
            bg.setStroke(dp(active ? 1.8f : 1f), active ? c.color : 0x24FFFFFF);
            cards[i].setBackground(bg);
        }

        // szczegóły
        GradientDrawable detailBg = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                new int[]{0xCC0A0F19, 0xCC060910});
        detailBg.setCornerRadius(dp(10));
        detailBg.setStroke(dp(1), Draw.alpha(cls.color, 90));
        detailPanel.setBackground(detailBg);
        if (quoteView != null) {
            GradientDrawable qbg = new GradientDrawable();
            qbg.setColor(0x14FFFFFF);
            qbg.setCornerRadius(dp(8));
            qbg.setStroke(dp(1), 0x22FFFFFF);
            quoteView.setBackground(qbg);
            quoteView.setTextColor(Draw.blend(cls.color, 0xFFFFFFFF, 0.55f));
        }
        detailTagline.setText("„" + cls.title + "”");
        detailTagline.setTextColor(cls.color);
        detailDesc.setText(cls.desc);
        int[] vals = {cls.hp, cls.mp, cls.atk, Math.round(cls.range * 10)};
        for (int i = 0; i < 4; i++) {
            ProgressBar pb = statBars[i];
            int max = (Integer) pb.getTag();
            pb.setProgress(Math.min(100, Math.round(vals[i] / (float) max * 100f)));
            pb.setProgressTintList(ColorStateList.valueOf(cls.color));
            pb.setProgressBackgroundTintList(ColorStateList.valueOf(0x22FFFFFF));
            statVals[i].setText(i == 3 ? String.format(Locale.ROOT, "%.1f", cls.range) : String.valueOf(vals[i]));
        }
        skillNames[0].setText(cls.skill1);
        skillNames[1].setText(cls.skill2);
        skillNames[2].setText(cls.skill3);

        // podsumowanie
        sumIcon.setColor(cls.color, cls.kind);
        sumName.setText(account.nick + (account.guest ? " (gość)" : ""));
        sumRole.setText(cls.name + " · " + cls.title);
        if (quoteView != null) quoteView.setText("„" + cls.desc + "”");

        if (useSaved && hasSave) {
            int lvl = saved.optInt("level", 1);
            int gold = saved.optInt("gold", 0);
            String savedCls = GameData.classById(saved.optString("cls", "warrior")).name;
            saveNote.setText("Kontynuujesz zapis: " + savedCls + " · poziom " + lvl + " · " + gold + " zł");
            startBtn.setText("Kontynuuj przygodę");
        } else if (hasSave) {
            int lvl = saved.optInt("level", 1);
            saveNote.setText("Masz zapis (poziom " + lvl + "). Wybrano nową klasę — start rozpocznie nową przygodę i nadpisze zapis.");
            startBtn.setText("Rozpocznij nową przygodę");
        } else {
            saveNote.setText("Nowy bohater — przygoda zacznie się na Wilczej Polanie.");
            startBtn.setText("Rozpocznij przygodę");
        }
        deleteBtn.setVisibility(hasSave ? View.VISIBLE : View.GONE);
    }

    /** Mała ikona klasy rysowana wektorowo w kole. */
    static final class ClassIconView extends View {
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF oval = new RectF();
        private int color = GameData.C_GOLD;
        private int kind = 0;

        ClassIconView(Context c, int sizeDp) {
            super(c);
            float d = c.getResources().getDisplayMetrics().density;
            int px = Math.round(sizeDp * d);
            setLayoutParams(new LinearLayout.LayoutParams(px, px));
        }

        void setColor(int color, int kind) {
            this.color = color;
            this.kind = kind;
            invalidate();
        }

        @Override
        protected void onDraw(Canvas cv) {
            float w = getWidth(), h = getHeight();
            if (w <= 0) return;
            float cx = w * 0.5f, cy = h * 0.5f, r = Math.min(w, h) * 0.46f;
            float d = getResources().getDisplayMetrics().density;
            p.setShader(null);
            p.setStyle(Paint.Style.FILL);
            p.setColor(Draw.alpha(color, 42));
            cv.drawCircle(cx, cy, r, p);
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(Math.max(1f, 1.6f * d));
            p.setColor(color);
            cv.drawCircle(cx, cy, r, p);
            float s = r * 0.62f;
            p.setStrokeCap(Paint.Cap.ROUND);
            p.setStrokeWidth(s * 0.2f);
            p.setColor(Draw.blend(color, 0xFFFFFFFF, 0.25f));
            if (kind == 0) { // miecz
                cv.drawLine(cx - s * 0.65f, cy + s * 0.65f, cx + s * 0.65f, cy - s * 0.65f, p);
                cv.drawLine(cx - s * 0.55f, cy - s * 0.15f, cx, cy + s * 0.4f, p);
            } else if (kind == 1) { // łuk
                p.setStrokeWidth(s * 0.17f);
                oval.set(cx - s * 0.75f, cy - s * 0.85f, cx + s * 0.55f, cy + s * 0.85f);
                cv.drawArc(oval, -70, 140, false, p);
                p.setStrokeWidth(s * 0.1f);
                cv.drawLine(cx - s * 0.25f, cy - s * 0.8f, cx - s * 0.25f, cy + s * 0.8f, p);
                cv.drawLine(cx - s * 0.6f, cy, cx + s * 0.55f, cy, p);
            } else if (kind == 2) { // kryształ
                p.setStrokeWidth(s * 0.18f);
                cv.drawLine(cx, cy - s * 0.85f, cx, cy + s * 0.85f, p);
                cv.drawLine(cx - s * 0.75f, cy, cx + s * 0.75f, cy, p);
                cv.drawLine(cx - s * 0.45f, cy - s * 0.45f, cx + s * 0.45f, cy + s * 0.45f, p);
                cv.drawLine(cx + s * 0.45f, cy - s * 0.45f, cx - s * 0.45f, cy + s * 0.45f, p);
            } else { // słońce
                p.setStrokeWidth(s * 0.18f);
                cv.drawLine(cx, cy - s * 0.85f, cx, cy + s * 0.85f, p);
                cv.drawLine(cx - s * 0.65f, cy - s * 0.25f, cx + s * 0.65f, cy - s * 0.25f, p);
                oval.set(cx - s * 0.55f, cy - s * 0.25f - s * 0.55f, cx + s * 0.55f, cy - s * 0.25f + s * 0.55f);
                cv.drawOval(oval, p);
            }
            p.setStyle(Paint.Style.FILL);
        }
    }
}
