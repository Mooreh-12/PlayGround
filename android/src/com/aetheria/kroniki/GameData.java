package com.aetheria.kroniki;

/**
 * Kroniki Aetherii — dane świata, klas, potworów, stref, przedmiotów i zadań.
 * Wszystko jest zaszyte w kodzie aplikacji — gra nie wymaga internetu ani przeglądarki.
 */
public final class GameData {
    private GameData() {}

    public static final float WORLD_CX = 0f;
    public static final float WORLD_CZ = -18f;
    public static final float WORLD_R = 88f;

    public static final int C_BG = 0xFF0D1017;
    public static final int C_PANEL = 0xE6121722;
    public static final int C_PANEL_2 = 0xF21A2030;
    public static final int C_GOLD = 0xFFE6C375;
    public static final int C_GOLD_B = 0xFFFFE4A6;
    public static final int C_GOLD_D = 0xFF9A7D45;
    public static final int C_TEXT = 0xFFEFE7D6;
    public static final int C_MUTED = 0xFFA9A08E;
    public static final int C_FAINT = 0xFF7F7869;
    public static final int C_HP = 0xFFDC4C48;
    public static final int C_MP = 0xFF3F7AE0;
    public static final int C_XP = 0xFFE7B94C;
    public static final int C_GREEN = 0xFF7ED36C;
    public static final int C_DANGER = 0xFFFF6B5E;
    public static final int C_PURPLE = 0xFFA98BFF;
    public static final int C_BLUE = 0xFF69B9FF;

    // =======================================================================
    // Klasy bohaterów
    // =======================================================================
    public static final class ClassDef {
        public final String id, name, title, desc, skill1, skill2, skill3;
        public final int color, kind, hp, mp, atk;
        public final float range, healPct;

        ClassDef(String id, String name, String title, String desc, int color, int kind,
                 int hp, int mp, int atk, float range, float healPct,
                 String skill1, String skill2, String skill3) {
            this.id = id; this.name = name; this.title = title; this.desc = desc;
            this.color = color; this.kind = kind; this.hp = hp; this.mp = mp; this.atk = atk;
            this.range = range; this.healPct = healPct;
            this.skill1 = skill1; this.skill2 = skill2; this.skill3 = skill3;
        }
    }

    public static final ClassDef[] CLASSES = {
        new ClassDef("warrior", "Wojownik", "Strażnik Polany",
                "Bliski zasięg, stal i wierny miecz. Wytrzyma najwięcej ciosów.",
                0xFFE05A4F, 0, 155, 45, 16, 3.6f, 0.28f,
                "Potężny Cios", "Wir Ostrzy", "Zew Krwi"),
        new ClassDef("archer", "Łucznik", "Cień Lasu",
                "Zabójczy z dystansu. Szybkie strzały i śmiertelna precyzja.",
                0xFF7ED36C, 1, 112, 65, 14, 9.0f, 0.22f,
                "Przebijający Strzał", "Salwa Strzał", "Wdzięk Natury"),
        new ClassDef("mage", "Mag", "Uczeń Aetherii",
                "Potęga żywiołów z oddali. Kruchy, lecz miażdżący zaklęciami.",
                0xFF69A8FF, 2, 96, 100, 19, 8.6f, 0.25f,
                "Kula Ognia", "Burza Lodu", "Bariera Many"),
        new ClassDef("priest", "Kapłan", "Głos Światła",
                "Sługa światłości — leczy rany i razi wrogów świętą mocą.",
                0xFFFFD77A, 3, 126, 95, 12, 7.8f, 0.45f,
                "Święty Grom", "Krąg Światła", "Błogosławieństwo"),
    };

    public static ClassDef classById(String id) {
        for (ClassDef c : CLASSES) if (c.id.equals(id)) return c;
        return CLASSES[0];
    }

    // =======================================================================
    // Strefy świata
    // =======================================================================
    public static final class ZoneDef {
        public final String name, sub;
        public final float x, z;
        public final int ground1, ground2, accent;
        public final boolean safe, water;
        public final String[] mobs;
        public final int mobCount;

        ZoneDef(String name, String sub, float x, float z, int ground1, int ground2, int accent,
                boolean safe, boolean water, int mobCount, String... mobs) {
            this.name = name; this.sub = sub; this.x = x; this.z = z;
            this.ground1 = ground1; this.ground2 = ground2; this.accent = accent;
            this.safe = safe; this.water = water; this.mobCount = mobCount; this.mobs = mobs;
        }
    }

    public static final ZoneDef[] ZONES = {
        new ZoneDef("Wilcza Polana", "Ostoja podróżników", 0, -18,
                0xFF2E4A2B, 0xFF3E6236, 0xFF8FBF6A, true, false, 0),
        new ZoneDef("Las Cieni", "Wilki czają się w mroku", -46, -34,
                0xFF1F3324, 0xFF2B4A31, 0xFF6C9A58, false, false, 11, "wolf", "wolf", "boar", "metin"),
        new ZoneDef("Jezioro Mgieł", "Srebrzysta toń i gęsta mgła", 40, -48,
                0xFF1E3B42, 0xFF2C5A63, 0xFF7FD0E0, false, true, 9, "goblin", "bog", "metin"),
        new ZoneDef("Bagno Milczenia", "Mgławce i zielone opary", 50, 4,
                0xFF2E3524, 0xFF434B2D, 0xFF9BB85D, false, false, 10, "bog", "bog", "goblin", "metin"),
        new ZoneDef("Ruiny Aldaris", "Zapomniane miasto królów", -48, 16,
                0xFF4A4331, 0xFF635A42, 0xFFD8B878, false, false, 10, "skeleton", "skeleton", "golem", "metin"),
        new ZoneDef("Góry Vorthraxa", "Szczyt skuty lodem", -4, 48,
                0xFF3A3F4A, 0xFF565E6B, 0xFFB8C4D8, false, false, 10, "golem", "wraith", "metin"),
        new ZoneDef("Pustka Popiołów", "Siedziba Cienia Vorthraxa", 40, 52,
                0xFF3B2A28, 0xFF573631, 0xFFFF8A5C, false, false, 9, "wraith", "skeleton", "boss"),
        new ZoneDef("Przełęcz Upiorów", "Zimny wiatr i zjawy", -32, -68,
                0xFF2B2B3F, 0xFF3C3B58, 0xFF9B8CFF, false, false, 9, "wraith", "goblin", "metin"),
    };

    public static ZoneDef zoneAt(float x, float z) {
        ZoneDef best = ZONES[0];
        float bestD = Float.MAX_VALUE;
        for (ZoneDef zn : ZONES) {
            float dx = x - zn.x, dz = z - zn.z;
            float d = dx * dx + dz * dz;
            if (d < bestD) { bestD = d; best = zn; }
        }
        return best;
    }

    public static int zoneIndex(ZoneDef zn) {
        for (int i = 0; i < ZONES.length; i++) if (ZONES[i] == zn) return i;
        return 0;
    }

    // =======================================================================
    // Potwory
    // =======================================================================
    public static final class MobDef {
        public final String id, name;
        public final int kind, level, hp, atk, xp, gold, color;
        public final float speed, radius;

        MobDef(String id, String name, int kind, int level, int hp, int atk, int xp, int gold,
               float speed, float radius, int color) {
            this.id = id; this.name = name; this.kind = kind; this.level = level;
            this.hp = hp; this.atk = atk; this.xp = xp; this.gold = gold;
            this.speed = speed; this.radius = radius; this.color = color;
        }
    }

    public static final MobDef WOLF = new MobDef("wolf", "Wilk Cienia", 0, 1, 42, 5, 20, 4, 5.4f, 1.15f, 0xFF7D8590);
    public static final MobDef BOAR = new MobDef("boar", "Dzik Kłapouch", 1, 2, 68, 8, 32, 7, 4.8f, 1.25f, 0xFF7A5236);
    public static final MobDef GOBLIN = new MobDef("goblin", "Goblin Zwiadowca", 2, 4, 90, 11, 46, 10, 5.2f, 1.05f, 0xFF6FA24B);
    public static final MobDef SKELETON = new MobDef("skeleton", "Szkielet Strażnik", 3, 6, 130, 15, 68, 15, 4.6f, 1.15f, 0xFFD9D3C2);
    public static final MobDef BOG = new MobDef("bog", "Bagienny Pływak", 4, 7, 150, 16, 80, 17, 4.2f, 1.2f, 0xFF5E8C6A);
    public static final MobDef WRAITH = new MobDef("wraith", "Zjawa Przełęczy", 5, 9, 185, 20, 105, 22, 5.8f, 1.15f, 0xFF8C79D6);
    public static final MobDef GOLEM = new MobDef("golem", "Kamienny Kolos", 6, 11, 250, 24, 140, 30, 3.2f, 1.45f, 0xFF9A9589);
    public static final MobDef BOSS = new MobDef("boss", "Cień Vorthraxa", 7, 15, 620, 32, 560, 170, 4.4f, 1.9f, 0xFFB33A32);
    public static final MobDef METIN = new MobDef("metin", "Kamień Metin", 8, 5, 210, 0, 110, 26, 0f, 1.35f, 0xFF7E8796);

    public static final MobDef[] MOB_DEFS = { WOLF, BOAR, GOBLIN, SKELETON, BOG, WRAITH, GOLEM, BOSS, METIN };

    public static MobDef mobById(String id) {
        for (MobDef m : MOB_DEFS) if (m.id.equals(id)) return m;
        return WOLF;
    }

    // =======================================================================
    // Przedmioty
    // =======================================================================
    public static final class ItemDef {
        public final String id, name, desc;
        public final int color;
        public final boolean fish;
        ItemDef(String id, String name, String desc, int color, boolean fish) {
            this.id = id; this.name = name; this.desc = desc; this.color = color; this.fish = fish;
        }
    }

    public static final ItemDef[] ITEMS = {
        new ItemDef("pstrąg", "Pstrąg Aetherii", "Srebrzysta ryba z Jeziora Mgieł.", 0xFF7FD0E0, true),
        new ItemDef("sum", "Sum z Głębin", "Wielki, tłusty sum — marzenie każdego wędkarza.", 0xFF69A8FF, true),
        new ItemDef("skarpeta", "Stara Skarpeta", "Morze wyrzuciło... skarpetę. Pachnie przygodą.", 0xFF9A9589, true),
        new ItemDef("skóra", "Wilcza Skóra", "Cenny łup z Lasu Cieni.", 0xFFB8A48A, false),
        new ItemDef("kość", "Kość Szkieletu", "Drży jeszcze resztką mrocznej magii.", 0xFFD9D3C2, false),
        new ItemDef("esencja", "Esencja Metin", "Krystalizowana moc kamienia.", 0xFF9B8CFF, false),
        new ItemDef("mikstura", "Mikstura Życia", "Przywraca 40% zdrowia.", 0xFFDC4C48, false),
    };

    public static ItemDef itemById(String id) {
        for (ItemDef it : ITEMS) if (it.id.equals(id)) return it;
        return ITEMS[0];
    }

    // =======================================================================
    // Zadania
    // =======================================================================
    public static final int QUEST_TALK = 0, QUEST_KILL = 1, QUEST_FISH = 2;

    public static final class QuestDef {
        public final String title, desc, target;
        public final int type, need, xp, gold;
        QuestDef(String title, String desc, int type, String target, int need, int xp, int gold) {
            this.title = title; this.desc = desc; this.type = type; this.target = target;
            this.need = need; this.xp = xp; this.gold = gold;
        }
    }

    public static final QuestDef[] QUESTS = {
        new QuestDef("Przebudzenie", "Porozmawiaj ze starcem Aldrikiem na Wilczej Polanie.", QUEST_TALK, "aldric", 1, 40, 20),
        new QuestDef("Wilki u wrót", "Pokonaj 5 wilków w Lesie Cieni (na północnym zachodzie).", QUEST_KILL, "wolf", 5, 90, 35),
        new QuestDef("Kłapouchy problem", "Pokonaj 4 dziki w Lesie Cieni.", QUEST_KILL, "boar", 4, 140, 50),
        new QuestDef("Rybacka dola", "Złów 2 ryby nad Jeziorem Mgieł (na północnym wschodzie).", QUEST_FISH, "fish", 2, 200, 60),
        new QuestDef("Zielonoskórzy", "Pokonaj 5 goblinów w okolicach Jeziora Mgieł lub Bagna.", QUEST_KILL, "goblin", 5, 260, 85),
        new QuestDef("Ruiny Aldaris", "Pokonaj 5 szkieletów w Ruinach Aldaris.", QUEST_KILL, "skeleton", 5, 360, 120),
        new QuestDef("Bagno Milczenia", "Pokonaj 4 bagienne pływaki na Bagnie Milczenia.", QUEST_KILL, "bog", 4, 480, 160),
        new QuestDef("Cień Vorthraxa", "Pokonaj Cień Vorthraxa w Pustce Popiołów.", QUEST_KILL, "boss", 1, 1200, 450),
    };

    // =======================================================================
    // Pomocnicze obliczenia progresji
    // =======================================================================
    public static int xpToNext(int level) {
        return 80 + (level - 1) * 75 + (level - 1) * (level - 1) * 12;
    }

    public static String zoneSubtitleFor(int zoneIndex) {
        return ZONES[Math.max(0, Math.min(ZONES.length - 1, zoneIndex))].sub;
    }
}
