import { ADMIN_EMAIL, svgDataUrl } from '../lib/utils'

const MIN = 60000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

const workspaceArt = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d7b8"/><stop offset="1" stop-color="#e8a982"/></linearGradient>
    <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#fff1d6"/></linearGradient>
    <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9774f"/><stop offset="1" stop-color="#8a5134"/></linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <circle cx="980" cy="130" r="190" fill="#ffe6bd" opacity=".55"/>
  <rect x="660" y="70" width="420" height="390" rx="22" fill="url(#win)"/>
  <rect x="840" y="70" width="16" height="390" fill="#fff8ee" opacity=".9"/>
  <rect x="660" y="250" width="420" height="16" fill="#fff8ee" opacity=".9"/>
  <rect x="660" y="70" width="420" height="390" rx="22" fill="none" stroke="#fff8ee" stroke-width="18"/>
  <path d="M0 560 Q300 470 620 560 T1200 540 V800 H0 Z" fill="#7b4a36" opacity=".2"/>
  <rect x="90" y="520" width="1020" height="64" rx="20" fill="url(#desk)"/>
  <rect x="150" y="584" width="44" height="216" fill="#6d3f2b"/>
  <rect x="1010" y="584" width="44" height="216" fill="#6d3f2b"/>
  <rect x="430" y="330" width="340" height="210" rx="16" fill="#1c2433"/>
  <rect x="446" y="346" width="308" height="166" rx="8" fill="#c6f452"/>
  <rect x="480" y="380" width="150" height="16" rx="8" fill="#1c2433"/>
  <rect x="480" y="412" width="220" height="12" rx="6" fill="#1c2433" opacity=".55"/>
  <rect x="480" y="438" width="180" height="12" rx="6" fill="#1c2433" opacity=".55"/>
  <path d="M380 540 H820 L860 572 H340 Z" fill="#2b3447"/>
  <rect x="880" y="462" width="72" height="62" rx="14" fill="#ff7a59"/>
  <path d="M960 480 q38 8 0 34" fill="none" stroke="#ff7a59" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="250" cy="560" rx="100" ry="18" fill="#5f3b2a" opacity=".25"/>
  <path d="M250 560 V420" stroke="#2f6b4f" stroke-width="10"/>
  <path d="M250 470 q-90 -20 -80 -110 q90 20 80 110Z" fill="#4c9a72"/>
  <path d="M250 430 q85 -30 92 -125 q-92 28 -92 125Z" fill="#65b68a"/>
  <path d="M250 500 q-70 20 -95 -45 q80 -8 95 45Z" fill="#3b8261"/>
  <rect x="200" y="545" width="100" height="28" rx="10" fill="#e8d8c4"/>
  <rect x="520" y="180" width="150" height="18" rx="9" fill="#7b4a36" opacity=".5"/>
  <rect x="540" y="140" width="110" height="40" rx="8" fill="#fff8ee" opacity=".9"/>
</svg>`)

const sunsetArt = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26224f"/><stop offset=".45" stop-color="#c05d7c"/><stop offset=".75" stop-color="#ffb36b"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset="1" stop-color="#2c3a63"/></linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#sky)"/>
  <circle cx="600" cy="470" r="140" fill="#ffe2a8"/>
  <circle cx="600" cy="470" r="190" fill="#ffd089" opacity=".35"/>
  <path d="M0 500 Q260 450 480 505 T960 500 T1200 510 V800 H0Z" fill="url(#sea)"/>
  <g fill="#ffe2a8" opacity=".7"><rect x="560" y="540" width="80" height="10" rx="5"/><rect x="530" y="580" width="140" height="10" rx="5"/><rect x="570" y="620" width="60" height="10" rx="5"/><rect x="500" y="670" width="200" height="12" rx="6"/></g>
  <path d="M0 660 L180 520 L330 660 L450 560 L600 700 V800 H0Z" fill="#1c2342" opacity=".85"/>
  <path d="M1200 680 L1020 540 L880 670 L760 600 L620 720 V800 H1200Z" fill="#1c2342" opacity=".8"/>
  <g fill="none" stroke="#26224f" stroke-width="7" stroke-linecap="round"><path d="M230 170 q30 -26 60 0 q30 -26 60 0"/><path d="M780 120 q24 -20 48 0 q24 -20 48 0"/><path d="M900 230 q20 -16 40 0 q20 -16 40 0"/></g>
</svg>`)

const coffeeArt = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs><linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9c9a5"/><stop offset="1" stop-color="#c69263"/></linearGradient></defs>
  <rect width="1200" height="800" fill="url(#tb)"/>
  <circle cx="470" cy="390" r="190" fill="#fdf6ea"/>
  <circle cx="470" cy="390" r="150" fill="#5b3524"/>
  <path d="M400 390 q70 -70 140 0 q-70 70 -140 0" fill="#e9c9a5" opacity=".85"/>
  <circle cx="470" cy="390" r="126" fill="none" stroke="#7c4a31" stroke-width="12" opacity=".7"/>
  <path d="M660 300 q130 10 130 95 q0 90 -130 90" fill="none" stroke="#fdf6ea" stroke-width="34"/>
  <ellipse cx="810" cy="560" rx="180" ry="46" fill="#9d6d48" opacity=".45"/>
  <rect x="760" y="190" width="270" height="220" rx="18" fill="#2f3a4f" transform="rotate(8 895 300)"/>
  <rect x="786" y="218" width="218" height="150" rx="8" fill="#f4ede2" transform="rotate(8 895 300)"/>
  <g fill="#2f3a4f" transform="rotate(8 895 300)"><rect x="812" y="250" width="120" height="12" rx="6"/><rect x="812" y="280" width="160" height="8" rx="4" opacity=".5"/><rect x="812" y="300" width="130" height="8" rx="4" opacity=".5"/></g>
  <g fill="#6b3f2c"><ellipse cx="220" cy="620" rx="26" ry="18"/><ellipse cx="290" cy="660" rx="24" ry="16" transform="rotate(30 290 660)"/><ellipse cx="980" cy="120" rx="24" ry="16" transform="rotate(-25 980 120)"/></g>
  <path d="M130 150 q100 50 90 170" fill="none" stroke="#3e7d5c" stroke-width="20" stroke-linecap="round"/>
  <ellipse cx="170" cy="210" rx="58" ry="30" fill="#58a27b" transform="rotate(25 170 210)"/>
  <ellipse cx="235" cy="300" rx="58" ry="30" fill="#3e7d5c" transform="rotate(-40 235 300)"/>
</svg>`)

export function createSeedState() {
  const now = Date.now()
  const ago = (ms) => now - ms
  const min = (n) => ago(n * MIN)
  const hour = (n) => ago(n * HOUR)
  const day = (n) => ago(n * DAY)

  const users = [
    {
      id: 'u_admin',
      name: 'Jakub Wyl',
      email: ADMIN_EMAIL,
      phone: '+48 600 100 200',
      password: 'Admin123!',
      role: 'admin',
      verified: true,
      verifyMethod: 'email',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #4db8ff 0%, #3b5bff 100%)',
      avatarUrl: null,
      about: 'Administrator Orbit • Warszawa',
      lastSeen: now,
      createdAt: day(180),
    },
    {
      id: 'u_anna',
      name: 'Anna Kowalska',
      email: 'anna.kowalska@example.com',
      phone: '+48 601 234 567',
      password: 'Demo1234!',
      role: 'user',
      verified: true,
      verifyMethod: 'email',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #ff9a6c 0%, #ff5f7e 100%)',
      avatarUrl: null,
      about: 'Projektantka UX • Warszawa',
      lastSeen: min(2),
      createdAt: day(120),
    },
    {
      id: 'u_michal',
      name: 'Michał Zieliński',
      email: 'michal.zielinski@example.com',
      phone: '+48 602 345 678',
      password: 'Demo1234!',
      role: 'user',
      verified: true,
      verifyMethod: 'phone',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #7c8cff 0%, #a05cff 100%)',
      avatarUrl: null,
      about: 'Frontend developer • Kraków',
      lastSeen: min(8),
      createdAt: day(98),
    },
    {
      id: 'u_kasia',
      name: 'Kasia Nowak',
      email: 'kasia.nowak@example.com',
      phone: '+48 603 456 789',
      password: 'Demo1234!',
      role: 'user',
      verified: true,
      verifyMethod: 'email',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #ffc247 0%, #ff7a3d 100%)',
      avatarUrl: null,
      about: 'Marketing i social media • Gdańsk',
      lastSeen: min(35),
      createdAt: day(75),
    },
    {
      id: 'u_tomasz',
      name: 'Tomasz Wójcik',
      email: 'tomasz.wojcik@example.com',
      phone: '+48 604 567 890',
      password: 'Demo1234!',
      role: 'user',
      verified: true,
      verifyMethod: 'phone',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #35d6b2 0%, #0b9e9e 100%)',
      avatarUrl: null,
      about: 'Fotograf • Wrocław',
      lastSeen: hour(2),
      createdAt: day(64),
    },
    {
      id: 'u_mama',
      name: 'Mama',
      email: '',
      phone: '+48 605 678 901',
      password: 'Demo1234!',
      role: 'user',
      verified: true,
      verifyMethod: 'phone',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #f277c6 0%, #a64bf4 100%)',
      avatarUrl: null,
      about: 'Najlepsza mama na świecie 💛',
      lastSeen: hour(6),
      createdAt: day(60),
    },
    {
      id: 'u_orbit',
      name: 'Orbit Oficjalny',
      email: 'hello@orbit.app',
      phone: '',
      password: 'Demo1234!',
      role: 'official',
      verified: true,
      verifyMethod: 'email',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #c6f452 0%, #31c987 100%)',
      avatarUrl: null,
      about: 'Oficjalne konto Orbit • Pomoc 24/7',
      lastSeen: min(1),
      createdAt: day(365),
    },
    {
      id: 'u_natalia',
      name: 'Natalia Sikora',
      email: 'natalia.sikora@example.com',
      phone: '+48 606 789 012',
      password: 'Demo1234!',
      role: 'user',
      verified: true,
      verifyMethod: 'email',
      status: 'active',
      avatarTheme: 'linear-gradient(135deg, #a6e85c 0%, #27b36a 100%)',
      avatarUrl: null,
      about: 'Studentka architektury • Poznań',
      lastSeen: day(2),
      createdAt: day(22),
    },
    {
      id: 'u_pawel',
      name: 'Paweł Dąbrowski',
      email: 'pawel.dabrowski@example.com',
      phone: '+48 607 890 123',
      password: 'Demo1234!',
      role: 'user',
      verified: true,
      verifyMethod: 'phone',
      status: 'blocked',
      avatarTheme: 'linear-gradient(135deg, #c3cad8 0%, #6f7b91 100%)',
      avatarUrl: null,
      about: 'Konto zablokowane przez administratora',
      lastSeen: day(3),
      createdAt: day(19),
    },
  ]

  const conversations = [
    {
      id: 'conv_team',
      type: 'group',
      name: 'Zespół Projektowy',
      participantIds: ['u_admin', 'u_anna', 'u_michal', 'u_kasia'],
      avatarTheme: 'linear-gradient(135deg, #7c8cff 0%, #a05cff 100%)',
      about: 'Wspólne ustalenia • Orbit Mobile',
      createdAt: day(30),
      updatedAt: min(6),
    },
    {
      id: 'conv_admin_anna',
      type: 'dm',
      participantIds: ['u_admin', 'u_anna'],
      createdAt: day(45),
      updatedAt: min(120),
    },
    {
      id: 'conv_admin_michal',
      type: 'dm',
      participantIds: ['u_admin', 'u_michal'],
      createdAt: day(41),
      updatedAt: min(25),
    },
    {
      id: 'conv_admin_kasia',
      type: 'dm',
      participantIds: ['u_admin', 'u_kasia'],
      createdAt: day(34),
      updatedAt: hour(79.6),
    },
    {
      id: 'conv_admin_tomasz',
      type: 'dm',
      participantIds: ['u_admin', 'u_tomasz'],
      createdAt: day(32),
      updatedAt: hour(34.8),
    },
    {
      id: 'conv_admin_mama',
      type: 'dm',
      participantIds: ['u_admin', 'u_mama'],
      createdAt: day(59),
      updatedAt: hour(3),
    },
    {
      id: 'conv_admin_orbit',
      type: 'dm',
      participantIds: ['u_admin', 'u_orbit'],
      createdAt: day(180),
      updatedAt: day(5),
    },
    {
      id: 'conv_admin_saved',
      type: 'saved',
      name: 'Wiadomości zapisane',
      participantIds: ['u_admin'],
      createdAt: day(90),
      updatedAt: hour(5),
    },
    {
      id: 'conv_anna_michal',
      type: 'dm',
      participantIds: ['u_anna', 'u_michal'],
      createdAt: day(20),
      updatedAt: min(18),
    },
    {
      id: 'conv_kasia_tomasz',
      type: 'dm',
      participantIds: ['u_kasia', 'u_tomasz'],
      createdAt: day(15),
      updatedAt: hour(34),
    },
    {
      id: 'conv_natalia_pawel',
      type: 'dm',
      participantIds: ['u_natalia', 'u_pawel'],
      createdAt: day(2),
      updatedAt: hour(49.6),
    },
  ]

  const fileAttachment = {
    name: 'Orbit — onboarding v3.fig',
    size: 4823040,
    mime: 'application/octet-stream',
    dataUrl: null,
  }

  const imageAttachments = {
    workspace: {
      name: 'sesja-orbit-01.svg',
      size: 4260,
      mime: 'image/svg+xml',
      dataUrl: workspaceArt,
    },
    sunset: {
      name: 'wieczorny-kadr.svg',
      size: 3380,
      mime: 'image/svg+xml',
      dataUrl: sunsetArt,
    },
    coffee: {
      name: 'kawa-i-notatki.svg',
      size: 3920,
      mime: 'image/svg+xml',
      dataUrl: coffeeArt,
    },
  }

  const m = (id, conversationId, senderId, at, text, extra = {}) => ({
    id,
    conversationId,
    senderId,
    createdAt: at,
    type: 'text',
    text,
    status: 'read',
    ...extra,
  })

  const messages = [
    // Zespół Projektowy
    m('m_team_1', 'conv_team', 'u_anna', hour(26), 'Dzień dobry! Wrzuciłam najnowsze makiety ekranu rozmów do wspólnego folderu. Dajcie znać, co myślicie 💛'),
    m('m_team_2', 'conv_team', 'u_michal', ago(26 * HOUR - 6 * MIN), 'Wygląda świetnie! Szczególnie lista czatów z filtrami — dużo czytelniejsza niż wcześniej.'),
    m('m_team_3', 'conv_team', 'u_kasia', ago(26 * HOUR - 13 * MIN), 'Zgadzam się. Dodam dziś opisy do sklepów, zostało tylko kilka zdań.'),
    m('m_team_4', 'conv_team', 'u_admin', ago(26 * HOUR - 19 * MIN), 'Super robota, ekipo. Spotkanie podsumowujące w czwartek o 10:00?'),
    m('m_team_5', 'conv_team', 'u_anna', ago(26 * HOUR - 21 * MIN), 'Pasuje! Przygotuję krótką prezentację.'),
    m('m_team_6', 'conv_team', 'u_michal', min(46), 'Wrzuciłem poprawki do powiadomień push. Możecie rzucić okiem?'),
    m('m_team_7', 'conv_team', 'u_admin', min(39), 'Już patrzę. Fajnie działa grupowanie wiadomości.'),
    m('m_team_8', 'conv_team', 'u_anna', min(6), 'Ja też sprawdziłam — wygląda dopracowane. 👌'),

    // Admin ↔ Anna
    m('m_aa_1', 'conv_admin_anna', 'u_admin', hour(50), 'Cześć Ania! Jak idzie praca nad nowym onboardingiem?'),
    m('m_aa_2', 'conv_admin_anna', 'u_anna', ago(50 * HOUR - 6 * MIN), 'Świetnie! Mam już gotowy prototyp z ekranem weryfikacji e-mail i SMS.'),
    m('m_aa_3', 'conv_admin_anna', 'u_admin', ago(50 * HOUR - 8 * MIN), 'Rewelacja. Podeślij, jak skończysz — chcę zobaczyć na żywo.'),
    m('m_aa_4', 'conv_admin_anna', 'u_anna', hour(31), 'Poszło! Zajrzyj do pliku „Orbit — onboarding v3”.', {
      type: 'file',
      attachment: fileAttachment,
    }),
    m('m_aa_5', 'conv_admin_anna', 'u_admin', ago(31 * HOUR - 2 * MIN), 'Dzięki wielkie, wieczorem sprawdzę.'),
    m('m_aa_6', 'conv_admin_anna', 'u_anna', hour(14), 'Jasne, daj znać, jeśli coś poprawić 😊'),
    m('m_aa_7', 'conv_admin_anna', 'u_anna', hour(2), 'Hej! Widziałeś już nowy ekran połączeń wideo? Dodałam podgląd własnej kamery.'),

    // Admin ↔ Michał
    m('m_am_1', 'conv_admin_michal', 'u_admin', hour(40), 'Michał, podasz mi status migracji bazy?'),
    m('m_am_2', 'conv_admin_michal', 'u_michal', ago(40 * HOUR - 15 * MIN), 'Wszystko idzie zgodnie z planem, zostały testy obciążeniowe.'),
    m('m_am_3', 'conv_admin_michal', 'u_admin', ago(40 * HOUR - 17 * MIN), 'Dzięki, daj znać po testach.'),
    m('m_am_4', 'conv_admin_michal', 'u_michal', min(25), 'Testy zakończone sukcesem — 10 tys. równoczesnych połączeń bez zmian.'),

    // Admin ↔ Kasia
    m('m_ak_1', 'conv_admin_kasia', 'u_kasia', hour(80), 'Hej, wysłałam Ci raport kampanii startowej. Otwarcia na poziomie 48% 🚀'),
    m('m_ak_2', 'conv_admin_kasia', 'u_admin', ago(80 * HOUR - 15 * MIN), 'Świetny wynik! Dzięki.'),
    m('m_ak_3', 'conv_admin_kasia', 'u_kasia', ago(80 * HOUR - 20 * MIN), 'Działamy dalej 💪'),

    // Admin ↔ Tomasz
    m('m_at_1', 'conv_admin_tomasz', 'u_tomasz', hour(65), 'Zrobiłem sesję zdjęciową do sekcji „O nas”. Wybrałem 12 najlepszych kadrów.'),
    m('m_at_2', 'conv_admin_tomasz', 'u_admin', ago(65 * HOUR - 15 * MIN), 'Super, wrzuć do wspólnego dysku.'),
    m('m_at_3', 'conv_admin_tomasz', 'u_tomasz', hour(35), 'Kadr z sesji — co myślisz?', {
      type: 'image',
      attachment: imageAttachments.workspace,
    }),
    m('m_at_4', 'conv_admin_tomasz', 'u_admin', ago(35 * HOUR - 10 * MIN), 'Bardzo klimatyczne! Zostawiamy.'),

    // Admin ↔ Mama
    m('m_amama_1', 'conv_admin_mama', 'u_mama', hour(30), 'Kochanie, pamiętasz o obiedzie w niedzielę? Zrobię twój ulubiony rosół.'),
    m('m_amama_2', 'conv_admin_mama', 'u_admin', ago(30 * HOUR - 10 * MIN), 'Oczywiście, że pamiętam 😊 Będę około 13.'),
    m('m_amama_3', 'conv_admin_mama', 'u_mama', ago(30 * HOUR - 12 * MIN), 'To do zobaczenia! Ucałuj Anię.'),
    m('m_amama_4', 'conv_admin_mama', 'u_mama', hour(3), 'Daj znać, jak dojedziesz.'),

    // Admin ↔ Orbit
    m('m_ao_1', 'conv_admin_orbit', 'u_orbit', day(5) - 10 * MIN, 'Cześć Jakub! Twoje konto Orbit jest w pełni aktywne. Masz dostęp do panelu administratora i wszystkich funkcji premium.'),
    m('m_ao_2', 'conv_admin_orbit', 'u_orbit', day(5), 'Wskazówka: w Ustawieniach możesz włączyć powiadomienia przeglądarki i dźwięki połączeń.'),

    // Zapisane
    m('m_saved_1', 'conv_admin_saved', 'u_admin', day(4), 'Pomysł na nową funkcję: odpowiedzi jednym gestem w powiadomieniach push.'),
    m('m_saved_2', 'conv_admin_saved', 'u_admin', day(2), 'Przypomnienie: piątek — przegląd designu z Anią i Michałem.'),
    m('m_saved_3', 'conv_admin_saved', 'u_admin', hour(5), 'Lista na dziś:\n• sprawdzić historię zgłoszeń\n• odpowiedzieć Kasi\n• zrobić backup'),

    // Anna ↔ Michał
    m('m_anm_1', 'conv_anna_michal', 'u_anna', hour(70), 'Michał, możesz jutro zerknąć na animacje w ekranie połączeń?'),
    m('m_anm_2', 'conv_anna_michal', 'u_michal', ago(70 * HOUR - 10 * MIN), 'Jasne, po standupie się tym zajmę.'),
    m('m_anm_3', 'conv_anna_michal', 'u_anna', min(50), 'Hej, przypominam o animacjach 😄'),
    m('m_anm_4', 'conv_anna_michal', 'u_michal', min(18), 'Już zrobione! Link wysłałem Ci na maila.'),

    // Kasia ↔ Tomasz
    m('m_kt_1', 'conv_kasia_tomasz', 'u_kasia', hour(50), 'Tomek, potrzebujemy zdjęć na kampanię wrześniową. Dasz radę do piątku?'),
    m('m_kt_2', 'conv_kasia_tomasz', 'u_tomasz', ago(50 * HOUR - 20 * MIN), 'Dam radę, przygotuję moodboard.'),
    m('m_kt_3', 'conv_kasia_tomasz', 'u_tomasz', hour(34), 'Moodboard gotowy, wrzucam pod zdjęcia w dysku.'),

    // Natalia ↔ Paweł (zgłoszenie)
    m('m_np_1', 'conv_natalia_pawel', 'u_pawel', hour(50), 'Hej, widziałem Twoje ogłoszenie o sprzedaży roweru. Czy oferta jest jeszcze aktualna?'),
    m('m_np_2', 'conv_natalia_pawel', 'u_natalia', ago(50 * HOUR - 5 * MIN), 'Dzień dobry, tak, rower jest dostępny.'),
    m('m_np_3', 'conv_natalia_pawel', 'u_pawel', ago(50 * HOUR - 9 * MIN), 'Super. Mogę zapłacić z góry, tylko podaj dane do przelewu i numer dowodu.'),
    m('m_np_4', 'conv_natalia_pawel', 'u_natalia', ago(50 * HOUR - 12 * MIN), 'Przepraszam, ale nie podaję takich danych. Proszę o normalną transakcję.'),
    m('m_np_5', 'conv_natalia_pawel', 'u_pawel', ago(50 * HOUR - 16 * MIN), 'To pilne! Wpłać teraz 500 zł zadatek, a ja wyślę rower kurierem. Numer konta podam za chwilę.'),
  ]

  const calls = [
    { id: 'c_1', conversationId: 'conv_admin_anna', callerId: 'u_admin', calleeIds: ['u_anna'], type: 'video', status: 'answered', startedAt: hour(29), duration: 754 },
    { id: 'c_2', conversationId: 'conv_admin_michal', callerId: 'u_michal', calleeIds: ['u_admin'], type: 'voice', status: 'missed', startedAt: hour(41), duration: 0 },
    { id: 'c_3', conversationId: 'conv_team', callerId: 'u_admin', calleeIds: ['u_anna', 'u_michal', 'u_kasia'], type: 'voice', status: 'answered', startedAt: hour(50), duration: 1205 },
    { id: 'c_4', conversationId: 'conv_admin_mama', callerId: 'u_mama', calleeIds: ['u_admin'], type: 'video', status: 'answered', startedAt: hour(53), duration: 372 },
    { id: 'c_5', conversationId: 'conv_admin_kasia', callerId: 'u_admin', calleeIds: ['u_kasia'], type: 'voice', status: 'declined', startedAt: hour(79), duration: 0 },
    { id: 'c_6', conversationId: 'conv_admin_tomasz', callerId: 'u_tomasz', calleeIds: ['u_admin'], type: 'video', status: 'answered', startedAt: hour(34), duration: 184 },
    { id: 'c_7', conversationId: 'conv_anna_michal', callerId: 'u_anna', calleeIds: ['u_michal'], type: 'video', status: 'answered', startedAt: hour(69), duration: 642 },
    { id: 'c_8', conversationId: 'conv_team', callerId: 'u_anna', calleeIds: ['u_admin', 'u_michal', 'u_kasia'], type: 'video', status: 'missed', startedAt: hour(26), duration: 0 },
  ]

  const conversationStates = []
  const setState = (userId, conversationId, patch = {}) => {
    conversationStates.push({
      userId,
      conversationId,
      pinned: false,
      muted: false,
      archived: false,
      lastReadAt: now,
      ...patch,
    })
  }

  // Administrator
  setState('u_admin', 'conv_team', { pinned: true, lastReadAt: min(10) })
  setState('u_admin', 'conv_admin_anna', { pinned: true, lastReadAt: hour(3) })
  setState('u_admin', 'conv_admin_michal', { lastReadAt: min(30) })
  setState('u_admin', 'conv_admin_kasia', { lastReadAt: day(1) })
  setState('u_admin', 'conv_admin_tomasz', { archived: true, lastReadAt: day(1) })
  setState('u_admin', 'conv_admin_mama', { lastReadAt: hour(4) })
  setState('u_admin', 'conv_admin_orbit', { archived: true, lastReadAt: now })
  setState('u_admin', 'conv_admin_saved', { lastReadAt: now })

  // Pozostali użytkownicy
  const defaults = {
    u_anna: ['conv_team', 'conv_admin_anna', 'conv_anna_michal'],
    u_michal: ['conv_team', 'conv_admin_michal', 'conv_anna_michal'],
    u_kasia: ['conv_team', 'conv_admin_kasia', 'conv_kasia_tomasz'],
    u_tomasz: ['conv_admin_tomasz', 'conv_kasia_tomasz'],
    u_mama: ['conv_admin_mama'],
    u_orbit: ['conv_admin_orbit'],
    u_natalia: ['conv_natalia_pawel'],
    u_pawel: ['conv_natalia_pawel'],
  }
  for (const [userId, convIds] of Object.entries(defaults)) {
    for (const convId of convIds) setState(userId, convId, { lastReadAt: now })
  }
  setState('u_anna', 'conv_team', { lastReadAt: min(20), pinned: true })
  setState('u_michal', 'conv_admin_michal', { lastReadAt: min(20) })

  const notifications = [
    { id: 'n_1', userId: 'u_admin', type: 'message', title: 'Zespół Projektowy', body: 'Anna: Ja też sprawdziłam — wygląda dopracowane. 👌', conversationId: 'conv_team', actorId: 'u_anna', createdAt: min(6), read: false },
    { id: 'n_2', userId: 'u_admin', type: 'message', title: 'Michał Zieliński', body: 'Testy zakończone sukcesem — 10 tys. równoczesnych połączeń bez zmian.', conversationId: 'conv_admin_michal', actorId: 'u_michal', createdAt: min(25), read: false },
    { id: 'n_3', userId: 'u_admin', type: 'message', title: 'Anna Kowalska', body: 'Hej! Widziałeś już nowy ekran połączeń wideo? Dodałam podgląd własnej kamery.', conversationId: 'conv_admin_anna', actorId: 'u_anna', createdAt: hour(2), read: false },
    { id: 'n_4', userId: 'u_admin', type: 'message', title: 'Mama', body: 'Daj znać, jak dojedziesz.', conversationId: 'conv_admin_mama', actorId: 'u_mama', createdAt: hour(3), read: false },
    { id: 'n_5', userId: 'u_admin', type: 'call', title: 'Nieodebrane połączenie', body: 'Michał Zieliński — połączenie głosowe', conversationId: 'conv_admin_michal', actorId: 'u_michal', createdAt: hour(41), read: true },
    { id: 'n_6', userId: 'u_admin', type: 'system', title: 'Kopia zapasowa gotowa', body: 'Historia czatów została bezpiecznie zapisana.', conversationId: null, actorId: null, createdAt: day(1), read: true },
  ]

  const reports = [
    {
      id: 'r_1',
      reporterId: 'u_natalia',
      targetUserId: 'u_pawel',
      messageId: 'm_np_5',
      conversationId: 'conv_natalia_pawel',
      reason: 'Podejrzane źródło / próba oszustwa',
      details: 'Użytkownik prosił o dane do przelewu i numer dowodu, a następnie wysłał wiadomość z żądaniem szybkiej wpłaty zadatku.',
      severity: 'high',
      status: 'open',
      createdAt: hour(4),
      resolvedAt: null,
      resolution: '',
    },
    {
      id: 'r_2',
      reporterId: 'u_michal',
      targetUserId: 'u_pawel',
      messageId: 'm_np_5',
      conversationId: 'conv_natalia_pawel',
      reason: 'Spam',
      details: 'Ten sam schemat wiadomości był wysyłany wielokrotnie.',
      severity: 'medium',
      status: 'resolved',
      createdAt: day(2),
      resolvedAt: day(2) + 2 * HOUR,
      resolution: 'Konto użytkownika zostało zablokowane.',
    },
  ]

  const auditLog = [
    { id: 'a_1', adminId: 'u_admin', action: 'Zablokowano użytkownika', detail: 'Paweł Dąbrowski — powód: spam i próba oszustwa', createdAt: day(2) },
    { id: 'a_2', adminId: 'u_admin', action: 'Rozpatrzono zgłoszenie', detail: 'Zgłoszenie #r_2 — konto zablokowane', createdAt: day(2) + 2 * HOUR },
    { id: 'a_3', adminId: 'u_admin', action: 'Eksport danych', detail: 'Kopia zapasowa historii czatów (JSON)', createdAt: day(5) },
  ]

  return {
    version: 3,
    users,
    conversations,
    conversationStates,
    messages,
    calls,
    notifications,
    reports,
    auditLog,
  }
}
