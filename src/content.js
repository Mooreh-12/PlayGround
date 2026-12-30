// ─────────────────────────────────────────────────────────────
//  PUSZKOMAT 100 000 000 — treść gry: fabuła, moce, zlecenia, trofea
//  Wszystko po polsku, bez zależności od DOM i Three.js.
// ─────────────────────────────────────────────────────────────
import {
  TOTAL_CANS, GEAR_KEYS, RELIC_KEYS, roundMoney, applyXp, formatInt, formatMoneyCompact,
} from './config.js';
import {
  localizeFields, getLocalizedDialogue, formatQuestDesc, formatChapterReq,
} from './i18n.js';

// ── Moce specjalne ──────────────────────────────────────────
// Odblokowywane przez fabułę (rozdziały). Odnowienie skalują ulepszenia/sprzęt/skille.
export const POWERS = [
  {
    id: 'magnetStorm', name: 'Burza magnetyczna', short: 'Burza', icon: 'magnet', tone: 'cyan',
    cooldown: 42, duration: 10,
    desc: 'Na 10 s magnes szaleje: zasięg ×3,2 i tempo wciągania ×2,2.',
    fx: { radiusMult: 3.2, pickupMult: 2.2 },
  },
  {
    id: 'goldRush', name: 'Gorączka złota', short: 'Złoto', icon: 'star', tone: 'yellow',
    cooldown: 75, duration: 12,
    desc: 'Na 12 s szansa na złotą puszkę +18 pkt proc., a zwroty są warte +35%.',
    fx: { goldAdd: 0.18, valueMult: 1.35 },
  },
  {
    id: 'express', name: 'Ekspres ZWROTPOL', short: 'Ekspres', icon: 'recycle', tone: 'green',
    cooldown: 65, duration: 0,
    desc: 'Natychmiast oddaje całą torbę do kaucjomatu z bonusem +50% wartości.',
    fx: { instantMult: 1.5 },
  },
  {
    id: 'pigeonBlitz', name: 'Desant gołębi', short: 'Desant', icon: 'bird', tone: 'pink',
    cooldown: 110, duration: 14,
    desc: 'Na 14 s gołębie pracują 4× szybciej.',
    fx: { autoMult: 4 },
  },
  {
    id: 'tornado', name: 'Tornado puszek', short: 'Tornado', icon: 'wind', tone: 'cyan',
    cooldown: 95, duration: 9,
    desc: 'Na 9 s magnes wciąga wszystko w promieniu ×4,2 i tempie ×3,4.',
    fx: { radiusMult: 4.2, pickupMult: 3.4 },
  },
  {
    id: 'festyn', name: 'Festyn osiedlowy', short: 'Festyn', icon: 'flame', tone: 'orange',
    cooldown: 140, duration: 16,
    desc: 'Na 16 s zwroty są warte +80%, szansa na złoto +12 pkt proc., a gołębie pędzą 3× szybciej.',
    fx: { valueMult: 1.8, goldAdd: 0.12, autoMult: 3 },
  },
  {
    id: 'licytacja', name: 'Wielka licytacja', short: 'Aukcja', icon: 'tag', tone: 'yellow',
    cooldown: 130, duration: 0,
    desc: 'Natychmiast sprzedaje plecak i cały wózek z bonusem +110% wartości.',
    fx: { instantMult: 2.1, instantCart: true },
  },
  {
    id: 'korona', name: 'Korona placu', short: 'Korona', icon: 'crown', tone: 'yellow',
    cooldown: 180, duration: 15,
    desc: 'Na 15 s gołębie pracują 10× szybciej, zwroty są warte +100%, a szansa na złoto +20 pkt proc.',
    fx: { autoMult: 10, valueMult: 2, goldAdd: 0.2 },
  },
];

POWERS.forEach((def) => localizeFields(def, 'powers', def.id, ['name', 'short', 'desc']));

export const POWER_MAP = Object.fromEntries(POWERS.map((p) => [p.id, p]));
export const POWER_KEYS = POWERS.map((p) => p.id);

export function powerUnlocked(state, id) {
  return Array.isArray(state.powers) && state.powers.includes(id);
}

// ── Fabuła: 8 rozdziałów „Kroniki Placu” ────────────────────
// state.story.chapter = liczba ukończonych rozdziałów (0..8).
export const STORY_CHAPTERS = [
  {
    id: 'nowaZmiana', title: 'Nowa zmiana', subtitle: 'Pierwsza kładka na placu', icon: 'recycle', tone: 'green',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 25);
      return { current: cur, target: 25, text: `Oddaj pierwsze 25 sztuk do kaucjomatu (${formatInt(cur)}/25)`, done: (s.stats.totalDelivered || 0) >= 25 };
    },
    reward: { money: 80, sp: 1, unlockPower: 'magnetStorm' },
    dialogue: [
      { who: 'Narrator', text: 'Osiedle Złomowa 7. Na placu od lat leży sterta, o której mówią wszyscy — podobno 100 milionów puszek i butelek.' },
      { who: 'Pan Heniek', text: 'Nowy? To masz szczotkę, torbę i magnes. Zbierasz, wrzucasz do ZWROTPOL MEGA i masz na kebab. Proste jak kaucja.' },
      { who: 'Ty', text: 'Cała ta sterta jest moja? No to zaczynamy. Najpierw te 25 sztuk na rozgrzewkę.' },
      { who: 'Pan Heniek', text: 'Tylko nie wpadnij w szał — jak zaczniesz sprzątać, to pół osiedla przyjdzie z puszkami. I z gołębiami.' },
    ],
  },
  {
    id: 'kaucjaPodBlokiem', title: 'Kaucja pod blokiem', subtitle: 'Sąsiedzi już liczą', icon: 'tag', tone: 'yellow',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 150);
      const lvlOk = s.level >= 3;
      return {
        current: cur, target: 150,
        text: `Oddaj 150 szt. (${formatInt(cur)}/150) i zdobądź poziom 3 (masz ${s.level})`,
        done: (s.stats.totalDelivered || 0) >= 150 && lvlOk,
      };
    },
    reward: { money: 400, sp: 1, unlockPower: 'goldRush' },
    dialogue: [
      { who: 'Babcia Halina', text: 'Halina, drugie piętro. Widzę przez lornetkę, że zbierasz puszki. Wszystkie. Co do jednej.' },
      { who: 'Ty', text: 'Dzień dobry! Kaucjomat płaci, więc zbieram. A co, przeszkadzam?' },
      { who: 'Babcia Halina', text: 'Przeszkadzasz? Ja tu od dwudziestu lat zbieram butelki! Ale skoro masz magnes, to pokażę Ci sekret: złote puszki świecą w słońcu.' },
      { who: 'Pan Heniek', text: 'Babcia Halina zdradza tajemnice placu? To ja dorzucam swój stary wykrywacz. Tylko nie mów, że dałem za darmo.' },
    ],
  },
  {
    id: 'konkurent', title: 'Konkurent z drugiej klatki', subtitle: 'Sęp wchodzi do gry', icon: 'contract', tone: 'orange',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 2000);
      const birds = (s.levels?.auto || 0) >= 1;
      return {
        current: cur, target: 2000,
        text: `Oddaj 2 000 szt. (${formatInt(cur)}/2000) i zatrudnij gołębie (poziom 1)`,
        done: (s.stats.totalDelivered || 0) >= 2000 && birds,
      };
    },
    reward: { money: 3000, sp: 1, unlockPower: 'express' },
    dialogue: [
      { who: 'Sęp', text: 'No proszę, proszę. Nowy złomiarz. Myślisz, że magnes i plecak wystarczą? Ja mam wtyki w każdym kaucjomacie na osiedlu.' },
      { who: 'Ty', text: 'A ja mam gołębie. Wylatują, zbierają, wracają. Nie narzekają i nie biorą urlopu.' },
      { who: 'Sęp', text: 'Gołębie? Ha! Zobaczymy, kto pierwszy opróżni stertę. Proponuję zakład: przegrany oddaje swoją stawkę za kaucję.' },
      { who: 'Babcia Halina', text: 'Uważaj na niego, młody. Sęp zawsze coś kombinuje. Ale mam dla Ciebie dobrą radę: w kaucjomacie jest tryb ekspresowy.' },
    ],
  },
  {
    id: 'golebiSpisek', title: 'Gołębi spisek', subtitle: 'Ptasia mafia ma plan', icon: 'bird', tone: 'pink',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 15000);
      const lvlOk = s.level >= 8;
      return {
        current: cur, target: 15000,
        text: `Oddaj 15 000 szt. (${formatInt(cur)}/15000) i zdobądź poziom 8 (masz ${s.level})`,
        done: (s.stats.totalDelivered || 0) >= 15000 && lvlOk,
      };
    },
    reward: { money: 25000, sp: 2, unlockPower: 'pigeonBlitz' },
    dialogue: [
      { who: 'Narrator', text: 'Wieczorem na placu ląduje kilkadziesiąt gołębi. Mają ze sobą małe karteczki i bardzo poważne miny.' },
      { who: 'Gołąb Przewodniczący', text: 'Słuchaj, człowieku. Pracujemy na etacie, ale żądamy lepszych warunków. Konkretnie: więcej okruszków i mniej kota.' },
      { who: 'Ty', text: 'Kota nie mam. Ale mogę zorganizować desant na stertę. Wszystkie naraz. Zrobi się miejsce.' },
      { who: 'Sęp', text: 'Desant gołębi?! To... to nie fair! Ja mam tylko jednego kuriera na rowerze!' },
    ],
  },
  {
    id: 'zlotaSterta', title: 'Złota sterta', subtitle: 'Gorączka złota na Złomowej', icon: 'star', tone: 'yellow',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 200000);
      const lvlOk = s.level >= 15;
      return {
        current: cur, target: 200000,
        text: `Oddaj 200 000 szt. (${formatInt(cur)}/200000) i zdobądź poziom 15 (masz ${s.level})`,
        done: (s.stats.totalDelivered || 0) >= 200000 && lvlOk,
      };
    },
    reward: { money: 200000, sp: 2 },
    dialogue: [
      { who: 'Babcia Halina', text: 'Młody! Cała sterta świeci! To nie są zwykłe puszki — w środku jest złota żyła!' },
      { who: 'Ty', text: 'Złote puszki są warte dziesięć razy więcej. Trzeba tylko wiedzieć, gdzie patrzeć.' },
      { who: 'Pan Heniek', text: 'Ja mam wykrywacz z PRL-u. Na puszkach po kompocie piszczy jak oszalały. Bierz, przyda się.' },
      { who: 'Sęp', text: 'Tylko nie zapomnij, że plac ma tylko jednego właściciela... i niedługo będzie nim ZWROTPOL.' },
    ],
  },
  {
    id: 'wielkaPrzeprowadzka', title: 'Wielka przeprowadzka', subtitle: 'Kaucjomat ledwo wyrabia', icon: 'recycle', tone: 'green',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 2000000);
      const lvlOk = s.level >= 25;
      return {
        current: cur, target: 2000000,
        text: `Oddaj 2 000 000 szt. (${formatInt(cur)}/2000000) i zdobądź poziom 25 (masz ${s.level})`,
        done: (s.stats.totalDelivered || 0) >= 2000000 && lvlOk,
      };
    },
    reward: { money: 1500000, sp: 3 },
    dialogue: [
      { who: 'Prezes ZWROTPOL', text: 'Dzień dobry. Prezes Zarządu ZWROTPOL. Podobno pan opróżnia nasz plac szybciej, niż nasz kaucjomat nadąża przyjmować.' },
      { who: 'Ty', text: 'To nie plac, to moja sterta. A kaucjomat faktycznie mógłby być szybszy.' },
      { who: 'Prezes ZWROTPOL', text: 'Wobec tego proponuję umowę. Dostanie pan lepsze stawki, a my... no cóż, zyskamy wizerunek. I trochę puszek na wystawę.' },
      { who: 'Sęp', text: 'Prezesie! A co ze mną?! Obiecywał pan kontrakt!' },
    ],
  },
  {
    id: 'wojnaOPlac', title: 'Wojna o plac', subtitle: 'Kto zostanie królem złomu?', icon: 'flame', tone: 'orange',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 25000000);
      const lvlOk = s.level >= 40;
      return {
        current: cur, target: 25000000,
        text: `Oddaj 25 000 000 szt. (${formatInt(cur)}/25000000) i zdobądź poziom 40 (masz ${s.level})`,
        done: (s.stats.totalDelivered || 0) >= 25000000 && lvlOk,
      };
    },
    reward: { money: 10000000, sp: 4 },
    dialogue: [
      { who: 'Sęp', text: 'Dobra, dość tego. Robimy pojedynek: kto w ciągu doby zbierze więcej, zostaje na placu. Przegrany znika z osiedla.' },
      { who: 'Ty', text: 'W porządku. Tylko uprzedzam: moje gołębie nie znają słowa „przerwa”.' },
      { who: 'Pan Heniek', text: 'A ja będę sędzią. I kibicem. I dostawcą kawy. Trzymam za Ciebie kciuki, młody!' },
      { who: 'Babcia Halina', text: 'Ja też patrzę z balkonu. Jak Sęp oszuka, to zrzucę na niego wiadro wody. Już ja go znam.' },
    ],
  },
  {
    id: 'muzeumZlotu', title: 'Muzeum Złomu', subtitle: 'Skarbiec pamiątek z dostaw', icon: 'book', tone: 'cyan',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 28000000);
      const relics = Math.min((s.relics || []).length, 3);
      const lvlOk = s.level >= 42;
      return {
        current: cur, target: 28000000,
        text: `Oddaj 28 000 000 szt. (${formatInt(cur)}/28000000), zdobądź poziom 42 (masz ${s.level}) i znajdź 3 pamiątki (${relics}/3)`,
        done: (s.stats.totalDelivered || 0) >= 28000000 && lvlOk && (s.relics || []).length >= 3,
      };
    },
    reward: { money: 8000000, sp: 2, unlockPower: 'tornado' },
    dialogue: [
      { who: 'Babcia Halina', text: 'Młody, widzę, że zbierasz nie tylko puszki. W skrzynkach dostawczych są prawdziwe skarby z osiedla!' },
      { who: 'Ty', text: 'Kapsle, klucze, stare radio... Założyłem Muzeum Złomu. Będzie gdzie je pokazać.' },
      { who: 'Pan Heniek', text: 'To ja dorzucę gablotę z magazynu. I wiatrak, żeby kurz nie osiadał na eksponatach.' },
      { who: 'Babcia Halina', text: 'A ja przyniosę lornetkę. Każdy eksponat trzeba obejrzeć z bliska. I z drugiego piętra.' },
    ],
  },
  {
    id: 'nocnaZmiana', title: 'Nocna zmiana', subtitle: 'Gdy plac nie śpi', icon: 'clock', tone: 'cyan',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 32000000);
      const lvlOk = s.level >= 46;
      const cratesOk = (s.stats.cratesOpened || 0) >= 20;
      return {
        current: cur, target: 32000000,
        text: `Oddaj 32 000 000 szt. (${formatInt(cur)}/32000000), zdobądź poziom 46 (masz ${s.level}) i odbierz 20 skrzynek (masz ${formatInt(s.stats.cratesOpened || 0)})`,
        done: (s.stats.totalDelivered || 0) >= 32000000 && lvlOk && cratesOk,
      };
    },
    reward: { money: 12000000, sp: 3, unlockPower: 'festyn' },
    dialogue: [
      { who: 'Narrator', text: 'Nad osiedlem zapalają się latarnie. Na placu ktoś rozstawia stragany, a zapach kiełbasy miesza się z wonią puszek.' },
      { who: 'Pan Heniek', text: 'Nocna zmiana to najlepszy czas na festyn! Ludzie wracają z pracy, a ty masz gotowy towar.' },
      { who: 'Sęp', text: 'Festyn? Beze mnie? Ja tu organizuję wszystko od lat! No dobrze, wezmę udział... jako ochrona.' },
      { who: 'Ty', text: 'Niech będzie. Wystawiamy puszkę na licytację i sprawdzamy, kto wytrzyma do rana.' },
    ],
  },
  {
    id: 'wielkaAukcja', title: 'Wielka aukcja', subtitle: 'Kto da więcej za legendarny kapsel?', icon: 'tag', tone: 'yellow',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), 45000000);
      const relicsOk = (s.relics || []).length >= 6;
      const lvlOk = s.level >= 50;
      return {
        current: cur, target: 45000000,
        text: `Oddaj 45 000 000 szt. (${formatInt(cur)}/45000000), zdobądź poziom 50 (masz ${s.level}) i zebranych 6 pamiątek (masz ${(s.relics || []).length})`,
        done: (s.stats.totalDelivered || 0) >= 45000000 && lvlOk && relicsOk,
      };
    },
    reward: { money: 20000000, sp: 3, unlockPower: 'licytacja' },
    dialogue: [
      { who: 'Prezes ZWROTPOL', text: 'Dzień dobry. W imieniu zarządu chciałbym zorganizować aukcję charytatywną. Na licytację trafi pańska kolekcja.' },
      { who: 'Ty', text: 'Moja kolekcja? Chyba nie wszystkie eksponaty... A zresztą, licytujmy. Ale stawkę zaczynamy od miliona.' },
      { who: 'Babcia Halina', text: 'Milion?! Ja za kapsel po oranżadzie dam dwa! I wiadro ogórków w bonusie.' },
      { who: 'Sęp', text: 'A ja mam znajomych kolekcjonerów. Zobaczymy, czyj portfel jest grubszy!' },
    ],
  },
  {
    id: 'krolPuszek', title: 'Król puszek', subtitle: 'Plac należy do Ciebie', icon: 'crown', tone: 'yellow',
    req: (s, st) => {
      const cur = Math.min((s.stats.totalDelivered || 0), TOTAL_CANS);
      return {
        current: cur, target: TOTAL_CANS,
        text: `Opróżnij całą stertę — oddaj 100 000 000 szt. (${formatInt(cur)}/100 000 000)`,
        done: (s.stats.totalDelivered || 0) >= TOTAL_CANS && s.remaining <= 0,
      };
    },
    reward: { money: 50000000, sp: 5, unlockPower: 'korona' },
    dialogue: [
      { who: 'Narrator', text: 'Ostatnia puszka ląduje w kaucjomacie. Plac jest czysty pierwszy raz od czterdziestu lat.' },
      { who: 'Pan Heniek', text: 'No i po robocie. Kto by pomyślał, że ktoś tyle wytrzyma. Dostaniesz klucze do magazynku i do kaucjomatu.' },
      { who: 'Babcia Halina', text: 'Widziałam z balkonu! Całe 100 milionów! Chyba muszę kupić większą lornetkę na przyszłość.' },
      { who: 'Prezes ZWROTPOL', text: 'Gratulacje. Zostaje pan honorowym prezesem placu. Pensja? W puszkach, oczywiście.' },
      { who: 'Ty', text: 'Król puszek melduje się na posterunku. A teraz... może jeszcze jedna zmiana?' },
    ],
  },
];

STORY_CHAPTERS.forEach((def) => {
  const id = def.id;
  const baseReq = def.req;
  const baseDialogue = def.dialogue || [];
  localizeFields(def, 'story', id, ['title', 'subtitle']);
  def.req = (s, st) => {
    const info = baseReq(s, st);
    if (!info) return info;
    const text = formatChapterReq(id, info, s);
    return text ? { ...info, text } : info;
  };
  Object.defineProperty(def, 'dialogue', {
    configurable: true,
    enumerable: true,
    get() {
      return getLocalizedDialogue(id, baseDialogue);
    },
  });
});

export const STORY_LENGTH = STORY_CHAPTERS.length;

// ── Zlecenia (automatycznie przyjmowane) ────────────────────
const QUEST_ROTATION = [
  'deliver', 'bottles', 'earn', 'cans', 'power', 'deliver', 'gold', 'trips',
  'tool', 'cart', 'cans', 'earn', 'upgrade', 'bottles', 'crate', 'gear',
  'relic', 'spend', 'deliver', 'gold', 'earn', 'tool',
];

function niceTarget(n) {
  const x = Math.max(1, Math.ceil(n));
  if (x <= 20) return x;
  const mag = Math.pow(10, Math.max(1, Math.floor(Math.log10(x)) - 1));
  return Math.ceil(x / mag) * mag;
}

function capToRemaining(target, state) {
  return Math.max(1, Math.min(target, Math.max(1, state.remaining)));
}

function questReward(stats, money, xp) {
  const mult = stats.questRewardMult || 1;
  return { money: roundMoney(Math.max(5, money) * mult), xp: Math.max(1, Math.round(xp)) };
}

export const QUEST_TEMPLATES = [
  {
    id: 'deliver', title: 'Zwrot na kaucję', icon: 'recycle', tone: 'green', event: 'deliver',
    desc: (t) => `Oddaj ${formatInt(t)} puszek i butelek do kaucjomatu`,
    target: (s) => capToRemaining(niceTarget(Math.max(25, ((s.stats.totalDelivered || 0) + 20) * 0.05)), s),
    reward: (s, st, t) => questReward(st, t * st.avgValue * 0.55, t * st.avgXp * 0.35),
  },
  {
    id: 'cans', title: 'Puszki na wagę', icon: 'pile', tone: 'orange', event: 'can',
    desc: (t) => `Oddaj ${formatInt(t)} zwykłych puszek (bez złotych)`,
    target: (s) => capToRemaining(niceTarget(Math.max(20, ((s.stats.cansDelivered || 0) + 10) * 0.04)), s),
    reward: (s, st, t) => questReward(st, t * st.avgValue * 0.5, t * st.avgXp * 0.32),
  },
  {
    id: 'bottles', title: 'Butelkowy biznes', icon: 'bottle', tone: 'green', event: 'bottle',
    desc: (t) => `Oddaj ${formatInt(t)} butelek — są warte 1,6× więcej niż puszki`,
    target: (s) => capToRemaining(niceTarget(Math.max(6, ((s.stats.bottlesDelivered || 0) + 5) * 0.08 + 4)), s),
    reward: (s, st, t) => questReward(st, t * st.bottleValue * 0.55, t * st.avgXp * 0.4),
  },
  {
    id: 'gold', title: 'Polowanie na złoto', icon: 'star', tone: 'yellow', event: 'gold',
    desc: (t) => `Oddaj ${formatInt(t)} złotych puszek — każda jest warta 10× więcej`,
    target: (s) => capToRemaining(niceTarget(Math.max(1, ((s.stats.goldDelivered || 0) + 2) * 0.05)), s),
    reward: (s, st, t) => questReward(st, t * st.canValue * st.goldMultiplier * 0.35, t * st.xpGold * 0.35),
  },
  {
    id: 'earn', title: 'Utarg dnia', icon: 'coin', tone: 'yellow', event: 'earn',
    desc: (t) => `Zarób ${formatMoneyCompact(t)} na zwrotach i zleceniach`,
    target: (s) => niceTarget(Math.max(25, ((s.stats.lifetimeEarned || 0) + 20) * 0.05)),
    reward: (s, st, t) => {
      const eq = t / Math.max(0.5, st.avgValue);
      return questReward(st, t * 0.35, eq * st.avgXp * 0.22);
    },
  },
  {
    id: 'trips', title: 'Zrzuty na taśmę', icon: 'backpack', tone: 'cyan', event: 'trip',
    desc: (t) => `Zrób ${formatInt(t)} zrzutów do kaucjomatu lub wyślij dron`,
    target: (s) => niceTarget(Math.max(2, ((s.stats.trips || 0) + 3) * 0.06 + 1)),
    reward: (s, st, t) => {
      const cap = st.capacity || 25;
      return questReward(st, t * cap * st.avgValue * 0.22, t * cap * st.avgXp * 0.12);
    },
  },
  {
    id: 'power', title: 'Moc w akcji', icon: 'bolt', tone: 'orange', event: 'power',
    desc: (t) => `Użyj ${formatInt(t)} razy dowolnej mocy specjalnej`,
    target: (s) => Math.max(2, Math.min(6, 2 + Math.floor((s.stats.powerUses || 0) / 15))),
    reward: (s, st, t) => {
      const cap = st.capacity || 25;
      return questReward(st, Math.max(45, (st.avgValue * cap * 0.8 + st.autoIncome * 8)) * t * 0.5, Math.max(40, st.avgXp * cap * 0.4) * t * 0.5);
    },
  },
  {
    id: 'upgrade', title: 'Inwestycja w sprzęt', icon: 'wrench', tone: 'cyan', event: 'upgrade',
    desc: (t) => `Kup ${formatInt(t)} poziomy dowolnych ulepszeń`,
    target: (s) => Math.max(2, Math.min(8, 2 + Math.floor((s.stats.upgradesBought || 0) / 40))),
    reward: (s, st, t) => {
      const cap = st.capacity || 25;
      return questReward(st, Math.max(70, st.avgValue * cap * 1.2) * t * 0.5, Math.max(45, st.avgXp * cap * 0.5) * t * 0.5);
    },
  },
  {
    id: 'crate', title: 'Dostawa na plac', icon: 'box', tone: 'yellow', event: 'crate',
    desc: (t) => `Odbierz ${formatInt(t)} skrzynki z dostawą (świecą na placu)`,
    target: (s) => 2 + Math.min(2, Math.floor((s.stats.cratesOpened || 0) / 8)),
    reward: (s, st, t) => {
      const cap = st.capacity || 25;
      return questReward(st, Math.max(110, st.avgValue * cap * 1.5 + st.autoIncome * 20) * t * 0.5, Math.max(60, st.avgXp * cap * 0.6) * t * 0.5);
    },
  },
  {
    id: 'tool', title: 'Ciężki sprzęt w akcji', icon: 'shovel', tone: 'orange', event: 'tool',
    desc: (t) => `Zbierz ${formatInt(t)} szt. łopatą lub odkurzaczem przemysłowym`,
    target: (s) => niceTarget(Math.max(20, ((s.stats.toolCollected || 0) + 15) * 0.06)),
    reward: (s, st, t) => questReward(st, Math.max(45, t * st.avgValue * 0.5), Math.max(25, t * st.avgXp * 0.45)),
  },
  {
    id: 'cart', title: 'Logistyka wózka', icon: 'cart', tone: 'green', event: 'cart',
    desc: (t) => `Wyładuj ${formatInt(t)} szt. z wózka sklepowego w kaucjomacie`,
    target: (s) => niceTarget(Math.max(30, ((s.stats.cartDelivered || 0) + 20) * 0.05)),
    reward: (s, st, t) => questReward(st, Math.max(60, t * st.avgValue * 0.52), Math.max(30, t * st.avgXp * 0.4)),
  },
  {
    id: 'gear', title: 'Nowy szpej', icon: 'wrench', tone: 'cyan', event: 'gear',
    desc: (t) => `Kup ${formatInt(t)} części sprzętu w zakładce Sprzęt`,
    target: (s) => Math.max(1, Math.min(3, 1 + Math.floor((s.stats.gearBought || 0) / 4))),
    reward: (s, st, t) => {
      const cap = st.capacity || 25;
      return questReward(st, Math.max(120, st.avgValue * cap * 2 + st.autoIncome * 12) * t, Math.max(60, st.avgXp * cap * 0.7) * t);
    },
  },
  {
    id: 'relic', title: 'Skarb z dostawy', icon: 'book', tone: 'yellow', event: 'relic',
    desc: (t) => `Znajdź ${formatInt(t)} pamiątkę w skrzynkach z dostawą (Muzeum Złomu)`,
    target: (s) => {
      const found = s.stats.relicsFound || 0;
      return Math.max(1, Math.min(3, 1 + Math.floor(found / 5) % 3));
    },
    reward: (s, st, t) => {
      const cap = st.capacity || 25;
      return questReward(st, Math.max(180, st.avgValue * cap * 2.5 + st.autoIncome * 30) * t, Math.max(80, st.avgXp * cap * 0.8) * t);
    },
  },
  {
    id: 'spend', title: 'Inwestycja w plac', icon: 'shop', tone: 'orange', event: 'spend',
    desc: (t) => `Wydaj ${formatMoneyCompact(t)} na ulepszenia i sprzęt`,
    target: (s, st) => niceTarget(Math.max(40, ((s.stats.spendTotal || 0) + 50) * 0.15)),
    reward: (s, st, t) => {
      const eq = t / Math.max(0.5, st.avgValue);
      return questReward(st, t * 0.18, eq * st.avgXp * 0.12);
    },
  },
];

QUEST_TEMPLATES.forEach((def) => {
  const id = def.id;
  const baseDesc = def.desc;
  localizeFields(def, 'quests', id, ['title']);
  def.desc = (target) => {
    const text = formatQuestDesc(id, target);
    return text || baseDesc(target);
  };
});

export const QUEST_TEMPLATE_MAP = Object.fromEntries(QUEST_TEMPLATES.map((q) => [q.id, q]));

export function createQuest(state, stats, templateId) {
  const def = QUEST_TEMPLATE_MAP[templateId];
  if (!def) return null;
  const target = Math.max(1, Math.round(def.target(state, stats)));
  const reward = def.reward(state, stats, target);
  return {
    uid: (state.quests?.nextId || 1),
    tpl: def.id,
    target,
    progress: 0,
    reward: { money: roundMoney(reward.money), xp: Math.round(reward.xp) },
  };
}

function pickNextQuestTemplate(active, completed) {
  const used = new Set((active || []).filter(Boolean).map((q) => q.tpl));
  const start = ((completed || 0) * 3 + 1) % QUEST_ROTATION.length;
  for (let i = 0; i < QUEST_ROTATION.length; i++) {
    const id = QUEST_ROTATION[(start + i) % QUEST_ROTATION.length];
    if (!used.has(id)) return id;
  }
  return 'deliver';
}

export function nextQuestForSlot(state, stats, active, completed) {
  const id = pickNextQuestTemplate(active, completed);
  const quest = createQuest(state, stats, id);
  if (quest) {
    state.quests.nextId = (state.quests.nextId || 1) + 1;
    quest.uid = state.quests.nextId;
  }
  return quest;
}

export function buildInitialQuests(state, stats) {
  const stateRef = state;
  stateRef.quests = stateRef.quests || { active: [], completed: 0, nextId: 1 };
  const ids = ['deliver', 'bottles', 'earn'];
  const active = [];
  for (const id of ids) {
    const q = createQuest(stateRef, stats, id);
    if (q) {
      stateRef.quests.nextId = (stateRef.quests.nextId || 1) + 1;
      q.uid = stateRef.quests.nextId;
      active.push(q);
    }
  }
  stateRef.quests.active = active;
  return active;
}

// Adds progress to all active quests listening for `event`.
// Completed quests pay out automatically and are replaced with freshly scaled ones.
// Returns { completed: [{ title, tpl, slot, reward, bonusSp }], levelsGained }.
export function questEvent(state, stats, event, amount) {
  const q = state.quests;
  const out = { completed: [], levelsGained: 0 };
  if (!q || !Array.isArray(q.active) || !(amount > 0)) return out;
  for (let slot = 0; slot < q.active.length; slot++) {
    const quest = q.active[slot];
    if (!quest) continue;
    const def = QUEST_TEMPLATE_MAP[quest.tpl];
    if (!def || def.event !== event) continue;
    const before = quest.progress || 0;
    quest.progress = Math.min(quest.target, before + amount);
    if (quest.progress < quest.target) continue;
    const reward = quest.reward || { money: 0, xp: 0 };
    if (reward.money > 0) {
      state.money = roundMoney((state.money || 0) + reward.money);
      state.stats.lifetimeEarned = roundMoney((state.stats.lifetimeEarned || 0) + reward.money);
    }
    if (reward.xp > 0) out.levelsGained += applyXp(state, reward.xp);
    q.completed = (q.completed || 0) + 1;
    let bonusSp = 0;
    if (q.completed % 5 === 0) {
      bonusSp = 1;
      state.skillPoints = (state.skillPoints || 0) + 1;
    }
    state.stats.questsDone = (state.stats.questsDone || 0) + 1;
    out.completed.push({ title: def.title, tpl: quest.tpl, slot, reward, bonusSp });
    q.active[slot] = null;
    const next = nextQuestForSlot(state, stats, q.active, q.completed + slot);
    q.active[slot] = next;
  }
  return out;
}

// ── Trofea (osiągnięcia) ────────────────────────────────────
function gearCount(s) {
  let n = 0;
  for (const id of GEAR_KEYS) if (s.gear?.[id]) n++;
  return n;
}

export const ACHIEVEMENTS = [
  { id: 'first100', name: 'Pierwsza setka', icon: 'recycle', tone: 'green', desc: 'Oddaj 100 sztuk', target: 100, metric: (s) => s.stats.totalDelivered || 0, reward: { money: 80 } },
  { id: 'first1000', name: 'Rozgrzewka', icon: 'pile', tone: 'orange', desc: 'Oddaj 1 000 sztuk', target: 1000, metric: (s) => s.stats.totalDelivered || 0, reward: { money: 1500 } },
  { id: 'gold25', name: 'Złoty nos', icon: 'star', tone: 'yellow', desc: 'Oddaj 25 złotych puszek', target: 25, metric: (s) => s.stats.goldDelivered || 0, reward: { money: 3000 } },
  { id: 'bottle500', name: 'Szkło i PET', icon: 'bottle', tone: 'green', desc: 'Oddaj 500 butelek', target: 500, metric: (s) => s.stats.bottlesDelivered || 0, reward: { money: 5000 } },
  { id: 'level10', name: 'Awans', icon: 'arrowRight', tone: 'cyan', desc: 'Osiągnij poziom 10', target: 10, metric: (s) => s.level, reward: { money: 2500, sp: 1 } },
  { id: 'level25', name: 'Doświadczony złomiarz', icon: 'trophy', tone: 'yellow', desc: 'Osiągnij poziom 25', target: 25, metric: (s) => s.level, reward: { money: 50000, sp: 1 } },
  { id: 'level50', name: 'Legenda placu', icon: 'crown', tone: 'yellow', desc: 'Osiągnij poziom 50', target: 50, metric: (s) => s.level, reward: { money: 500000, sp: 2 } },
  { id: 'earn1m', name: 'Pierwszy milion', icon: 'coin', tone: 'yellow', desc: 'Zarób łącznie 1 000 000 zł', target: 1e6, metric: (s) => s.stats.lifetimeEarned || 0, reward: { money: 100000 } },
  { id: 'upgrade50', name: 'Mechanik', icon: 'wrench', tone: 'cyan', desc: 'Kup 50 poziomów ulepszeń', target: 50, metric: (s) => s.stats.upgradesBought || 0, reward: { money: 25000, sp: 1 } },
  { id: 'gear6', name: 'Wyposażony', icon: 'pack', tone: 'orange', desc: 'Zdobądź 6 części sprzętu', target: 6, metric: (s) => gearCount(s), reward: { money: 100000 } },
  { id: 'gearAll', name: 'Kolekcjoner', icon: 'shop', tone: 'green', desc: 'Zdobądź cały sprzęt', target: GEAR_KEYS.length, metric: (s) => gearCount(s), reward: { money: 5000000, sp: 2 } },
  { id: 'quests25', name: 'Zaufany zleceniobiorca', icon: 'contract', tone: 'green', desc: 'Ukończ 25 zleceń', target: 25, metric: (s) => s.stats.questsDone || 0, reward: { money: 50000, sp: 1 } },
  { id: 'power25', name: 'Elektrownia', icon: 'bolt', tone: 'orange', desc: 'Użyj mocy specjalnych 25 razy', target: 25, metric: (s) => s.stats.powerUses || 0, reward: { money: 40000 } },
  { id: 'crates10', name: 'Kurier zaufany', icon: 'box', tone: 'yellow', desc: 'Odbierz 10 skrzynek z dostawą', target: 10, metric: (s) => s.stats.cratesOpened || 0, reward: { money: 60000 } },
  { id: 'tool1000', name: 'Ciężki sprzęt', icon: 'shovel', tone: 'orange', desc: 'Zbierz 1 000 szt. łopatą lub odkurzaczem', target: 1000, metric: (s) => s.stats.toolCollected || 0, reward: { money: 15000 } },
  { id: 'cart10000', name: 'Król logistyki', icon: 'cart', tone: 'green', desc: 'Wyładuj 10 000 szt. z wózka', target: 10000, metric: (s) => s.stats.cartDelivered || 0, reward: { money: 80000, sp: 1 } },
  { id: 'tools3', name: 'Pełen warsztat', icon: 'wrench', tone: 'cyan', desc: 'Zdobądź łopatę, odkurzacz i wózek sklepowy', target: 3, metric: (s) => (s.levels?.shovel > 0 ? 1 : 0) + (s.levels?.vacuum > 0 ? 1 : 0) + (s.levels?.cart > 0 ? 1 : 0), reward: { money: 25000, sp: 1 } },
  { id: 'story4', name: 'W połowie kroniki', icon: 'book', tone: 'cyan', desc: 'Ukończ 4 rozdziały fabuły', target: 4, metric: (s) => s.story?.chapter || 0, reward: { money: 100000, sp: 1 } },
  { id: 'storyAll', name: 'Kronikarz placu', icon: 'book', tone: 'yellow', desc: 'Ukończ całą fabułę', target: STORY_LENGTH, metric: (s) => s.story?.chapter || 0, reward: { money: 10000000, sp: 2 } },
  { id: 'halfPile', name: 'Pół sterty za nami', icon: 'stats', tone: 'cyan', desc: 'Oddaj 50 000 000 sztuk', target: 5e7, metric: (s) => s.stats.totalDelivered || 0, reward: { money: 2000000, sp: 2 } },
  { id: 'fullPile', name: 'Król puszek', icon: 'crown', tone: 'yellow', desc: 'Opróżnij całą stertę', target: 1e8, metric: (s) => s.stats.totalDelivered || 0, reward: { money: 10000000, sp: 3 } },
  { id: 'relic1', name: 'Pierwszy eksponat', icon: 'book', tone: 'cyan', desc: 'Znajdź pierwszą pamiątkę w skrzynce z dostawą', target: 1, metric: (s) => (s.relics || []).length, reward: { money: 50000, sp: 1 } },
  { id: 'relic5', name: 'Kurator muzeum', icon: 'medal', tone: 'yellow', desc: 'Zbierz 5 różnych pamiątek', target: 5, metric: (s) => (s.relics || []).length, reward: { money: 500000, sp: 1 } },
  { id: 'relicAll', name: 'Muzeum Złomu', icon: 'crown', tone: 'yellow', desc: 'Zbierz wszystkie pamiątki', target: RELIC_KEYS.length, metric: (s) => (s.relics || []).length, reward: { money: 25000000, sp: 4 } },
  { id: 'renovation1', name: 'Nowy początek', icon: 'star', tone: 'yellow', desc: 'Przeprowadź pierwszą renowację placu', target: 1, metric: (s) => s.prestige?.renovations || 0, reward: { money: 250000, sp: 2 } },
  { id: 'renovation5', name: 'Architekt Złomowej', icon: 'crown', tone: 'yellow', desc: 'Przeprowadź 5 renowacji placu', target: 5, metric: (s) => s.prestige?.renovations || 0, reward: { money: 5000000, sp: 4 } },
  { id: 'level100', name: 'Setka', icon: 'trophy', tone: 'yellow', desc: 'Osiągnij poziom 100', target: 100, metric: (s) => s.level, reward: { money: 5000000, sp: 3 } },
  { id: 'crates50', name: 'Stały bywalec dostaw', icon: 'box', tone: 'yellow', desc: 'Odbierz 50 skrzynek z dostawą', target: 50, metric: (s) => s.stats.cratesOpened || 0, reward: { money: 3000000, sp: 1 } },
  { id: 'powers200', name: 'Elektrownia jądrowa', icon: 'bolt', tone: 'orange', desc: 'Użyj mocy specjalnych 200 razy', target: 200, metric: (s) => s.stats.powerUses || 0, reward: { money: 5000000, sp: 2 } },
  { id: 'boosts20', name: 'Łowca okazji', icon: 'flame', tone: 'orange', desc: 'Skorzystaj z 20 wydarzeń na placu', target: 20, metric: (s) => s.stats.boostsSeen || 0, reward: { money: 2000000, sp: 1 } },
  { id: 'spend10m', name: 'Inwestor', icon: 'shop', tone: 'green', desc: 'Wydaj 10 000 000 zł na ulepszenia i sprzęt', target: 1e7, metric: (s) => s.stats.spendTotal || 0, reward: { money: 3000000, sp: 2 } },
];

ACHIEVEMENTS.forEach((def) => localizeFields(def, 'achievements', def.id, ['name', 'desc']));

// Grants rewards for newly earned achievements. Returns the unlocked definitions.
export function checkAchievements(state, stats, changedCb = null) {
  const have = new Set(state.achievements || []);
  const unlocked = [];
  for (const def of ACHIEVEMENTS) {
    if (have.has(def.id)) continue;
    let value = 0;
    try { value = def.metric(state, stats); } catch { value = 0; }
    if (value >= def.target) {
      have.add(def.id);
      state.achievements.push(def.id);
      const money = roundMoney((def.reward?.money || 0) * (stats?.achievementRewardMult || 1));
      if (money > 0) {
        state.money = roundMoney((state.money || 0) + money);
        state.stats.lifetimeEarned = roundMoney((state.stats.lifetimeEarned || 0) + money);
      }
      if (def.reward?.sp) state.skillPoints = (state.skillPoints || 0) + def.reward.sp;
      unlocked.push(def);
      changedCb?.(def);
    }
  }
  return unlocked;
}
