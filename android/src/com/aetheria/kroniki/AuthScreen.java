package com.aetheria.kroniki;

import android.app.Activity;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.text.InputType;
import android.text.method.PasswordTransformationMethod;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.util.List;

/** Ekran logowania i rejestracji — natywne widżety Androida na malowanym tle fantasy. */
final class AuthScreen {
    interface Callback { void onAccount(AccountStore.Account account); }

    private final Activity act;
    private final AccountStore store;
    private final Callback cb;
    private final float d;
    private final float widthDp, heightDp;

    private TextView tabLogin, tabRegister, authTitle, authSubtitle, submitLabel, msg, eyeBtn, guestBtn;
    private EditText nick, pass, confirm;
    private LinearLayout confirmBox, accountsRow, chipsContainer;
    private boolean registerMode = true;
    private boolean passVisible = false;

    AuthScreen(Activity act, AccountStore store, Callback cb) {
        this.act = act;
        this.store = store;
        this.cb = cb;
        this.d = act.getResources().getDisplayMetrics().density;
        this.widthDp = act.getResources().getDisplayMetrics().widthPixels / d;
        this.heightDp = act.getResources().getDisplayMetrics().heightPixels / d;
    }

    private int dp(float v) { return Math.round(v * d); }
    private int px(float v) { return Math.round(v); }

    private LinearLayout.LayoutParams lp(int w, int h, float weight) {
        return new LinearLayout.LayoutParams(w, h, weight);
    }

    private GradientDrawable panelBg() {
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xF21B2334, 0xF2090D16});
        g.setCornerRadius(dp(14));
        g.setStroke(dp(1.2f), 0x88E6C375);
        return g;
    }

    private void setLabel(TextView tv, float sizeSp, int color, boolean bold, float spacing) {
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, sizeSp);
        tv.setTextColor(color);
        tv.setTypeface(bold ? Ui.SANS_BOLD : Ui.SANS);
        tv.setLetterSpacing(spacing);
        tv.setIncludeFontPadding(false);
    }

    private TextView label(String text) {
        TextView tv = new TextView(act);
        setLabel(tv, 7f, GameData.C_GOLD, true, 0.12f);
        tv.setText(text);
        return tv;
    }

    private TextView goldButton(String text) {
        TextView tv = new TextView(act);
        tv.setText(text);
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13f);
        tv.setTypeface(Ui.SANS_BOLD);
        tv.setTextColor(0xFF241708);
        tv.setGravity(Gravity.CENTER);
        tv.setBackground(Ui.goldButton(act, 10));
        tv.setClickable(true);
        tv.setFocusable(true);
        return tv;
    }

    private TextView ghostButton(String text) {
        TextView tv = new TextView(act);
        tv.setText(text);
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 8.8f);
        tv.setTypeface(Ui.SANS_BOLD);
        tv.setTextColor(0xFFE9DFCE);
        tv.setGravity(Gravity.CENTER);
        tv.setBackground(Ui.ghostButton(act, 9));
        tv.setClickable(true);
        tv.setFocusable(true);
        return tv;
    }

    private EditText field(String hint, int inputType, float sizeSp) {
        EditText e = new EditText(act);
        e.setHint(hint);
        e.setInputType(inputType);
        e.setSingleLine(true);
        e.setTextSize(TypedValue.COMPLEX_UNIT_SP, sizeSp);
        e.setTextColor(0xFFFFF7E8);
        e.setHintTextColor(0xFF756E60);
        e.setTypeface(Ui.SANS_MED);
        e.setBackground(Ui.inputBg(act, 9));
        e.setPadding(dp(10), 0, dp(10), 0);
        e.setSelectAllOnFocus(false);
        e.setImeOptions(EditorInfo.IME_ACTION_DONE);
        return e;
    }

    View build() {
        FrameLayout root = new FrameLayout(act);
        root.addView(new BackgroundView(act), new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        LinearLayout row = new LinearLayout(act);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setPadding(dp(18), dp(6), dp(18), dp(6));
        FrameLayout.LayoutParams rowLp = new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT);
        root.addView(row, rowLp);

        // ---------------- lewa strona: marka, opis, serwer ----------------
        LinearLayout left = new LinearLayout(act);
        left.setOrientation(LinearLayout.VERTICAL);
        row.addView(left, lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1.05f));

        LinearLayout brand = new LinearLayout(act);
        brand.setOrientation(LinearLayout.HORIZONTAL);
        brand.setGravity(Gravity.CENTER_VERTICAL);
        int embSize = widthDp < 700 ? 38 : 46;
        brand.addView(new EmblemView(act, embSize), lp(dp(embSize), dp(embSize), 0));
        LinearLayout titles = new LinearLayout(act);
        titles.setOrientation(LinearLayout.VERTICAL);
        titles.setPadding(dp(10), 0, 0, 0);
        TextView kicker = label("OTWARTY ŚWIAT · MMORPG FANTASY");
        kicker.setTextSize(TypedValue.COMPLEX_UNIT_SP, 7.4f);
        titles.addView(kicker);
        TextView h1 = new TextView(act);
        h1.setText("KRONIKI AETHERII");
        h1.setTypeface(Ui.SERIF_BOLD);
        h1.setTextSize(TypedValue.COMPLEX_UNIT_SP, widthDp < 700 ? 19.5f : 23.5f);
        h1.setLetterSpacing(0.05f);
        h1.setTextColor(GameData.C_GOLD_B);
        h1.setShadowLayer(dp(5), 0, dp(2), 0xDD3A2609);
        h1.setIncludeFontPadding(false);
        h1.setSingleLine(true);
        LinearLayout.LayoutParams h1lp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        h1lp.topMargin = dp(2);
        titles.addView(h1, h1lp);
        brand.addView(titles);
        left.addView(brand);

        TextView tagline = new TextView(act);
        tagline.setText("Stań w obronie Wilczej Polany, pokonaj kamienie Metin, przemierz Bagno Milczenia i zmierz się z cieniem Vorthraxa.");
        tagline.setTextSize(TypedValue.COMPLEX_UNIT_SP, 10.2f);
        tagline.setTextColor(0xFFD9CDB8);
        tagline.setTypeface(Ui.SANS);
        tagline.setLineSpacing(dp(2), 1f);
        LinearLayout.LayoutParams tagLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        tagLp.topMargin = dp(7);
        left.addView(tagline, tagLp);

        LinearLayout server = new LinearLayout(act);
        server.setOrientation(LinearLayout.HORIZONTAL);
        server.setGravity(Gravity.CENTER_VERTICAL);
        GradientDrawable sb = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xE81C2436, 0xE80C111C});
        sb.setCornerRadius(dp(10));
        sb.setStroke(dp(1), 0x44E6C375);
        server.setBackground(sb);
        server.setPadding(dp(10), dp(6), dp(10), dp(6));
        View dot = new View(act);
        GradientDrawable dotBg = new GradientDrawable();
        dotBg.setShape(GradientDrawable.OVAL);
        dotBg.setColor(GameData.C_GREEN);
        dot.setBackground(dotBg);
        LinearLayout.LayoutParams dotLp = lp(dp(8), dp(8), 0);
        dotLp.rightMargin = dp(8);
        server.addView(dot, dotLp);
        LinearLayout serverText = new LinearLayout(act);
        serverText.setOrientation(LinearLayout.VERTICAL);
        TextView s1 = new TextView(act);
        s1.setText("Serwer Aetheria");
        s1.setTypeface(Ui.SERIF_BOLD);
        s1.setTextSize(TypedValue.COMPLEX_UNIT_SP, 9.6f);
        s1.setTextColor(0xFFFFF3DC);
        s1.setIncludeFontPadding(false);
        TextView s2 = new TextView(act);
        s2.setText("świat aktywny · pełna gra offline");
        s2.setTypeface(Ui.SANS);
        s2.setTextSize(TypedValue.COMPLEX_UNIT_SP, 7.4f);
        s2.setTextColor(GameData.C_MUTED);
        s2.setIncludeFontPadding(false);
        serverText.addView(s1);
        serverText.addView(s2);
        server.addView(serverText, lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        TextView offlineTag = new TextView(act);
        offlineTag.setText("100% offline");
        offlineTag.setTypeface(Ui.SANS_BOLD);
        offlineTag.setTextSize(TypedValue.COMPLEX_UNIT_SP, 7.4f);
        offlineTag.setTextColor(0xFFA8F095);
        server.addView(offlineTag);
        LinearLayout.LayoutParams srvLp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        srvLp.topMargin = dp(7);
        left.addView(server, srvLp);

        TextView features = new TextView(act);
        features.setText("4 klasy bohaterów  ·  8 krain świata  ·  " + GameData.QUESTS.length + " zadań fabularnych\nrybołówstwo  ·  kamienie Metin  ·  minimapa  ·  panel administratora");
        features.setTextSize(TypedValue.COMPLEX_UNIT_SP, 8.1f);
        features.setTextColor(0xFFD3C9B7);
        features.setTypeface(Ui.SANS_MED);
        features.setLineSpacing(dp(2), 1f);
        LinearLayout.LayoutParams featLp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        featLp.topMargin = dp(7);
        left.addView(features, featLp);

        TextView version = new TextView(act);
        version.setText("Kroniki Aetherii v2.0.0 · natywna aplikacja Android · bez przeglądarki");
        version.setTextSize(TypedValue.COMPLEX_UNIT_SP, 7f);
        version.setTextColor(GameData.C_FAINT);
        version.setTypeface(Ui.SANS);
        LinearLayout.LayoutParams verLp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        verLp.topMargin = dp(6);
        left.addView(version, verLp);

        // ---------------- prawa strona: panel konta ----------------
        LinearLayout.LayoutParams scrollLp = lp(0, LinearLayout.LayoutParams.MATCH_PARENT, 0.95f);
        scrollLp.leftMargin = dp(14);
        ScrollView scroll = new ScrollView(act);
        scroll.setFillViewport(true);
        scroll.setVerticalScrollBarEnabled(false);
        LinearLayout rightWrap = new LinearLayout(act);
        rightWrap.setOrientation(LinearLayout.VERTICAL);
        rightWrap.setGravity(Gravity.CENTER_VERTICAL);
        rightWrap.setPadding(0, dp(2), 0, dp(2));
        scroll.addView(rightWrap, new ScrollView.LayoutParams(ScrollView.LayoutParams.MATCH_PARENT, ScrollView.LayoutParams.WRAP_CONTENT));
        row.addView(scroll, scrollLp);

        LinearLayout panel = new LinearLayout(act);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setPadding(dp(13), dp(10), dp(13), dp(10));
        panel.setBackground(panelBg());
        rightWrap.addView(panel, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT));

        LinearLayout head = new LinearLayout(act);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        int sealSize = heightDp < 400 ? 28 : 32;
        head.addView(new EmblemView(act, sealSize), lp(dp(sealSize), dp(sealSize), 0));
        LinearLayout headText = new LinearLayout(act);
        headText.setOrientation(LinearLayout.VERTICAL);
        headText.setPadding(dp(8), 0, 0, 0);
        authTitle = new TextView(act);
        authTitle.setText("Utwórz konto gracza");
        authTitle.setTypeface(Ui.SERIF_BOLD);
        authTitle.setTextSize(TypedValue.COMPLEX_UNIT_SP, heightDp < 400 ? 14.5f : 16f);
        authTitle.setTextColor(0xFFFFF2DC);
        authTitle.setIncludeFontPadding(false);
        authSubtitle = new TextView(act);
        authSubtitle.setText("Zarejestruj się i stwórz swojego bohatera");
        authSubtitle.setTypeface(Ui.SANS);
        authSubtitle.setTextSize(TypedValue.COMPLEX_UNIT_SP, 8.4f);
        authSubtitle.setTextColor(GameData.C_MUTED);
        authSubtitle.setIncludeFontPadding(false);
        LinearLayout.LayoutParams subLp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        subLp.topMargin = dp(2);
        headText.addView(authTitle);
        headText.addView(authSubtitle, subLp);
        head.addView(headText);
        panel.addView(head);

        LinearLayout tabs = new LinearLayout(act);
        tabs.setOrientation(LinearLayout.HORIZONTAL);
        GradientDrawable tabsBg = new GradientDrawable();
        tabsBg.setColor(0x99030509);
        tabsBg.setCornerRadius(dp(9));
        tabsBg.setStroke(dp(1), 0x22FFFFFF);
        tabs.setBackground(tabsBg);
        tabs.setPadding(dp(3), dp(3), dp(3), dp(3));
        LinearLayout.LayoutParams tabsLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        tabsLp.topMargin = dp(7);
        tabLogin = tabButton("Logowanie");
        tabRegister = tabButton("Rejestracja");
        LinearLayout.LayoutParams half = new LinearLayout.LayoutParams(0, dp(26), 1f);
        tabs.addView(tabLogin, half);
        tabs.addView(tabRegister, new LinearLayout.LayoutParams(0, dp(26), 1f));
        panel.addView(tabs, tabsLp);

        LinearLayout.LayoutParams fl = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        fl.topMargin = dp(6);
        panel.addView(label("NAZWA KONTA / BOHATERA"), fl);
        nick = field("np. Kuba", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS, 14f);
        nick.setFilters(new android.text.InputFilter[]{new android.text.InputFilter.LengthFilter(16)});
        LinearLayout.LayoutParams il = lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(34), 0);
        il.topMargin = dp(3);
        panel.addView(nick, il);

        LinearLayout.LayoutParams pl2 = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        pl2.topMargin = dp(5);
        panel.addView(label("HASŁO"), pl2);
        FrameLayout passWrap = new FrameLayout(act);
        pass = field("Minimum 4 znaki", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD, 14f);
        pass.setPadding(dp(10), 0, dp(46), 0);
        passWrap.addView(pass, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, dp(34)));
        eyeBtn = new TextView(act);
        eyeBtn.setText("POKAŻ");
        setLabel(eyeBtn, 6.8f, GameData.C_GOLD, true, 0.08f);
        eyeBtn.setGravity(Gravity.CENTER);
        eyeBtn.setPadding(dp(6), 0, dp(6), 0);
        eyeBtn.setClickable(true);
        FrameLayout.LayoutParams eyeLp = new FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.MATCH_PARENT, Gravity.RIGHT | Gravity.CENTER_VERTICAL);
        eyeLp.rightMargin = dp(2);
        passWrap.addView(eyeBtn, eyeLp);
        LinearLayout.LayoutParams passLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(34), 0);
        passLp.topMargin = dp(3);
        panel.addView(passWrap, passLp);

        confirmBox = new LinearLayout(act);
        confirmBox.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams cLabelLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        cLabelLp.topMargin = dp(5);
        confirmBox.addView(label("POWTÓRZ HASŁO"), cLabelLp);
        confirm = field("Powtórz hasło", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD, 14f);
        LinearLayout.LayoutParams cLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(34), 0);
        cLp.topMargin = dp(3);
        confirmBox.addView(confirm, cLp);
        panel.addView(confirmBox);

        msg = new TextView(act);
        msg.setVisibility(View.GONE);
        msg.setTextSize(TypedValue.COMPLEX_UNIT_SP, 8.6f);
        msg.setTypeface(Ui.SANS_MED);
        msg.setPadding(dp(7), dp(5), dp(7), dp(5));
        msg.setLineSpacing(dp(1), 1f);
        panel.addView(msg);

        submitLabel = goldButton("Utwórz konto i kontynuuj");
        submitLabel.setLayoutParams(lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(38), 0));
        panel.addView(submitLabel);
        LinearLayout.LayoutParams subL = (LinearLayout.LayoutParams) submitLabel.getLayoutParams();
        subL.topMargin = dp(7);

        accountsRow = new LinearLayout(act);
        accountsRow.setOrientation(LinearLayout.HORIZONTAL);
        accountsRow.setGravity(Gravity.CENTER_VERTICAL);
        TextView accLabel = new TextView(act);
        setLabel(accLabel, 6.9f, GameData.C_FAINT, false, 0.04f);
        accLabel.setText("Ostatnie konta:");
        accountsRow.addView(accLabel);
        chipsContainer = new LinearLayout(act);
        chipsContainer.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams chipsLp = lp(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        chipsLp.leftMargin = dp(5);
        accountsRow.addView(chipsContainer, chipsLp);
        LinearLayout.LayoutParams accLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        accLp.topMargin = dp(6);
        panel.addView(accountsRow, accLp);

        TextView divider = new TextView(act);
        divider.setText("—  lub  —");
        divider.setGravity(Gravity.CENTER);
        setLabel(divider, 6.8f, GameData.C_FAINT, false, 0.1f);
        LinearLayout.LayoutParams divLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        divLp.topMargin = dp(4);
        panel.addView(divider, divLp);

        guestBtn = ghostButton("Wejdź jako gość  ·  osobny zapis lokalny");
        guestBtn.setLayoutParams(lp(LinearLayout.LayoutParams.MATCH_PARENT, dp(30), 0));
        LinearLayout.LayoutParams gLp = (LinearLayout.LayoutParams) guestBtn.getLayoutParams();
        gLp.topMargin = dp(3);
        panel.addView(guestBtn);

        TextView note = new TextView(act);
        note.setText("Konta i postępy zapisują się wyłącznie na tym urządzeniu.\nKonto o nazwie Kuba odblokowuje panel administratora.");
        note.setGravity(Gravity.CENTER);
        setLabel(note, 7.0f, GameData.C_FAINT, false, 0.01f);
        note.setLineSpacing(dp(1), 1f);
        LinearLayout.LayoutParams noteLp = lp(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
        noteLp.topMargin = dp(4);
        if (heightDp >= 385) panel.addView(note, noteLp);

        // zdarzenia
        tabLogin.setOnClickListener(v -> { if (registerMode) setAuthMode(false, store.lastNick(), false); });
        tabRegister.setOnClickListener(v -> { if (!registerMode) setAuthMode(true, null, false); });
        eyeBtn.setOnClickListener(v -> {
            passVisible = !passVisible;
            pass.setTransformationMethod(passVisible ? null : PasswordTransformationMethod.getInstance());
            eyeBtn.setText(passVisible ? "UKRYJ" : "POKAŻ");
            pass.setSelection(pass.getText().length());
        });
        submitLabel.setOnClickListener(v -> submit());
        pass.setOnEditorActionListener((v, actionId, event) -> {
            if (actionId == EditorInfo.IME_ACTION_DONE) { submit(); return true; }
            return false;
        });
        confirm.setOnEditorActionListener((v, actionId, event) -> {
            if (actionId == EditorInfo.IME_ACTION_DONE) { submit(); return true; }
            return false;
        });
        guestBtn.setOnClickListener(v -> {
            hideKeyboard();
            cb.onAccount(store.guest());
        });
        nick.setOnClickListener(v -> clearMsg());
        pass.setOnClickListener(v -> clearMsg());
        confirm.setOnClickListener(v -> clearMsg());

        root.setTag(new Object());
        return root;
    }

    private TextView tabButton(String text) {
        TextView tv = new TextView(act);
        tv.setText(text);
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 9.6f);
        tv.setTypeface(Ui.SANS_BOLD);
        tv.setGravity(Gravity.CENTER);
        tv.setLetterSpacing(0.08f);
        tv.setClickable(true);
        return tv;
    }

    private void styleTabs() {
        int activeBg = 0;
        GradientDrawable gold = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xFFFFE4A6, 0xFFDCB15B});
        gold.setCornerRadius(dp(7));
        GradientDrawable clear = new GradientDrawable();
        clear.setColor(0x00000000);
        if (registerMode) {
            tabRegister.setBackground(gold);
            tabRegister.setTextColor(0xFF24190A);
            tabLogin.setBackground(clear);
            tabLogin.setTextColor(GameData.C_MUTED);
        } else {
            tabLogin.setBackground(gold);
            tabLogin.setTextColor(0xFF24190A);
            tabRegister.setBackground(clear);
            tabRegister.setTextColor(GameData.C_MUTED);
        }
    }

    /** Wołane przy każdym pokazaniu ekranu (świeże listy kont i tryb). */
    void refresh() {
        passVisible = false;
        if (pass != null) {
            pass.setTransformationMethod(PasswordTransformationMethod.getInstance());
            pass.setText("");
            confirm.setText("");
            eyeBtn.setText("POKAŻ");
        }
        clearMsg();
        List<AccountStore.Account> accounts = store.recentAccounts();
        chipsContainer.removeAllViews();
        accountsRow.setVisibility(accounts.isEmpty() ? View.GONE : View.VISIBLE);
        int max = Math.min(3, accounts.size());
        for (int i = 0; i < max; i++) {
            final AccountStore.Account a = accounts.get(i);
            TextView chip = new TextView(act);
            chip.setText(a.nick + (a.admin ? " ★" : ""));
            setLabel(chip, 7.4f, 0xFFE9DFCC, true, 0.02f);
            GradientDrawable cbg = new GradientDrawable();
            cbg.setColor(0x22E6C375);
            cbg.setCornerRadius(dp(20));
            cbg.setStroke(dp(1), 0x55E6C375);
            chip.setBackground(cbg);
            chip.setPadding(dp(7), dp(3), dp(7), dp(3));
            LinearLayout.LayoutParams clp = lp(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT, 0);
            clp.rightMargin = dp(4);
            chip.setClickable(true);
            chip.setOnClickListener(v -> {
                nick.setText(a.nick);
                pass.setText("");
                confirm.setText("");
                setAuthMode(false, null, false);
                pass.requestFocus();
            });
            chipsContainer.addView(chip, clp);
        }
        String last = store.lastNick();
        if (accounts.isEmpty()) {
            nick.setText("");
            setAuthMode(true, null, false);
        } else {
            setAuthMode(false, last, false);
        }
    }

    private void setAuthMode(boolean register, String prefill, boolean keepFields) {
        registerMode = register;
        styleTabs();
        confirmBox.setVisibility(register ? View.VISIBLE : View.GONE);
        authTitle.setText(register ? "Utwórz konto gracza" : "Logowanie do świata");
        authSubtitle.setText(register ? "Zarejestruj się i stwórz swojego bohatera" : "Zaloguj się na swoje konto gracza");
        submitLabel.setText(register ? "Utwórz konto i kontynuuj" : "Zaloguj się do gry");
        if (prefill != null) nick.setText(prefill);
        if (!register) confirm.setText("");
        clearMsg();
    }

    private void showMsg(String text, boolean ok) {
        msg.setVisibility(View.VISIBLE);
        msg.setText(text);
        msg.setTextColor(ok ? 0xFFC8F2BE : 0xFFFFB8B1);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(ok ? 0x1A7ED36C : 0x1AFF6B5E);
        bg.setCornerRadius(dp(8));
        bg.setStroke(dp(1), ok ? 0x887ED36C : 0x88FF6B5E);
        msg.setBackground(bg);
    }

    private void clearMsg() {
        if (msg != null) { msg.setVisibility(View.GONE); msg.setText(""); }
    }

    private void hideKeyboard() {
        InputMethodManager imm = (InputMethodManager) act.getSystemService(Activity.INPUT_METHOD_SERVICE);
        View v = act.getCurrentFocus();
        if (imm != null) {
            if (v != null) imm.hideSoftInputFromWindow(v.getWindowToken(), 0);
            else if (nick != null && nick.getWindowToken() != null) imm.hideSoftInputFromWindow(nick.getWindowToken(), 0);
        }
        if (v != null) v.clearFocus();
    }

    private void submit() {
        clearMsg();
        String n = nick.getText().toString().trim();
        String p = pass.getText().toString();
        AccountStore.Result res;
        if (registerMode) {
            String c = confirm.getText().toString();
            if (!p.equals(c)) {
                showMsg("Hasła nie są identyczne. Wpisz to samo hasło ponownie.", false);
                confirm.requestFocus();
                return;
            }
            res = store.register(n, p);
        } else {
            res = store.login(n, p);
        }
        if (!res.ok) {
            showMsg(res.error, false);
            if (n.isEmpty()) nick.requestFocus(); else if (p.isEmpty()) pass.requestFocus();
            return;
        }
        submitLabel.setEnabled(false);
        submitLabel.postDelayed(() -> submitLabel.setEnabled(true), 400);
        hideKeyboard();
        cb.onAccount(res.account);
    }

    void onAccountFailed() { /* nieużywane */ }
}
