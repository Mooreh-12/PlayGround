package com.aetheria.kroniki;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONObject;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;

/**
 * Lokalne konta graczy (offline). Hasła są przechowywane wyłącznie jako skrót
 * SHA-256 z losową solą. Konta, zapisy i ustawienia żyją w SharedPreferences.
 */
public final class AccountStore {
    public static final String GUEST_NICK = "Wędrowiec";
    public static final String ADMIN_NICK = "Kuba";
    private static final String PREF = "kroniki_aetherii_native_v1";
    private static final String KEY_ACCOUNTS = "accounts";
    private static final String KEY_LAST_NICK = "last_nick";
    private static final String SAVE_PREFIX = "save_";

    public static final class Account {
        public String nick;
        public String salt;
        public String hash;
        public long createdAt;
        public long lastLogin;
        public boolean guest;
        public boolean admin;
    }

    public static final class Result {
        public boolean ok;
        public String error;
        public Account account;
        static Result fail(String msg) { Result r = new Result(); r.ok = false; r.error = msg; return r; }
        static Result ok(Account a) { Result r = new Result(); r.ok = true; r.account = a; return r; }
    }

    private final SharedPreferences prefs;

    public AccountStore(Context ctx) {
        prefs = ctx.getApplicationContext().getSharedPreferences(PREF, Context.MODE_PRIVATE);
    }

    public static boolean isValidNick(String nick) {
        if (nick == null) return false;
        String s = nick.trim();
        int len = s.codePointCount(0, s.length());
        if (len < 2 || len > 16) return false;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isLetterOrDigit(c) || c == ' ' || c == '_' || c == '-') continue;
            return false;
        }
        return true;
    }

    private JSONObject readAccounts() {
        try {
            String raw = prefs.getString(KEY_ACCOUNTS, "{}");
            return new JSONObject(raw);
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    private void writeAccounts(JSONObject obj) {
        prefs.edit().putString(KEY_ACCOUNTS, obj.toString()).apply();
    }

    private static String sha256(String text) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] out = md.digest(text.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(out.length * 2);
            for (byte b : out) sb.append(String.format(Locale.ROOT, "%02x", b & 0xff));
            return sb.toString();
        } catch (Exception e) {
            return Integer.toHexString(text.hashCode());
        }
    }

    private static String randomSalt() {
        byte[] arr = new byte[16];
        new SecureRandom().nextBytes(arr);
        StringBuilder sb = new StringBuilder(arr.length * 2);
        for (byte b : arr) sb.append(String.format(Locale.ROOT, "%02x", b & 0xff));
        return sb.toString();
    }

    private static String hashPassword(String pass, String salt) {
        return sha256(salt + ":" + pass + ":kroniki-aetherii");
    }

    private static Account fromJson(JSONObject o) {
        Account a = new Account();
        a.nick = o.optString("nick", "");
        a.salt = o.optString("salt", "");
        a.hash = o.optString("hash", "");
        a.createdAt = o.optLong("createdAt", 0);
        a.lastLogin = o.optLong("lastLogin", 0);
        a.admin = ADMIN_NICK.equals(a.nick);
        return a;
    }

    public Result register(String nick, String pass) {
        String display = nick == null ? "" : nick.trim();
        String password = pass == null ? "" : pass;
        if (!isValidNick(display)) {
            return Result.fail("Nazwa musi mieć 2–16 znaków (litery, cyfry, spacja, - lub _).");
        }
        if (password.length() < 4) return Result.fail("Hasło musi mieć co najmniej 4 znaki.");
        if (password.length() > 64) return Result.fail("Hasło może mieć maksymalnie 64 znaki.");
        JSONObject accounts = readAccounts();
        String key = display.toLowerCase(Locale.ROOT);
        if (accounts.has(key)) {
            return Result.fail("Konto o tej nazwie już istnieje. Przejdź do logowania.");
        }
        Account a = new Account();
        a.nick = display;
        a.salt = randomSalt();
        a.hash = hashPassword(password, a.salt);
        a.createdAt = System.currentTimeMillis();
        a.lastLogin = a.createdAt;
        a.admin = ADMIN_NICK.equals(display);
        try {
            JSONObject o = new JSONObject();
            o.put("nick", a.nick);
            o.put("salt", a.salt);
            o.put("hash", a.hash);
            o.put("createdAt", a.createdAt);
            o.put("lastLogin", a.lastLogin);
            accounts.put(key, o);
            writeAccounts(accounts);
            rememberNick(a.nick);
            return Result.ok(a);
        } catch (Exception e) {
            return Result.fail("Nie można zapisać konta — pamięć urządzenia jest niedostępna.");
        }
    }

    public Result login(String nick, String pass) {
        String display = nick == null ? "" : nick.trim();
        String password = pass == null ? "" : pass;
        if (!isValidNick(display)) return Result.fail("Podaj nazwę konta (2–16 znaków).");
        if (password.isEmpty()) return Result.fail("Podaj hasło do konta.");
        JSONObject accounts = readAccounts();
        String key = display.toLowerCase(Locale.ROOT);
        JSONObject o = accounts.optJSONObject(key);
        if (o == null) {
            return Result.fail("Nie znaleziono konta o tej nazwie. Utwórz nowe konto w zakładce Rejestracja.");
        }
        Account a = fromJson(o);
        if (!hashPassword(password, a.salt).equals(a.hash)) {
            return Result.fail("Nieprawidłowe hasło. Spróbuj ponownie.");
        }
        a.lastLogin = System.currentTimeMillis();
        try {
            o.put("lastLogin", a.lastLogin);
            accounts.put(key, o);
            writeAccounts(accounts);
            rememberNick(a.nick);
        } catch (Exception ignored) { }
        return Result.ok(a);
    }

    public Account guest() {
        Account a = new Account();
        a.nick = GUEST_NICK;
        a.guest = true;
        a.admin = false;
        a.createdAt = System.currentTimeMillis();
        a.lastLogin = a.createdAt;
        return a;
    }

    public List<Account> recentAccounts() {
        List<Account> list = new ArrayList<>();
        JSONObject accounts = readAccounts();
        Iterator<String> it = accounts.keys();
        while (it.hasNext()) {
            JSONObject o = accounts.optJSONObject(it.next());
            if (o != null) list.add(fromJson(o));
        }
        Collections.sort(list, new Comparator<Account>() {
            @Override public int compare(Account a, Account b) {
                return Long.compare(b.lastLogin, a.lastLogin);
            }
        });
        return list;
    }

    public void rememberNick(String nick) {
        prefs.edit().putString(KEY_LAST_NICK, nick == null ? "" : nick.trim()).apply();
    }

    public String lastNick() {
        return prefs.getString(KEY_LAST_NICK, "");
    }

    public String saveKey(Account a) {
        if (a == null) return SAVE_PREFIX + "default";
        if (a.guest) return SAVE_PREFIX + "guest";
        return SAVE_PREFIX + a.nick.toLowerCase(Locale.ROOT);
    }

    public JSONObject loadSave(Account a) {
        try {
            String raw = prefs.getString(saveKey(a), null);
            return raw == null ? null : new JSONObject(raw);
        } catch (Exception e) {
            return null;
        }
    }

    public boolean hasSave(Account a) {
        return prefs.contains(saveKey(a));
    }

    public void writeSave(Account a, JSONObject save) {
        prefs.edit().putString(saveKey(a), save.toString()).apply();
    }

    public void deleteSave(Account a) {
        prefs.edit().remove(saveKey(a)).apply();
    }
}
