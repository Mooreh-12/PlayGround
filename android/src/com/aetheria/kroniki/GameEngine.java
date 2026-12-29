package com.aetheria.kroniki;

import android.content.Context;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Random;

/**
 * Symulacja świata Kronik Aetherii: gracz, potwory, walka, zadania, rybołówstwo,
 * zapis stanu i panel administratora. Nie zależy od żadnego WebView.
 */
public final class GameEngine {
    public interface Listener {
        void onToast(String title, String sub, int color);
        void onLevelUp(int level);
        void onLogout();
    }

    public static final float HUB_X = GameData.WORLD_CX;
    public static final float HUB_Z = GameData.WORLD_CZ;
    public static final float ALDRIC_X = -5.5f, ALDRIC_Z = -24.5f;
    public static final float DOBROMIR_X = 27.5f, DOBROMIR_Z = -39.5f;
    public static final float[][] FISH_SPOTS = {
        {31.5f, -40.5f}, {24.5f, -43.5f}, {35.0f, -35.5f}
    };

    public static final class Mob {
        public final int uid;
        public final GameData.MobDef def;
        public float homeX, homeZ;
        public float x, z, hp, maxHp, hitFlash, atkCd, wanderT, wanderX, wanderZ, anim, slowT;
        public boolean dead, aggro;
        public float respawn;

        Mob(int uid, GameData.MobDef def, float x, float z) {
            this.uid = uid; this.def = def; this.x = x; this.z = z;
            this.homeX = x; this.homeZ = z;
            this.maxHp = def.hp; this.hp = def.hp;
            this.wanderX = x; this.wanderZ = z;
            this.atkCd = 0.6f; this.wanderT = 1f + (uid % 5) * 0.4f;
            this.anim = uid * 0.7f;
        }
    }

    public static final class Deco {
        public int type; // 0 sosna, 1 dąb, 2 skała, 3 kolumna, 4 uschnięte drzewo, 5 trzciny, 6 kwiaty, 7 kryształ
        public float x, z, size;
        public int seed, zone;
    }

    public static final class FloatText {
        public float x, z, life, maxLife, size;
        public String text;
        public int color;
    }

    public static final class Particle {
        public float x, z, vx, vz, life, maxLife, size;
        public int color;
    }

    public static final class RingFx {
        public float x, z, life, maxLife, maxRadius;
        public int color;
    }

    public static final class SlashFx {
        public float x, z, life, angle, range;
        public int color;
    }

    public static final class ToastEvent {
        public final String title, sub;
        public final int color;
        ToastEvent(String t, String s, int c) { title = t; sub = s; color = c; }
    }

    // -----------------------------------------------------------------------
    // Stan gracza
    // -----------------------------------------------------------------------
    public AccountStore.Account account;
    public GameData.ClassDef cls;
    public String nick;
    public boolean admin;
    public int level = 1;
    public float xp = 0;
    public int hp = 100, mp = 50, gold = 30;
    public float x = HUB_X, z = HUB_Z + 4f, facing = -1.5708f, anim = 0f;
    public boolean moving = false;
    public float moveX = 0f, moveY = 0f;
    public float basicCd = 0f;
    public final float[] skillCd = new float[4];
    public float hitFlash = 0f, invuln = 0f;
    public boolean dead = false;
    public float deadTimer = 0f;
    public float playSeconds = 0f;
    public boolean paused = false;

    public int questIndex = 0;
    public boolean questActive = false;
    public int questProgress = 0;
    public final HashMap<String, Integer> killCounts = new HashMap<>();
    public int fishCaught = 0;
    public final LinkedHashMap<String, Integer> items = new LinkedHashMap<>();

    // Admin / świat
    public int timeMode = 0;    // 0 dzień, 1 zmierzch, 2 noc
    public int weather = 0;     // 0 czysto, 1 deszcz, 2 mgła
    public float xpMult = 1f, goldMult = 1f;
    public static final String[] TIME_NAMES = {"Dzień", "Zmierzch", "Noc"};
    public static final String[] WEATHER_NAMES = {"Czysto", "Deszcz", "Mgła"};
    public static final float[] MULT_VALUES = {1f, 2f, 3f, 5f};

    // Rybołówstwo
    public boolean fishing = false;
    public float fishTime = 0f, fishMarker = 0f, fishDir = 1f, fishTarget = 0.5f, fishWidth = 0.2f;
    public float fishResultTimer = 0f;
    public String fishResultText = "";
    public boolean fishResultOk = false;

    // Byty świata
    public final ArrayList<Mob> mobs = new ArrayList<>();
    public final ArrayList<Deco> decos = new ArrayList<>();
    public final ArrayList<FloatText> texts = new ArrayList<>();
    public final ArrayList<Particle> particles = new ArrayList<>();
    public final ArrayList<RingFx> rings = new ArrayList<>();
    public final ArrayList<SlashFx> slashes = new ArrayList<>();
    public Mob target;

    public final ArrayList<ToastEvent> toastQueue = new ArrayList<>();
    private final AccountStore store;
    private final Random rnd = new Random();
    private Listener listener;
    public float targetHintCd = 0f;
    private float autosave = 0f, regenTick = 0f;
    private int nextUid = 1;
    private boolean bossPresent = false;

    public GameEngine(Context ctx, AccountStore store, AccountStore.Account account) {
        this.store = store;
        this.account = account;
        this.nick = account.nick;
        this.admin = account.admin && !account.guest;
    }

    public void setListener(Listener l) { this.listener = l; }

    public boolean hasSave() { return store.hasSave(account); }

    // -----------------------------------------------------------------------
    // Start / zapis
    // -----------------------------------------------------------------------
    public void startNew(GameData.ClassDef chosen) {
        cls = chosen;
        level = 1; xp = 0; gold = 30;
        hp = maxHp(); mp = maxMp();
        x = HUB_X; z = HUB_Z + 4f; facing = -1.5708f;
        questIndex = 0; questActive = false; questProgress = 0;
        fishCaught = 0;
        killCounts.clear(); items.clear();
        items.put("mikstura", 2);
        timeMode = 0; weather = 0; xpMult = 1f; goldMult = 1f;
        playSeconds = 0f;
        dead = false; deadTimer = 0; fishing = false;
        buildWorld();
        save();
    }

    public boolean startFromSave() {
        JSONObject o = store.loadSave(account);
        if (o == null) return false;
        try {
            cls = GameData.classById(o.optString("cls", "warrior"));
            if (account.admin && !account.guest && !"Kuba".equals(nick)) admin = false;
            level = Math.max(1, o.optInt("level", 1));
            xp = (float) o.optDouble("xp", 0);
            gold = Math.max(0, o.optInt("gold", 30));
            hp = Math.max(1, o.optInt("hp", maxHp()));
            mp = Math.max(0, o.optInt("mp", maxMp()));
            x = (float) o.optDouble("x", HUB_X);
            z = (float) o.optDouble("z", HUB_Z + 4f);
            facing = (float) o.optDouble("facing", -1.5708f);
            questIndex = o.optInt("questIndex", 0);
            questActive = o.optBoolean("questActive", false);
            questProgress = o.optInt("questProgress", 0);
            fishCaught = o.optInt("fishCaught", 0);
            playSeconds = (float) o.optDouble("playSeconds", 0);
            timeMode = o.optInt("timeMode", 0) % 3;
            weather = o.optInt("weather", 0) % 3;
            xpMult = (float) o.optDouble("xpMult", 1);
            goldMult = (float) o.optDouble("goldMult", 1);
            JSONObject kills = o.optJSONObject("kills");
            if (kills != null) {
                Iterator<String> it = kills.keys();
                while (it.hasNext()) { String k = it.next(); killCounts.put(k, kills.optInt(k, 0)); }
            }
            JSONObject inv = o.optJSONObject("items");
            if (inv != null) {
                Iterator<String> it = inv.keys();
                while (it.hasNext()) { String k = it.next(); items.put(k, inv.optInt(k, 0)); }
            }
            hp = Math.min(hp, maxHp()); mp = Math.min(mp, maxMp());
            buildWorld();
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public JSONObject toJson() {
        JSONObject o = new JSONObject();
        try {
            o.put("cls", cls.id);
            o.put("level", level);
            o.put("xp", xp);
            o.put("gold", gold);
            o.put("hp", hp);
            o.put("mp", mp);
            o.put("x", x);
            o.put("z", z);
            o.put("facing", facing);
            o.put("questIndex", questIndex);
            o.put("questActive", questActive);
            o.put("questProgress", questProgress);
            o.put("fishCaught", fishCaught);
            o.put("playSeconds", playSeconds);
            o.put("timeMode", timeMode);
            o.put("weather", weather);
            o.put("xpMult", xpMult);
            o.put("goldMult", goldMult);
            JSONObject kills = new JSONObject();
            for (Map.Entry<String, Integer> e : killCounts.entrySet()) kills.put(e.getKey(), e.getValue());
            o.put("kills", kills);
            JSONObject inv = new JSONObject();
            for (Map.Entry<String, Integer> e : items.entrySet()) inv.put(e.getKey(), e.getValue());
            o.put("items", inv);
        } catch (Exception ignored) { }
        return o;
    }

    public void save() {
        if (store == null || account == null || cls == null) return;
        store.writeSave(account, toJson());
    }

    public void logout() {
        save();
        if (listener != null) listener.onLogout();
    }

    // -----------------------------------------------------------------------
    // Świat
    // -----------------------------------------------------------------------
    private void buildWorld() {
        mobs.clear(); decos.clear(); texts.clear(); particles.clear(); rings.clear(); slashes.clear();
        target = null; fishing = false; nextUid = 1; bossPresent = false;

        // Dekoracje każdej strefy
        for (int zi = 0; zi < GameData.ZONES.length; zi++) {
            GameData.ZoneDef zn = GameData.ZONES[zi];
            Random r = new Random(1701L + zi * 97L);
            int count;
            switch (zi) {
                case 0: count = 66; break;
                case 1: count = 105; break;
                case 2: count = 62; break;
                case 3: count = 80; break;
                case 4: count = 68; break;
                case 5: count = 78; break;
                case 6: count = 66; break;
                default: count = 68; break;
            }
            for (int i = 0; i < count; i++) {
                float ang = r.nextFloat() * 6.2832f;
                float rad;
                if (zi == 0) rad = 7.5f + r.nextFloat() * 20f;
                else if (zi == 2) rad = 12.5f + r.nextFloat() * 14f;
                else rad = 2.5f + r.nextFloat() * 24.5f;
                float dx = zn.x + (float) Math.cos(ang) * rad;
                float dz = zn.z + (float) Math.sin(ang) * rad * 0.92f;
                if (dist(dx, dz, GameData.WORLD_CX, GameData.WORLD_CZ) > GameData.WORLD_R - 3.5f) continue;
                // nie stawiaj dekoracji na środku huba / ognisku / NPC
                if (dist(dx, dz, HUB_X, HUB_Z) < 5.5f) continue;
                if (dist(dx, dz, DOBROMIR_X, DOBROMIR_Z) < 2.2f) continue;
                Deco d = new Deco();
                d.x = dx; d.z = dz; d.zone = zi; d.seed = r.nextInt(10000);
                float pick = r.nextFloat();
                if (zi == 0) {
                    if (pick < 0.28f) d.type = 1;
                    else if (pick < 0.52f) d.type = 2;
                    else d.type = 6;
                } else if (zi == 1) {
                    if (pick < 0.58f) d.type = 0;
                    else if (pick < 0.80f) d.type = 1;
                    else if (pick < 0.90f) d.type = 2;
                    else d.type = 6;
                } else if (zi == 2) {
                    if (pick < 0.42f) d.type = 5;
                    else if (pick < 0.68f) d.type = 0;
                    else if (pick < 0.86f) d.type = 2;
                    else d.type = 6;
                } else if (zi == 3) {
                    if (pick < 0.46f) d.type = 4;
                    else if (pick < 0.76f) d.type = 5;
                    else if (pick < 0.90f) d.type = 2;
                    else d.type = 6;
                } else if (zi == 4) {
                    if (pick < 0.30f) d.type = 3;
                    else if (pick < 0.62f) d.type = 2;
                    else if (pick < 0.82f) d.type = 4;
                    else d.type = 6;
                } else if (zi == 5) {
                    if (pick < 0.52f) d.type = 2;
                    else if (pick < 0.74f) d.type = 0;
                    else if (pick < 0.90f) d.type = 7;
                    else d.type = 3;
                } else if (zi == 6) {
                    if (pick < 0.34f) d.type = 4;
                    else if (pick < 0.58f) d.type = 2;
                    else if (pick < 0.82f) d.type = 7;
                    else d.type = 3;
                } else {
                    if (pick < 0.32f) d.type = 0;
                    else if (pick < 0.58f) d.type = 2;
                    else if (pick < 0.82f) d.type = 7;
                    else d.type = 4;
                }
                if (d.type == 0) d.size = 1.7f + r.nextFloat() * 1.2f;
                else if (d.type == 1) d.size = 1.9f + r.nextFloat() * 1.1f;
                else if (d.type == 2) d.size = 0.8f + r.nextFloat() * 1.1f;
                else if (d.type == 3) d.size = 1.5f + r.nextFloat() * 0.9f;
                else if (d.type == 4) d.size = 1.5f + r.nextFloat() * 1.0f;
                else if (d.type == 5) d.size = 0.7f + r.nextFloat() * 0.7f;
                else if (d.type == 6) d.size = 0.4f + r.nextFloat() * 0.4f;
                else d.size = 0.7f + r.nextFloat() * 0.9f;
                decos.add(d);
            }
        }

        // Potwory
        for (int zi = 1; zi < GameData.ZONES.length; zi++) {
            GameData.ZoneDef zn = GameData.ZONES[zi];
            Random r = new Random(9001L + zi * 131L);
            boolean hasBoss = false;
            for (String id : zn.mobs) if ("boss".equals(id)) hasBoss = true;
            int spawnCount = zn.mobCount;
            if (hasBoss) spawnCount = Math.max(1, spawnCount - 1);
            for (int i = 0; i < spawnCount; i++) {
                String id = zn.mobs[r.nextInt(zn.mobs.length)];
                if ("boss".equals(id)) id = zn.mobs[0];
                float ang = r.nextFloat() * 6.2832f;
                float rad = 4f + r.nextFloat() * 18f;
                float mx = zn.x + (float) Math.cos(ang) * rad;
                float mz = zn.z + (float) Math.sin(ang) * rad * 0.9f;
                if (dist(mx, mz, GameData.WORLD_CX, GameData.WORLD_CZ) > GameData.WORLD_R - 5f) {
                    mx = zn.x; mz = zn.z;
                }
                mobs.add(new Mob(nextUid++, GameData.mobById(id), mx, mz));
            }
            if (hasBoss) {
                Mob boss = new Mob(nextUid++, GameData.BOSS, zn.x + 3f, zn.z + 1.5f);
                mobs.add(boss);
                bossPresent = true;
            }
        }
    }

    public static float dist(float ax, float az, float bx, float bz) {
        float dx = ax - bx, dz = az - bz;
        return (float) Math.sqrt(dx * dx + dz * dz);
    }

    public static float distToSegment(float px, float pz, float ax, float az, float bx, float bz) {
        float dx = bx - ax, dz = bz - az;
        float len2 = dx * dx + dz * dz;
        if (len2 < 0.0001f) return dist(px, pz, ax, az);
        float t = ((px - ax) * dx + (pz - az) * dz) / len2;
        t = Math.max(0f, Math.min(1f, t));
        return dist(px, pz, ax + dx * t, az + dz * t);
    }

    public int maxHp() { return cls == null ? 100 : cls.hp + (level - 1) * 24; }
    public int maxMp() { return cls == null ? 50 : cls.mp + (level - 1) * 11; }
    public float attackPower() { return (cls == null ? 12 : cls.atk) + (level - 1) * 3.1f; }
    public GameData.ZoneDef currentZone() { return GameData.zoneAt(x, z); }
    public int currentZoneIndex() { return GameData.zoneIndex(currentZone()); }

    // -----------------------------------------------------------------------
    // Aktualizacja
    // -----------------------------------------------------------------------
    public void update(float dtRaw) {
        if (paused) return;
        float dt = Math.min(0.05f, Math.max(0f, dtRaw));
        if (cls == null) return;
        anim += dt;
        if (hitFlash > 0) hitFlash -= dt;
        if (invuln > 0) invuln -= dt;
        if (basicCd > 0) basicCd -= dt;
        if (targetHintCd > 0) targetHintCd -= dt;
        for (int i = 1; i < 4; i++) if (skillCd[i] > 0) skillCd[i] -= dt;

        if (dead) {
            deadTimer -= dt;
            updateFx(dt);
            if (deadTimer <= 0) respawn();
            return;
        }
        if (target != null && (target.dead || dist(x, z, target.x, target.z) > 26f)) target = null;

        regenTick += dt;
        if (regenTick >= 1f) {
            regenTick -= 1f;
            if (!fishing) {
                if (hp < maxHp()) hp = Math.min(maxHp(), hp + Math.max(1, maxHp() / 55));
                if (mp < maxMp()) mp = Math.min(maxMp(), mp + Math.max(1, maxMp() / 35));
            }
        }

        updateMovement(dt);
        updateMobs(dt);
        updateFishing(dt);
        updateFx(dt);

        autosave += dt;
        if (autosave > 12f) { autosave = 0f; save(); }
    }

    private void updateMovement(float dt) {
        float mx = moveX, my = moveY;
        float len = (float) Math.sqrt(mx * mx + my * my);
        if (len > 1f) { mx /= len; my /= len; len = 1f; }
        moving = !dead && !fishing && len > 0.08f;
        if (moving) {
            float speed = 9.4f;
            if (GameData.zoneAt(x, z).water) speed *= 0.72f;
            x += mx * speed * dt;
            z += my * speed * dt;
            facing = (float) Math.atan2(my, mx);
            float cd = dist(x, z, GameData.WORLD_CX, GameData.WORLD_CZ);
            float maxR = GameData.WORLD_R - 2.5f;
            if (cd > maxR) {
                float k = maxR / cd;
                x = GameData.WORLD_CX + (x - GameData.WORLD_CX) * k;
                z = GameData.WORLD_CZ + (z - GameData.WORLD_CZ) * k;
            }
        }
    }

    private float attackRangeFor(GameData.MobDef def) {
        return def.radius + 1.7f;
    }

    private void updateMobs(float dt) {
        for (Mob m : mobs) {
            if (m.hitFlash > 0) m.hitFlash -= dt;
            if (m.dead) {
                m.respawn -= dt;
                if (m.respawn <= 0f) {
                    m.dead = false; m.hp = m.maxHp; m.x = m.homeX; m.z = m.homeZ;
                    m.aggro = false; m.atkCd = 1f; m.slowT = 0f;
                }
                continue;
            }
            if (m.slowT > 0) m.slowT -= dt;
            float d = dist(x, z, m.x, m.z);
            if (d > 42f) continue;
            m.anim += dt;
            if (m.def.speed <= 0f) continue; // Kamień Metin

            float aggroRange = "boss".equals(m.def.id) ? 14f : 10.5f;
            if (!dead && d < aggroRange) m.aggro = true;
            if (dead || d > 26f) m.aggro = false;

            if (m.aggro && !dead) {
                float range = attackRangeFor(m.def);
                if (d > range) {
                    float step = m.def.speed * (m.slowT > 0 ? 0.45f : 1f) * dt;
                    float nx = m.x + (x - m.x) / Math.max(0.001f, d) * step;
                    float nz = m.z + (z - m.z) / Math.max(0.001f, d) * step;
                    if (dist(nx, nz, HUB_X, HUB_Z) > 10.5f) { m.x = nx; m.z = nz; }
                } else {
                    m.atkCd -= dt;
                    if (m.atkCd <= 0f) {
                        m.atkCd = "boss".equals(m.def.id) ? 1.15f : 1.45f + rnd.nextFloat() * 0.4f;
                        damagePlayer(m.def.atk);
                    }
                }
            } else {
                m.wanderT -= dt;
                if (m.wanderT <= 0f) {
                    m.wanderT = 2.5f + rnd.nextFloat() * 4f;
                    float ang = rnd.nextFloat() * 6.2832f;
                    float rr = rnd.nextFloat() * 7f;
                    float tx = m.homeX + (float) Math.cos(ang) * rr;
                    float tz = m.homeZ + (float) Math.sin(ang) * rr;
                    if (dist(tx, tz, GameData.WORLD_CX, GameData.WORLD_CZ) < GameData.WORLD_R - 4f) {
                        m.wanderX = tx; m.wanderZ = tz;
                    }
                }
                float wd = dist(m.x, m.z, m.wanderX, m.wanderZ);
                if (wd > 0.4f) {
                    float step = m.def.speed * 0.32f * dt;
                    m.x += (m.wanderX - m.x) / wd * step;
                    m.z += (m.wanderZ - m.z) / wd * step;
                }
            }
        }
    }

    private void damagePlayer(int rawAtk) {
        if (dead || invuln > 0f) return;
        float dmg = rawAtk * (0.88f + rnd.nextFloat() * 0.25f) - (level - 1) * 0.35f;
        int d = Math.max(1, Math.round(dmg));
        hp -= d;
        hitFlash = 0.28f;
        invuln = 0.4f;
        addText(x, z - 2f, "-" + d, GameData.C_DANGER, 1.05f);
        burst(x, z, 7, 0xFFB83A32, 3.5f);
        if (hp <= 0) {
            hp = 0;
            dead = true;
            deadTimer = 2.8f;
            int lost = gold / 10;
            gold -= lost;
            fishing = false;
            moveX = 0; moveY = 0; moving = false;
            toast("Zostałeś powalony!", lost > 0 ? "Straciłeś " + lost + " złota. Odrodzisz się na Wilczej Polanie…" : "Odrodzisz się na Wilczej Polanie…", GameData.C_DANGER);
        }
    }

    private void respawn() {
        dead = false;
        hp = maxHp(); mp = maxMp();
        x = HUB_X; z = HUB_Z + 4f;
        facing = -1.5708f;
        invuln = 1.5f;
        target = null;
        toast("Powrót do życia", "Wilcza Polana znów cię wita. Siły zostały odnowione.", GameData.C_GREEN);
    }

    // -----------------------------------------------------------------------
    // Fx
    // -----------------------------------------------------------------------
    private void updateFx(float dt) {
        for (int i = texts.size() - 1; i >= 0; i--) {
            FloatText t = texts.get(i);
            t.life -= dt;
            t.z -= dt * 1.1f;
            if (t.life <= 0) texts.remove(i);
        }
        for (int i = particles.size() - 1; i >= 0; i--) {
            Particle p = particles.get(i);
            p.life -= dt;
            p.x += p.vx * dt;
            p.z += p.vz * dt;
            p.vx *= 0.96f; p.vz *= 0.96f;
            if (p.life <= 0) particles.remove(i);
        }
        for (int i = rings.size() - 1; i >= 0; i--) {
            RingFx r = rings.get(i);
            r.life -= dt;
            if (r.life <= 0) rings.remove(i);
        }
        for (int i = slashes.size() - 1; i >= 0; i--) {
            SlashFx s = slashes.get(i);
            s.life -= dt;
            if (s.life <= 0) slashes.remove(i);
        }
    }

    public void addText(float tx, float tz, String text, int color, float size) {
        FloatText t = new FloatText();
        t.x = tx + (rnd.nextFloat() - 0.5f) * 1.2f;
        t.z = tz;
        t.text = text; t.color = color; t.size = size;
        t.maxLife = 1.15f; t.life = 1.15f;
        texts.add(t);
        if (texts.size() > 70) texts.remove(0);
    }

    public void burst(float bx, float bz, int count, int color, float speed) {
        for (int i = 0; i < count; i++) {
            Particle p = new Particle();
            float a = rnd.nextFloat() * 6.2832f;
            float s = speed * (0.35f + rnd.nextFloat() * 0.65f);
            p.x = bx; p.z = bz;
            p.vx = (float) Math.cos(a) * s; p.vz = (float) Math.sin(a) * s;
            p.color = color;
            p.maxLife = 0.45f + rnd.nextFloat() * 0.35f; p.life = p.maxLife;
            p.size = 0.25f + rnd.nextFloat() * 0.35f;
            particles.add(p);
            if (particles.size() > 240) particles.remove(0);
        }
    }

    public void addRing(float rx, float rz, float maxRadius, int color) {
        RingFx r = new RingFx();
        r.x = rx; r.z = rz; r.maxRadius = maxRadius; r.color = color;
        r.maxLife = 0.5f; r.life = r.maxLife;
        rings.add(r);
    }

    public void addSlash(float sx, float sz, float angle, float range, int color) {
        SlashFx s = new SlashFx();
        s.x = sx; s.z = sz; s.angle = angle; s.range = range; s.color = color;
        s.life = 0.22f;
        slashes.add(s);
    }

    // -----------------------------------------------------------------------
    // Walka
    // -----------------------------------------------------------------------
    public Mob nearestMob(float range) {
        Mob best = null;
        float bd = range;
        for (Mob m : mobs) {
            if (m.dead) continue;
            float d = dist(x, z, m.x, m.z) - m.def.radius;
            if (d < bd) { bd = d; best = m; }
        }
        return best;
    }

    public Mob findTarget(float range) {
        if (target != null && !target.dead) {
            if (dist(x, z, target.x, target.z) - target.def.radius <= range) return target;
        }
        return nearestMob(range);
    }

    public boolean tapWorld(float wx, float wz) {
        Mob best = null;
        float bd = 2.4f;
        for (Mob m : mobs) {
            if (m.dead) continue;
            float d = dist(wx, wz, m.x, m.z);
            if (d < bd + m.def.radius) { bd = d; best = m; }
        }
        if (best != null) {
            target = best;
            addRing(best.x, best.z, best.def.radius + 1.5f, GameData.C_GOLD);
            return true;
        }
        target = null;
        return false;
    }

    public void basicAttack() {
        if (cls == null || dead || fishing) return;
        if (basicCd > 0f) return;
        basicCd = cls.kind == 1 ? 0.38f : 0.48f;
        float range = cls.range + 0.6f;
        Mob t = findTarget(range);
        if (t == null) {
            if (targetHintCd <= 0f) {
                targetHintCd = 1.4f;
                addText(x, z - 2.4f, "Brak celu w zasięgu", GameData.C_MUTED, 0.85f);
                Mob near = nearestMob(20f);
                if (near != null) target = near;
            }
            return;
        }
        target = t;
        boolean crit = rnd.nextFloat() < 0.13f;
        float dmg = attackPower() * (0.9f + rnd.nextFloat() * 0.24f) * (crit ? 1.65f : 1f);
        slashFx(t, range, crit);
        dealDamage(t, dmg, crit);
    }

    private void slashFx(Mob t, float range, boolean crit) {
        float ang = (float) Math.atan2(t.z - z, t.x - x);
        if (cls.kind == 0 || cls.kind == 3) {
            addSlash(x + (float) Math.cos(ang) * 1.8f, z + (float) Math.sin(ang) * 1.8f, ang, Math.min(range, 4.2f), crit ? GameData.C_GOLD_B : cls.color);
        } else {
            int col = cls.kind == 1 ? 0xFFD9E8A8 : (cls.kind == 2 ? 0xFF7FB6FF : 0xFFFFE9A6);
            int n = cls.kind == 1 ? 6 : 10;
            for (int i = 0; i < n; i++) {
                Particle p = new Particle();
                float a = ang + (rnd.nextFloat() - 0.5f) * 0.35f;
                float sx = x + (float) Math.cos(ang) * 1.2f, sz = z + (float) Math.sin(ang) * 1.2f;
                float dx = t.x - x, dz = t.z - z;
                float d = Math.max(0.1f, (float) Math.sqrt(dx * dx + dz * dz));
                float tt = i / (float) n;
                p.x = sx + dx * tt; p.z = sz + dz * tt;
                p.vx = (float) Math.cos(a) * 1.2f; p.vz = (float) Math.sin(a) * 1.2f;
                p.color = col; p.maxLife = 0.32f + rnd.nextFloat() * 0.15f; p.life = p.maxLife;
                p.size = cls.kind == 2 ? 0.55f : 0.3f;
                particles.add(p);
            }
        }
    }

    private void dealDamage(Mob m, float dmg, boolean crit) {
        int d = Math.max(1, Math.round(dmg));
        m.hp -= d;
        m.hitFlash = 0.2f;
        m.aggro = true;
        addText(m.x, m.z - m.def.radius - 1.2f, (crit ? "KRYT! " : "") + d, crit ? GameData.C_GOLD_B : 0xFFFFFFFF, crit ? 1.35f : 1.05f);
        burst(m.x, m.z, crit ? 9 : 5, crit ? GameData.C_GOLD_B : 0xFFFFE0C0, 4f);
        if (m.hp <= 0) killMob(m);
    }

    private void killMob(Mob m) {
        m.dead = true; m.hp = 0;
        m.respawn = "boss".equals(m.def.id) ? 110f : 26f + rnd.nextFloat() * 10f;
        killCounts.put(m.def.id, killValue(m.def.id) + 1);
        burst(m.x, m.z, "boss".equals(m.def.id) ? 36 : 14, m.def.color, "boss".equals(m.def.id) ? 8f : 5f);
        addRing(m.x, m.z, m.def.radius + 2.6f, m.def.color);

        int xpGain = Math.max(1, Math.round(m.def.xp * xpMult));
        int goldGain = Math.max(1, Math.round(m.def.gold * goldMult * (0.85f + rnd.nextFloat() * 0.3f)));
        gainXp(xpGain);
        gold += goldGain;
        addText(m.x, m.z - 2f, "+" + xpGain + " XP", GameData.C_XP, 0.9f);
        addText(m.x + 1f, m.z - 1f, "+" + goldGain + " zł", GameData.C_GOLD, 0.9f);

        // Łupy
        if ("wolf".equals(m.def.id) && rnd.nextFloat() < 0.4f) addItem("skóra", 1);
        if ("skeleton".equals(m.def.id) && rnd.nextFloat() < 0.35f) addItem("kość", 1);
        if ("metin".equals(m.def.id)) addItem("esencja", 1 + rnd.nextInt(2));
        if ("boss".equals(m.def.id)) { addItem("esencja", 3); addItem("mikstura", 2); }
        if (rnd.nextFloat() < 0.09f) addItem("mikstura", 1);

        if (questActive && questIndex < GameData.QUESTS.length) {
            GameData.QuestDef q = GameData.QUESTS[questIndex];
            if (q.type == GameData.QUEST_KILL && q.target.equals(m.def.id) && questProgress < q.need) {
                questProgress++;
                if (questProgress >= q.need) toast("Zadanie gotowe!", q.title + " — wróć do starca Aldrika po nagrodę.", GameData.C_GOLD);
            }
        }
        if ("boss".equals(m.def.id)) toast("Cień Vorthraxa pokonany!", "Pustka Popiołów na chwilę odzyskała spokój.", GameData.C_GOLD_B);

        if (target == m) {
            Mob near = nearestMob(cls.range + 6f);
            target = near;
        }
    }

    public int killValue(String mobId) {
        Integer v = killCounts.get(mobId);
        return v == null ? 0 : v;
    }

    public void addItem(String id, int qty) {
        GameData.ItemDef def = GameData.itemById(id);
        Integer cur = items.get(id);
        items.put(id, (cur == null ? 0 : cur) + qty);
        addText(x, z - 2.6f, "+ " + def.name, def.color, 0.82f);
    }

    public void gainXp(int amount) {
        if (amount <= 0) return;
        xp += amount;
        int guard = 0;
        while (xp >= GameData.xpToNext(level) && guard++ < 100) {
            xp -= GameData.xpToNext(level);
            level++;
            hp = maxHp(); mp = maxMp();
            addRing(x, z, 8f, GameData.C_GOLD_B);
            burst(x, z, 26, GameData.C_GOLD_B, 6f);
            addText(x, z - 3f, "POZIOM " + level + "!", GameData.C_GOLD_B, 1.5f);
            if (listener != null) listener.onLevelUp(level);
            toast("Nowy poziom: " + level + "!", "Twoje siły wzrosły. Życie i mana zostały odnowione.", GameData.C_GOLD_B);
        }
    }

    public void usePotion() {
        if (dead) return;
        Integer count = items.get("mikstura");
        if (count == null || count <= 0) { toast("Brak mikstur", "Kup lub znajdź miksturę życia.", GameData.C_MUTED); return; }
        if (hp >= maxHp()) { toast("Pełne zdrowie", "Nie potrzebujesz teraz mikstury.", GameData.C_MUTED); return; }
        items.put("mikstura", count - 1);
        int heal = Math.round(maxHp() * 0.4f);
        hp = Math.min(maxHp(), hp + heal);
        addText(x, z - 2.2f, "+" + heal, GameData.C_GREEN, 1.15f);
        burst(x, z, 12, GameData.C_GREEN, 3.5f);
    }

    public int skillCost(int idx) {
        if (idx == 1) return 12;
        if (idx == 2) return cls.kind == 2 ? 26 : 22;
        return cls.kind == 2 ? 18 : 20;
    }

    public float skillCooldown(int idx) {
        if (idx == 1) return 5f;
        if (idx == 2) return cls.kind == 1 ? 8f : 9.5f;
        return 18f;
    }

    public void castSkill(int idx) {
        if (cls == null || dead || fishing || idx < 1 || idx > 3) return;
        if (skillCd[idx] > 0f) return;
        int cost = skillCost(idx);
        if (mp < cost) {
            addText(x, z - 2.4f, "Brak many", GameData.C_MP, 0.9f);
            return;
        }
        if (idx == 1) {
            float range = cls.range + 1.4f;
            Mob t = findTarget(range);
            if (t == null) {
                addText(x, z - 2.4f, "Brak celu w zasięgu", GameData.C_MUTED, 0.85f);
                return;
            }
            target = t;
            mp -= cost; skillCd[1] = skillCooldown(1);
            boolean crit = rnd.nextFloat() < 0.18f;
            float dmg = attackPower() * (2.15f + rnd.nextFloat() * 0.3f) * (crit ? 1.5f : 1f);
            slashFx(t, range, true);
            dealDamage(t, dmg, crit);
            return;
        }
        if (idx == 2) {
            mp -= cost; skillCd[2] = skillCooldown(2);
            float radius = cls.kind == 0 ? 5.4f : (cls.kind == 1 ? 6.4f : (cls.kind == 2 ? 7.4f : 6.0f));
            addRing(x, z, radius, cls.kind == 2 ? 0xFF7FB6FF : cls.color);
            burst(x, z, 18, cls.kind == 2 ? 0xFF7FB6FF : cls.color, radius * 1.4f);
            int hits = 0;
            for (Mob m : mobs) {
                if (m.dead) continue;
                float d = dist(x, z, m.x, m.z);
                if (d <= radius + m.def.radius) {
                    boolean crit = rnd.nextFloat() < 0.1f;
                    float dmg = attackPower() * (1.42f + rnd.nextFloat() * 0.2f) * (crit ? 1.4f : 1f);
                    dealDamage(m, dmg, crit);
                    if (m.def.speed > 0) m.slowT = Math.max(m.slowT, cls.kind == 2 ? 3.5f : 2.0f);
                    hits++;
                }
            }
            if (hits == 0) addText(x, z - 2.4f, "Fala uderzeniowa!", cls.color, 0.85f);
            return;
        }
        // idx == 3 — umiejętność klasowa
        mp -= cost; skillCd[3] = skillCooldown(3);
        int heal = Math.round(maxHp() * cls.healPct);
        hp = Math.min(maxHp(), hp + heal);
        addText(x, z - 2.4f, "+" + heal, GameData.C_GREEN, 1.25f);
        burst(x, z, 18, cls.kind == 3 ? GameData.C_GOLD_B : GameData.C_GREEN, 4f);
        addRing(x, z, 4.5f, cls.kind == 3 ? GameData.C_GOLD_B : GameData.C_GREEN);
        if (cls.kind == 2) mp = Math.min(maxMp(), mp + 24);
        if (cls.kind == 0 || cls.kind == 3) invuln = Math.max(invuln, 1.2f);
    }

    // -----------------------------------------------------------------------
    // Rybołówstwo
    // -----------------------------------------------------------------------
    public boolean nearFishSpot() {
        for (float[] s : FISH_SPOTS) if (dist(x, z, s[0], s[1]) < 5.5f) return true;
        return false;
    }

    public float[] nearestFishSpot() {
        float[] best = null; float bd = 999f;
        for (float[] s : FISH_SPOTS) {
            float d = dist(x, z, s[0], s[1]);
            if (d < bd) { bd = d; best = s; }
        }
        return best;
    }

    public void startFishing() {
        if (dead || fishing) return;
        fishing = true;
        fishTime = 6f;
        fishMarker = 0f;
        fishDir = 1f;
        fishTarget = 0.42f + rnd.nextFloat() * 0.34f;
        fishWidth = 0.20f;
        fishResultTimer = 0f;
        fishResultText = "";
        moveX = 0f; moveY = 0f; moving = false;
    }

    private void updateFishing(float dt) {
        if (!fishing) return;
        if (fishResultTimer > 0f) {
            fishResultTimer -= dt;
            if (fishResultTimer <= 0f) { fishing = false; fishResultText = ""; }
            return;
        }
        fishTime -= dt;
        fishMarker += fishDir * dt * 0.92f;
        if (fishMarker >= 1f) { fishMarker = 1f; fishDir = -1f; }
        if (fishMarker <= 0f) { fishMarker = 0f; fishDir = 1f; }
        if (fishTime <= 0f) {
            fishResultOk = false;
            fishResultText = "Ryba zwiała z haczyka…";
            fishResultTimer = 1.2f;
        }
    }

    public void reelFishing() {
        if (!fishing || fishResultTimer > 0f) return;
        if (Math.abs(fishMarker - fishTarget) <= fishWidth / 2f) {
            float roll = rnd.nextFloat();
            String id = roll < 0.62f ? "pstrąg" : (roll < 0.84f ? "sum" : "skarpeta");
            GameData.ItemDef def = GameData.itemById(id);
            addItem(id, 1);
            fishResultOk = true;
            fishResultText = "Złowiono: " + def.name + "!";
            fishResultTimer = 1.5f;
            burst(x, z, 16, 0xFF7FD0E0, 4.5f);
            addRing(x, z, 4.2f, 0xFF7FD0E0);
            if (!"skarpeta".equals(id)) {
                fishCaught++;
                gainXp(38);
                gold += 5;
                if (questActive && questIndex < GameData.QUESTS.length) {
                    GameData.QuestDef q = GameData.QUESTS[questIndex];
                    if (q.type == GameData.QUEST_FISH && questProgress < q.need) {
                        questProgress++;
                        if (questProgress >= q.need) toast("Zadanie gotowe!", q.title + " — wróć do starca Aldrika po nagrodę.", GameData.C_GOLD);
                    }
                }
            }
        } else {
            fishResultOk = false;
            fishResultText = "Prawie! Ryba zerwała się z haczyka.";
            fishResultTimer = 1.1f;
        }
    }

    // -----------------------------------------------------------------------
    // Interakcje i zadania
    // -----------------------------------------------------------------------
    public String interactPrompt() {
        if (dead || fishing) return null;
        if (dist(x, z, ALDRIC_X, ALDRIC_Z) < 5.2f) return "Porozmawiaj ze starcem Aldrikiem";
        if (dist(x, z, DOBROMIR_X, DOBROMIR_Z) < 4.6f) return "Porozmawiaj z rybakiem Dobromirem";
        if (nearFishSpot()) return "Zarzuć wędkę";
        return null;
    }

    public void interact() {
        if (dead || fishing) return;
        if (dist(x, z, ALDRIC_X, ALDRIC_Z) < 5.2f) { talkToAldric(); return; }
        if (dist(x, z, DOBROMIR_X, DOBROMIR_Z) < 4.6f) {
            toast("Rybak Dobromir", "„Ryby biorą najlepiej, gdy wskaźnik trafi w zielone pole. Sześć sekund i po sprawie!”", GameData.C_BLUE);
            return;
        }
        if (nearFishSpot()) { startFishing(); return; }
        addText(x, z - 2.4f, "Brak kogoś w pobliżu", GameData.C_MUTED, 0.85f);
    }

    private void talkToAldric() {
        if (questIndex >= GameData.QUESTS.length) {
            toast("Starzec Aldric", "„Dokonałeś wszystkiego, bohaterze. Aetheria nigdy cię nie zapomni.”", GameData.C_GOLD);
            return;
        }
        GameData.QuestDef q = GameData.QUESTS[questIndex];
        if (!questActive) {
            questActive = true;
            questProgress = 0;
            if (q.type == GameData.QUEST_TALK) questProgress = q.need;
            toast("Nowe zadanie: " + q.title, q.desc, GameData.C_GOLD_B);
            addRing(ALDRIC_X, ALDRIC_Z, 3f, GameData.C_GOLD);
            return;
        }
        if (questProgress >= q.need) {
            int xpReward = Math.round(q.xp * xpMult);
            int goldReward = Math.max(1, Math.round(q.gold * goldMult));
            questIndex++;
            questActive = false;
            questProgress = 0;
            gold += goldReward;
            addItem("mikstura", 1);
            gainXp(xpReward);
            toast("Zadanie ukończone: " + q.title, "+" + xpReward + " XP · +" + goldReward + " złota · +1 mikstura", GameData.C_GREEN);
            addRing(x, z, 6f, GameData.C_GOLD_B);
            return;
        }
        toast("Zadanie: " + q.title, q.desc + "  (" + questProgress + "/" + q.need + ")", GameData.C_GOLD);
    }

    public String questTitle() {
        if (questIndex >= GameData.QUESTS.length) return "Wszystkie zadania ukończone";
        return GameData.QUESTS[questIndex].title;
    }

    public String questDesc() {
        if (questIndex >= GameData.QUESTS.length) return "Aetheria jest wolna. Zwiedzaj świat i rozwijaj bohatera.";
        return GameData.QUESTS[questIndex].desc;
    }

    public String questProgressText() {
        if (questIndex >= GameData.QUESTS.length) return "";
        GameData.QuestDef q = GameData.QUESTS[questIndex];
        if (!questActive) return "Porozmawiaj ze starcem Aldrikiem, aby przyjąć zadanie.";
        if (q.type == GameData.QUEST_TALK) return questProgress >= q.need ? "Wróć do Aldrika po nagrodę." : "Porozmawiaj z Aldrikiem.";
        return Math.min(questProgress, q.need) + " / " + q.need + (questProgress >= q.need ? " — wróć do Aldrika" : "");
    }

    // -----------------------------------------------------------------------
    // Panel administratora (tylko nick „Kuba”)
    // -----------------------------------------------------------------------
    public void cycleTime() { timeMode = (timeMode + 1) % 3; toast("Czas świata", TIME_NAMES[timeMode], GameData.C_GOLD); }
    public void cycleWeather() { weather = (weather + 1) % 3; toast("Pogoda", WEATHER_NAMES[weather], GameData.C_BLUE); }
    public void cycleXpMult() { xpMult = nextMult(xpMult); toast("Mnożnik doświadczenia", "x" + fmtMult(xpMult), GameData.C_XP); }
    public void cycleGoldMult() { goldMult = nextMult(goldMult); toast("Mnożnik złota", "x" + fmtMult(goldMult), GameData.C_GOLD); }
    private static float nextMult(float cur) {
        for (int i = 0; i < MULT_VALUES.length; i++) if (Math.abs(MULT_VALUES[i] - cur) < 0.01f) return MULT_VALUES[(i + 1) % MULT_VALUES.length];
        return 1f;
    }
    public static String fmtMult(float v) {
        if (Math.abs(v - Math.round(v)) < 0.01f) return String.valueOf(Math.round(v));
        return String.format(Locale.ROOT, "%.1f", v);
    }
    public void adminHeal() { hp = maxHp(); mp = maxMp(); dead = false; burst(x, z, 20, GameData.C_GREEN, 5f); toast("Admin", "Życie i mana odnowione.", GameData.C_GREEN); }
    public void adminAddXp() { gainXp(500); toast("Admin", "+500 doświadczenia.", GameData.C_XP); }
    public void adminSummonBoss() {
        for (Mob m : mobs) {
            if ("boss".equals(m.def.id)) {
                m.dead = false; m.hp = m.maxHp;
                m.x = x + 4f; m.z = z - 2f; m.homeX = m.x; m.homeZ = m.z;
                m.aggro = true; m.atkCd = 1.2f;
                addRing(m.x, m.z, 6f, GameData.C_DANGER);
                toast("Admin", "Cień Vorthraxa przyzwany!", GameData.C_DANGER);
                return;
            }
        }
    }
    public void adminTeleportHub() {
        x = HUB_X; z = HUB_Z + 4f; facing = -1.5708f;
        burst(x, z, 16, GameData.C_GOLD, 4f);
        toast("Admin", "Teleport na Wilczą Polanę.", GameData.C_GOLD);
    }
    public void adminTeleportZone(int zi) {
        GameData.ZoneDef zn = GameData.ZONES[Math.max(0, Math.min(GameData.ZONES.length - 1, zi))];
        x = zn.x; z = zn.z + 3f;
        target = null;
        burst(x, z, 18, zn.accent, 5f);
        toast("Admin", "Teleport: " + zn.name, zn.accent);
    }

    public void toast(String title, String sub, int color) {
        if (listener != null) listener.onToast(title, sub, color);
    }

    public String playTimeText() {
        int total = (int) playSeconds;
        int h = total / 3600, m = (total % 3600) / 60;
        return h > 0 ? (h + " godz. " + m + " min") : (m + " min " + (total % 60) + " s");
    }
}
