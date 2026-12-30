import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Info,
  LogOut,
  MessageCircle,
  Moon,
  PhoneCall,
  Settings,
  ShieldCheck,
  Sun,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import AuthScreen from './auth/AuthScreen'
import ChatsView from './app/ChatsView'
import CallsView from './app/CallsView'
import ContactsView from './app/ContactsView'
import SettingsView from './app/SettingsView'
import AdminView from './app/AdminView'
import CallOverlay from './app/CallOverlay'
import { Avatar, Logo } from './components/ui'
import { createSeedState } from './data/seed'
import {
  ADMIN_EMAIL,
  AVATAR_GRADIENTS,
  cx,
  formatChatTime,
  formatDuration,
  isAdminEmail,
  phoneDigits,
  playTone,
  truncate,
  uid,
} from './lib/utils'

const STORAGE_KEY = 'orbit_state_v3'
const SESSION_KEY = 'orbit_session'
const PREFS_KEY = 'orbit_prefs_v1'
const CHANNEL_NAME = 'orbit-sync-v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && parsed.version === 3 && Array.isArray(parsed.users) && parsed.users.length) return parsed
    }
  } catch {
    /* uszkodzone dane — odbudujemy demo */
  }
  return createSeedState()
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        soundEnabled: parsed.soundEnabled !== false,
        desktopNotifications: Boolean(parsed.desktopNotifications),
      }
    }
  } catch {
    /* domyślne preferencje */
  }
  return { theme: 'dark', soundEnabled: true, desktopNotifications: false }
}

function loadSession() {
  try {
    return localStorage.getItem(SESSION_KEY) || null
  } catch {
    return null
  }
}

function findUserByLogin(users, identifier) {
  const q = String(identifier || '').trim().toLowerCase()
  const digits = phoneDigits(q).slice(-9)
  if (!q) return null
  return (
    users.find((u) => u.email && u.email.toLowerCase() === q) ||
    users.find((u) => digits.length === 9 && phoneDigits(u.phone).slice(-9) === digits) ||
    null
  )
}

function findDefaultConversation(userId, snapshot) {
  const convs = snapshot.conversations.filter((c) => c.participantIds.includes(userId))
  if (!convs.length) return null
  const stateMap = new Map(snapshot.conversationStates.filter((s) => s.userId === userId).map((s) => [s.conversationId, s]))
  const decorated = convs.map((conv) => {
    const st = stateMap.get(conv.id) || { pinned: false, archived: false }
    const last = snapshot.messages.filter((m) => m.conversationId === conv.id).reduce((max, m) => Math.max(max, m.createdAt), conv.updatedAt)
    return { conv, st, last }
  })
  decorated.sort((a, b) => {
    if (a.st.pinned !== b.st.pinned) return a.st.pinned ? -1 : 1
    return b.last - a.last
  })
  return (decorated.find((d) => !d.st.archived) || decorated[0]).conv.id
}

function upsertConvState(list, userId, conversationId, patch = {}) {
  const idx = list.findIndex((s) => s.userId === userId && s.conversationId === conversationId)
  if (idx === -1) {
    return [...list, { userId, conversationId, pinned: false, muted: false, archived: false, lastReadAt: 0, ...patch }]
  }
  return list.map((s, i) => (i === idx ? { ...s, ...patch } : s))
}

function previewTextOfMessage(m) {
  if (!m) return ''
  if (m.type === 'image') return m.text || '📷 Zdjęcie'
  if (m.type === 'file') return `📎 ${m.attachment?.name || 'Plik'}`
  if (m.type === 'voice') return '🎤 Wiadomość głosowa'
  return m.text || ''
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function generateReply(responder, rawText, conv, sender) {
  const text = String(rawText || '').toLowerCase()
  const senderFirst = (sender?.name || '').split(' ')[0] || 'Ty'
  const personal = {
    u_anna: [
      'Super, dzięki! 😊',
      'Jasne, zajmę się tym.',
      'Dobrze wiedzieć — zaraz to sprawdzę.',
      'Brzmi jak plan! 💛',
      'Świetnie, odezwę się z aktualizacją.',
    ],
    u_michal: [
      'Okay, dzięki za info.',
      'Zaraz na to zerknę.',
      'Git, wiem co robić.',
      'Dobrze, dam znać po testach.',
      'Brzi to dobrze — działam dalej.',
    ],
    u_kasia: [
      'Dzięki! Dodam to do kampanii. 🚀',
      'Super, działamy dalej 💪',
      'Jasne, przygotuję krótkie podsumowanie.',
      'Świetnie, właśnie o to chodziło!',
    ],
    u_tomasz: [
      'Dzięki, zrobię kilka ujęć i podeślę.',
      'Dobrze, przygotuję kadry w tej konwencji.',
      'Jasne, wieczorem wrzucę zdjęcia.',
    ],
    u_mama: [
      'Dobrze kochanie, uważaj na siebie 💛',
      'Dzięki, że dałeś znać. Do zobaczenia!',
      'Ucałuj wszystkich i jedz ciepłą obiad!',
    ],
    u_natalia: [
      'Dzięki za wiadomość!',
      'Jasne, odezwę się niedługo.',
      'Super, dzięki!',
    ],
  }

  if (responder.id === 'u_orbit') {
    if (/pomoc|pomóż|problem|nie działa|błąd/.test(text)) {
      return 'Chętnie pomogę! Opisz krótko sytuację, a wskażę najlepsze rozwiązanie. Możesz też zajrzeć do Ustawień → Powiadomienia.'
    }
    if (/połączen|wideo|video|call|zadzwoń|dzwoni/.test(text)) {
      return 'Aby przetestować połączenie, przejdź do zakładki „Połączenia” i wybierz „Rozmowa wideo” w sekcji testu połączenia przychodzącego. 🎥'
    }
    if (/admin|panel|histori/.test(text)) {
      return `Panel administratora jest dostępny wyłącznie dla konta ${ADMIN_EMAIL}. Pozostali użytkownicy widzą tylko swoje rozmowy.`
    }
    if (/dzień dobry|cześć|hej|witaj|hello/.test(text)) {
      return `Cześć ${senderFirst}! 👋 Miło Cię widzieć w Orbit. W czym mogę pomóc?`
    }
    return pickRandom([
      'Dzięki za wiadomość! Zespół Orbit jest do Twojej dyspozycji. ✨',
      'Otrzymaliśmy Twoją wiadomość. Daj znać, jeśli potrzebujesz wsparcia w konkretnej funkcji.',
      'Wszystko działa poprawnie. Jeśli masz pytanie o Orbit, śmiało pisz!',
    ])
  }

  if (/\b(dziękuj|dzieki|dzięki|dziekuje|thanks|thx)\b/.test(text)) {
    return pickRandom(['Nie ma za co! 😊', 'Cała przyjemność po mojej stronie!', 'Zawsze do usług 💛', 'Drobiazg, w razie czego pisz!'])
  }
  if (/\b(do zobaczenia|na razie|pa pa|trzymaj się)\b/.test(text)) {
    return pickRandom(['Do zobaczenia! 👋', 'Trzymaj się! Do szybkiego!', 'Pa, miłego dnia! 😊'])
  }
  if (/\b(dobranoc|dobrej nocy)\b/.test(text)) {
    return pickRandom(['Dobranoc! 🌙', 'Słodkich snów!', 'Dobrej nocy, do jutra 👋'])
  }
  if (/^(cześć|czesc|hej|hejka|siema|witaj|hello|hi|yo)\b/.test(text)) {
    return pickRandom([`Cześć ${senderFirst}! Co słychać? 😊`, 'Hej! Miło Cię słyszeć.', 'Cześć! Właśnie o Tobie myślałem/a. Co nowego?', 'Hejka! Jak mija dzień?'])
  }
  if (/spotkan|zebran|czwart|piątek|piatek|jutro|poniedział|godzin|kalendarz/.test(text)) {
    return pickRandom(['Mi pasuje, wpiszmy to do kalendarza. 📅', 'Dobrze, zarezerwuję sobie ten termin.', 'Jasne, potwierdzę jeszcze rano.', 'Pasuje! Przygotuję krótkie podsumowanie.'])
  }
  if (/połączen|wideo|video|zadzwoń|zadzwon|call|kamera|mikrofon/.test(text)) {
    return pickRandom(['Jasne, możemy zadzwonić — wybierz rozmowę wideo w nagłówku czatu. 🎥', 'Świetnie, chętnie sprawdzę połączenie na żywo.', 'Dobra, odezwę się przez połączenie za chwilę.'])
  }
  if (/plik|dokument|raport|prezentac|makiet|design|projekt/.test(text)) {
    return pickRandom(['Dzięki! Zajrzę do pliku i dam znać.', 'Super, wrzucę uwagi wieczorem.', 'Wygląda dobrze — mam tylko drobne sugestie.', 'Poszło? Sprawdzę i odpiszę.'])
  }
  if (/pomoc|pomóż|problem|nie działa|błąd/.test(text)) {
    return pickRandom(['Spokojnie, sprawdźmy to razem. Co dokładnie się dzieje?', 'Już się tym zajmuję — wrócę z odpowiedzią.', 'Dzięki za zgłoszenie, popatrzę na to za chwilę.'])
  }
  if (/\?\s*$/.test(text) || /^(czy|jak|kiedy|gdzie|co|dlaczego|po co|kto)\b/.test(text)) {
    return pickRandom(['Dobre pytanie — sprawdzę i dam znać.', 'Myślę, że tak. Daj mi chwilę, żeby to potwierdzić.', 'Jeszcze nie wiem, ale odezwę się, gdy będę miał odpowiedź.', 'Tak, wszystko idzie zgodnie z planem.'])
  }
  if (conv?.type === 'group') {
    return pickRandom([`Dzięki ${senderFirst}, dobra robota! 👌`, 'Zgadzam się z przedmówcą.', 'Notuję i działam dalej.', 'Świetnie, trzymam kciuki!'])
  }
  return pickRandom(personal[responder.id] || ['Super, dzięki za wiadomość!', 'Dobrze wiedzieć, odezwę się wkrótce.', 'Jasne, brzmi dobrze. 👍', 'Dzięki! Miło, że napisałeś.'])
}

const TOAST_ICONS = {
  success: CheckCircle2,
  error: AlertTriangle,
  warning: AlertTriangle,
  info: Info,
  message: MessageCircle,
}

export default function App() {
  const [state, setState] = useState(loadState)
  const [prefs, setPrefs] = useState(loadPrefs)
  const [sessionId, setSessionId] = useState(loadSession)
  const [activeTab, setActiveTab] = useState('chats')
  const [activeConvId, setActiveConvId] = useState(null)
  const [infoOpen, setInfoOpen] = useState(false)
  const [typing, setTyping] = useState({})
  const [call, setCall] = useState(null)
  const [toasts, setToasts] = useState([])
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifPermission, setNotifPermission] = useState(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported',
  )

  const stateRef = useRef(state)
  stateRef.current = state
  const prefsRef = useRef(prefs)
  prefsRef.current = prefs
  const sessionRef = useRef(sessionId)
  sessionRef.current = sessionId
  const activeTabRef = useRef(activeTab)
  activeTabRef.current = activeTab
  const activeConvRef = useRef(activeConvId)
  activeConvRef.current = activeConvId
  const callRef = useRef(call)
  callRef.current = call

  const channelRef = useRef(null)
  const remoteApplyRef = useRef(false)
  const replyTimersRef = useRef({})
  const notifPanelRef = useRef(null)

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === sessionId) || null,
    [state.users, sessionId],
  )
  const isAdmin = Boolean(currentUser && isAdminEmail(currentUser.email))

  // ── Toasty ───────────────────────────────────────────────────────────────
  const pushToast = useCallback((toast) => {
    const id = uid('toast')
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), toast.type === 'error' ? 6200 : 4800)
  }, [])

  const dismissToast = useCallback((id) => setToasts((prev) => prev.filter((t) => t.id !== id)), [])

  const notifyBrowser = useCallback((title, body) => {
    if (!prefsRef.current.desktopNotifications) return
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
    try {
      const n = new Notification(title, { body, tag: `orbit-${Date.now()}`, silent: true })
      n.onclick = () => {
        window.focus()
        n.close()
      }
    } catch {
      /* przeglądarka może blokować notifications */
    }
  }, [])

  // ── Synchronizacja między kartami + localStorage ─────────────────────────
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return undefined
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channelRef.current = channel
    channel.onmessage = (event) => {
      if (event.data?.type === 'orbit-state' && event.data.state) {
        remoteApplyRef.current = true
        setState(event.data.state)
      }
    }
    return () => {
      channel.close()
      channelRef.current = null
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* przekroczony limit pamięci — działamy dalej w pamięci sesji */
    }
    if (remoteApplyRef.current) {
      remoteApplyRef.current = false
      return
    }
    try {
      channelRef.current?.postMessage({ type: 'orbit-state', state })
    } catch {
      /* kanał może być już zamknięty */
    }
  }, [state])

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
    } catch {
      /* ignore */
    }
    document.documentElement.dataset.theme = prefs.theme
  }, [prefs])

  // ── Wylogowanie przy zablokowanym koncie ─────────────────────────────────
  useEffect(() => {
    if (!sessionId) return
    if (currentUser && currentUser.status !== 'blocked') return
    if (currentUser?.status === 'blocked') {
      pushToast({
        type: 'error',
        title: 'Konto zostało zablokowane',
        body: `Dostęp do Orbit został odebrany przez administratora. Kontakt: ${ADMIN_EMAIL}.`,
      })
    }
    try { localStorage.removeItem(SESSION_KEY) } catch { /* ignore */ }
    setSessionId(null)
    setActiveTab('chats')
    setActiveConvId(null)
    setInfoOpen(false)
    setCall(null)
  }, [sessionId, currentUser, pushToast])

  // ── Tytuł dokumentu ───────────────────────────────────────────────────────
  const totalUnreadChats = useMemo(() => {
    if (!currentUser) return 0
    let total = 0
    for (const conv of state.conversations) {
      if (!conv.participantIds.includes(currentUser.id)) continue
      const st = state.conversationStates.find((s) => s.userId === currentUser.id && s.conversationId === conv.id)
      if (st?.archived) continue
      total += state.messages.filter((m) => m.conversationId === conv.id && m.senderId !== currentUser.id && m.createdAt > (st?.lastReadAt || 0) && !m.deleted).length
    }
    return total
  }, [state.conversations, state.conversationStates, state.messages, currentUser])

  useEffect(() => {
    document.title = currentUser && totalUnreadChats > 0 ? `(${totalUnreadChats}) Orbit — rozmowy bliżej ludzi` : 'Orbit — rozmowy bliżej ludzi'
  }, [currentUser, totalUnreadChats])

  // ── Autoryzacja ───────────────────────────────────────────────────────────
  const login = useCallback(async (identifier, password) => {
    const live = stateRef.current
    const user = findUserByLogin(live.users, identifier)
    if (!user) return { ok: false, error: 'Nie znaleziono konta z podanym e-mailem lub numerem telefonu.' }
    if (user.password !== password) return { ok: false, error: 'Nieprawidłowe hasło. Sprawdź je i spróbuj ponownie.' }
    if (user.status === 'blocked') {
      return { ok: false, error: `To konto zostało zablokowane przez administratora. Skontaktuj się z pomocą: ${ADMIN_EMAIL}.` }
    }
    if (!user.verified) return { ok: false, error: 'Konto nie zostało jeszcze potwierdzone. Dokończ weryfikację, aby się zalogować.' }

    try { localStorage.setItem(SESSION_KEY, user.id) } catch { /* ignore */ }
    sessionRef.current = user.id
    setSessionId(user.id)
    setActiveConvId(findDefaultConversation(user.id, live))
    setActiveTab('chats')
    setInfoOpen(false)
    setNotifOpen(false)
    setTyping({})
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === user.id ? { ...u, lastSeen: Date.now() } : u)),
    }))
    playTone('connect', prefsRef.current.soundEnabled)
    return { ok: true, user }
  }, [])

  const registerUser = useCallback(async (payload) => {
    const live = stateRef.current
    const email = (payload.email || '').trim().toLowerCase()
    const phone = (payload.phone || '').trim()
    if (email) {
      if (isAdminEmail(email)) return { ok: false, error: `Adres ${ADMIN_EMAIL} jest zarezerwowany dla administratora systemu.` }
      if (live.users.some((u) => u.email && u.email.toLowerCase() === email)) {
        return { ok: false, error: 'Konto z tym adresem e-mail już istnieje. Zaloguj się lub odzyskaj hasło.' }
      }
    }
    if (phone) {
      const digits = phoneDigits(phone).slice(-9)
      if (digits.length < 9) return { ok: false, error: 'Numer telefonu jest nieprawidłowy.' }
      if (live.users.some((u) => u.phone && phoneDigits(u.phone).slice(-9) === digits)) {
        return { ok: false, error: 'Konto z tym numerem telefonu już istnieje. Zaloguj się lub odzyskaj hasło.' }
      }
    }
    const now = Date.now()
    const newUser = {
      id: uid('u'),
      name: payload.name.trim(),
      email,
      phone,
      password: payload.password,
      role: 'user',
      verified: true,
      verifyMethod: payload.method === 'phone' ? 'phone' : 'email',
      status: 'active',
      avatarTheme: AVATAR_GRADIENTS[Math.floor(Math.random() * (AVATAR_GRADIENTS.length - 1))],
      avatarUrl: null,
      about: 'Nowy w Orbit 👋',
      lastSeen: now,
      createdAt: now,
    }
    const convId = uid('conv')
    const firstName = newUser.name.split(' ')[0]
    const msg1 = {
      id: uid('m'),
      conversationId: convId,
      senderId: 'u_orbit',
      createdAt: now - 3000,
      type: 'text',
      status: 'read',
      text: `Cześć ${firstName}! 👋 Witaj w Orbit. Twój ${newUser.verifyMethod === 'phone' ? 'numer telefonu' : 'adres e-mail'} został potwierdzony, a konto jest w pełni aktywne.`,
    }
    const msg2 = {
      id: uid('m'),
      conversationId: convId,
      senderId: 'u_orbit',
      createdAt: now - 1200,
      type: 'text',
      status: 'read',
      text: 'Od teraz możesz prowadzić czaty prywatne i grupowe, dzwonić oraz rozmawiać wideo. Zajrzyj do zakładki „Połączenia”, aby przetestować połączenie przychodzące. 🎥',
    }
    const conv = {
      id: convId,
      type: 'dm',
      participantIds: [newUser.id, 'u_orbit'],
      createdAt: now - 3000,
      updatedAt: now - 1200,
    }
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      conversations: [conv, ...prev.conversations],
      conversationStates: [
        ...prev.conversationStates,
        { userId: newUser.id, conversationId: convId, pinned: false, muted: false, archived: false, lastReadAt: 0 },
        { userId: 'u_orbit', conversationId: convId, pinned: false, muted: false, archived: false, lastReadAt: now },
      ],
      messages: [...prev.messages, msg1, msg2],
      notifications: [
        ...prev.notifications,
        {
          id: uid('n'),
          userId: newUser.id,
          type: 'system',
          title: 'Konto aktywowane 🎉',
          body: 'Witaj w Orbit! Twoje konto zostało potwierdzone i jest gotowe do rozmów.',
          conversationId: null,
          actorId: null,
          createdAt: now,
          read: false,
        },
        {
          id: uid('n'),
          userId: newUser.id,
          type: 'message',
          title: 'Orbit Oficjalny',
          body: 'Cześć! Witaj w Orbit — zajrzyj do naszej wiadomości powitalnej.',
          conversationId: convId,
          actorId: 'u_orbit',
          createdAt: now - 1000,
          read: false,
        },
      ],
    }))
    return { ok: true, user: newUser }
  }, [])

  const resetPassword = useCallback((userId, newPassword) => {
    const live = stateRef.current
    if (!live.users.some((u) => u.id === userId)) return { ok: false, error: 'Nie znaleziono konta.' }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, password: newPassword } : u)),
    }))
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    const live = stateRef.current
    const me = live.users.find((u) => u.id === sessionRef.current)
    Object.values(replyTimersRef.current).forEach((t) => {
      clearTimeout(t.t1)
      if (t.t2) clearTimeout(t.t2)
    })
    replyTimersRef.current = {}
    try { localStorage.removeItem(SESSION_KEY) } catch { /* ignore */ }
    if (me) {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === me.id ? { ...u, lastSeen: Date.now() } : u)),
      }))
    }
    setSessionId(null)
    sessionRef.current = null
    setActiveTab('chats')
    setActiveConvId(null)
    setInfoOpen(false)
    setNotifOpen(false)
    setTyping({})
    setCall(null)
  }, [])

  // ── Odczyt rozmów / powiadomień ───────────────────────────────────────────
  const markConversationRead = useCallback((convId, userId) => {
    const live = stateRef.current
    const conv = live.conversations.find((c) => c.id === convId)
    if (!conv || !conv.participantIds.includes(userId)) return
    const list = live.messages.filter((m) => m.conversationId === convId)
    const st = live.conversationStates.find((s) => s.userId === userId && s.conversationId === convId)
    const hasUnread = list.some((m) => m.senderId !== userId && m.createdAt > (st?.lastReadAt || 0)) ||
      live.notifications.some((n) => n.userId === userId && n.conversationId === convId && !n.read)
    if (!hasUnread) return
    const now = Date.now()
    setState((prev) => ({
      ...prev,
      conversationStates: upsertConvState(prev.conversationStates, userId, convId, { lastReadAt: now }),
      notifications: prev.notifications.map((n) =>
        n.userId === userId && n.conversationId === convId && !n.read ? { ...n, read: true } : n,
      ),
    }))
  }, [])

  useEffect(() => {
    if (!currentUser || activeTab !== 'chats' || !activeConvId) return
    markConversationRead(activeConvId, currentUser.id)
  }, [currentUser, activeTab, activeConvId, state.messages.length, markConversationRead])

  const notifications = useMemo(() => {
    if (!currentUser) return []
    return state.notifications
      .filter((n) => n.userId === currentUser.id)
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [state.notifications, currentUser])

  const unreadNotifCount = notifications.filter((n) => !n.read).length

  const markNotificationRead = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    const me = sessionRef.current
    if (!me) return
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.userId === me && !n.read ? { ...n, read: true } : n)),
    }))
  }, [])

  const openNotification = useCallback((notif) => {
    const me = sessionRef.current
    const live = stateRef.current
    const meUser = live.users.find((u) => u.id === me)
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === notif.id ? { ...n, read: true } : n)),
    }))
    setNotifOpen(false)
    if (notif.conversationId) {
      const conv = live.conversations.find((c) => c.id === notif.conversationId)
      if (conv && conv.participantIds.includes(me)) {
        setActiveTab('chats')
        setActiveConvId(conv.id)
        setInfoOpen(false)
      } else if (meUser && isAdminEmail(meUser.email)) {
        setActiveTab('admin')
      }
    }
  }, [])

  // Zamknięcie panelu powiadomień po kliknięciu poza nim / Escape
  useEffect(() => {
    if (!notifOpen) return undefined
    const onDown = (e) => {
      if (notifPanelRef.current?.contains(e.target)) return
      if (e.target.closest?.('[data-notif-trigger]')) return
      setNotifOpen(false)
    }
    const onKey = (e) => { if (e.key === 'Escape') setNotifOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [notifOpen])

  // ── Wiadomości ────────────────────────────────────────────────────────────
  const scheduleAutoReply = useCallback((convId, sourceMsg, sender) => {
    const live = stateRef.current
    const conv = live.conversations.find((c) => c.id === convId)
    if (!conv || conv.type === 'saved') return
    const candidates = conv.participantIds
      .filter((id) => id !== sender.id && id !== 'u_admin')
      .map((id) => live.users.find((u) => u.id === id))
      .filter((u) => u && u.status === 'active')
    if (!candidates.length) return
    const responder = conv.type === 'dm' ? candidates[0] : pickRandom(candidates)
    const existing = replyTimersRef.current[convId]
    if (existing) {
      clearTimeout(existing.t1)
      if (existing.t2) clearTimeout(existing.t2)
    }
    const t1 = setTimeout(() => {
      setTyping((prev) => ({ ...prev, [convId]: responder.id }))
      const t2 = setTimeout(() => {
        setTyping((prev) => {
          if (prev[convId] !== responder.id) return prev
          const next = { ...prev }
          delete next[convId]
          return next
        })
        delete replyTimersRef.current[convId]
        const latest = stateRef.current
        const liveConv = latest.conversations.find((c) => c.id === convId)
        const liveResponder = latest.users.find((u) => u.id === responder.id)
        if (!liveConv || !liveResponder || liveResponder.status !== 'active') return
        const text = generateReply(liveResponder, sourceMsg.text || '', liveConv, sender)
        const now = Date.now()
        const replyMsg = {
          id: uid('m'),
          conversationId: convId,
          senderId: liveResponder.id,
          createdAt: now,
          type: 'text',
          text,
          status: 'read',
        }
        const title = liveConv.type === 'group' ? liveConv.name : liveResponder.name
        const body = liveConv.type === 'group' ? `${liveResponder.name.split(' ')[0]}: ${text}` : text
        const notif = {
          id: uid('n'),
          userId: sender.id,
          type: 'message',
          title,
          body,
          conversationId: convId,
          actorId: liveResponder.id,
          createdAt: now,
          read: false,
        }
        setState((prev) => ({
          ...prev,
          messages: [...prev.messages, replyMsg],
          conversations: prev.conversations.map((c) => (c.id === convId ? { ...c, updatedAt: now } : c)),
          notifications: [...prev.notifications, notif],
        }))
        const currentlyViewing =
          sessionRef.current === sender.id &&
          activeTabRef.current === 'chats' &&
          activeConvRef.current === convId &&
          typeof document !== 'undefined' &&
          document.visibilityState === 'visible'
        if (!currentlyViewing && sessionRef.current === sender.id) {
          pushToast({
            type: 'message',
            title: liveConv.type === 'group' ? `${liveConv.name} · ${liveResponder.name.split(' ')[0]}` : liveResponder.name,
            body: text,
            avatarUserId: liveResponder.id,
            conversationId: convId,
          })
          notifyBrowser(title, body)
        }
        playTone('message', prefsRef.current.soundEnabled)
      }, 1400 + Math.random() * 900)
      replyTimersRef.current[convId] = { t1, t2 }
    }, 550)
    replyTimersRef.current[convId] = { t1, t2: null }
  }, [notifyBrowser, pushToast])

  const sendMessage = useCallback((convId, payload) => {
    const live = stateRef.current
    const user = live.users.find((u) => u.id === sessionRef.current)
    const conv = live.conversations.find((c) => c.id === convId)
    if (!user || !conv || !conv.participantIds.includes(user.id)) return null
    const now = Date.now()
    const msg = {
      id: uid('m'),
      conversationId: convId,
      senderId: user.id,
      createdAt: now,
      type: payload.type || 'text',
      text: payload.text || '',
      status: conv.type === 'saved' ? 'read' : 'sent',
      replyTo: payload.replyTo || null,
      attachment: payload.attachment || null,
      reactions: [],
    }
    const body = previewTextOfMessage(msg)
    const recipients = conv.participantIds.filter((id) => id !== user.id)
    const newNotifs = recipients.map((rid) => ({
      id: uid('n'),
      userId: rid,
      type: 'message',
      title: conv.type === 'group' ? conv.name : user.name,
      body: conv.type === 'group' ? `${user.name.split(' ')[0]}: ${body}` : body,
      conversationId: convId,
      actorId: user.id,
      createdAt: now,
      read: false,
    }))
    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, msg],
      conversations: prev.conversations.map((c) => (c.id === convId ? { ...c, updatedAt: now } : c)),
      conversationStates: upsertConvState(prev.conversationStates, user.id, convId, { lastReadAt: now }),
      notifications: [...prev.notifications, ...newNotifs],
    }))
    playTone('send', prefsRef.current.soundEnabled)

    if (conv.type !== 'saved') {
      setTimeout(() => {
        setState((prev) => ({
          ...prev,
          messages: prev.messages.map((m) => (m.id === msg.id && m.status === 'sent' ? { ...m, status: 'delivered' } : m)),
        }))
      }, 650)
      setTimeout(() => {
        setState((prev) => ({
          ...prev,
          messages: prev.messages.map((m) => (m.id === msg.id && m.status !== 'read' ? { ...m, status: 'read' } : m)),
        }))
      }, 1900)
      scheduleAutoReply(convId, msg, user)
    }
    return msg
  }, [scheduleAutoReply])

  const editMessage = useCallback((messageId, newText) => {
    const me = sessionRef.current
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) =>
        m.id === messageId && m.senderId === me && !m.deleted ? { ...m, text: newText, editedAt: Date.now() } : m,
      ),
    }))
  }, [])

  const deleteMessage = useCallback((messageId) => {
    const me = sessionRef.current
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) =>
        m.id === messageId && m.senderId === me
          ? { ...m, deleted: true, text: '', attachment: null, replyTo: null, reactions: [] }
          : m,
      ),
    }))
  }, [])

  const toggleReaction = useCallback((messageId, emoji) => {
    const me = sessionRef.current
    if (!me) return
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => {
        if (m.id !== messageId || m.deleted) return m
        const reactions = m.reactions || []
        const existing = reactions.find((r) => r.emoji === emoji)
        let next
        if (existing) {
          const mine = existing.users.includes(me)
          next = reactions
            .map((r) => (r.emoji !== emoji ? r : { ...r, users: mine ? r.users.filter((id) => id !== me) : [...r.users, me] }))
            .filter((r) => r.users.length > 0)
        } else {
          next = [...reactions, { emoji, users: [me] }]
        }
        return { ...m, reactions: next }
      }),
    }))
  }, [])

  const toggleConversationFlag = useCallback((convId, flag) => {
    const me = sessionRef.current
    if (!me) return
    const live = stateRef.current
    const st = live.conversationStates.find((s) => s.userId === me && s.conversationId === convId)
    const current = st ? Boolean(st[flag]) : false
    setState((prev) => ({
      ...prev,
      conversationStates: upsertConvState(prev.conversationStates, me, convId, { [flag]: !current }),
    }))
  }, [])

  // ── Nowe rozmowy ──────────────────────────────────────────────────────────
  const ensureDm = useCallback((targetUserId) => {
    const live = stateRef.current
    const me = sessionRef.current
    if (!me || me === targetUserId) return null
    const existing = live.conversations.find(
      (c) => c.type === 'dm' && c.participantIds.length === 2 && c.participantIds.includes(me) && c.participantIds.includes(targetUserId),
    )
    if (existing) return existing
    const now = Date.now()
    const conv = { id: uid('conv'), type: 'dm', participantIds: [me, targetUserId], createdAt: now, updatedAt: now }
    setState((prev) => ({
      ...prev,
      conversations: [conv, ...prev.conversations],
      conversationStates: [
        ...prev.conversationStates,
        { userId: me, conversationId: conv.id, pinned: false, muted: false, archived: false, lastReadAt: now },
        { userId: targetUserId, conversationId: conv.id, pinned: false, muted: false, archived: false, lastReadAt: 0 },
      ],
    }))
    return conv
  }, [])

  const createConversation = useCallback((type, data = {}) => {
    const me = sessionRef.current
    if (!me) return null
    if (type === 'dm') {
      const target = data.participantIds?.[0]
      const conv = ensureDm(target)
      if (!conv) return null
      setActiveTab('chats')
      setActiveConvId(conv.id)
      setInfoOpen(false)
      return conv.id
    }
    const now = Date.now()
    const conv = {
      id: uid('conv'),
      type: 'group',
      name: data.name,
      participantIds: [me, ...(data.participantIds || []).filter((id) => id !== me)],
      avatarTheme: AVATAR_GRADIENTS[Math.floor(Math.random() * (AVATAR_GRADIENTS.length - 1))],
      about: 'Nowa grupa w Orbit',
      createdAt: now,
      updatedAt: now,
    }
    setState((prev) => ({
      ...prev,
      conversations: [conv, ...prev.conversations],
      conversationStates: [
        ...prev.conversationStates,
        ...conv.participantIds.map((pid) => ({
          userId: pid,
          conversationId: conv.id,
          pinned: false,
          muted: false,
          archived: false,
          lastReadAt: pid === me ? now : 0,
        })),
      ],
    }))
    setActiveTab('chats')
    setActiveConvId(conv.id)
    setInfoOpen(false)
    pushToast({ type: 'success', title: 'Grupa utworzona', body: `„${conv.name}” jest gotowa do rozmowy.` })
    return conv.id
  }, [ensureDm, pushToast])

  const startConversationWith = useCallback((userId) => {
    const live = stateRef.current
    const target = live.users.find((u) => u.id === userId)
    if (!target) return
    if (target.status === 'blocked') {
      pushToast({ type: 'error', title: 'Nie można rozpocząć rozmowy', body: 'To konto zostało zablokowane przez administratora.' })
      return
    }
    createConversation('dm', { participantIds: [userId] })
  }, [createConversation, pushToast])

  // ── Zgłoszenia ────────────────────────────────────────────────────────────
  const reportUser = useCallback((payload) => {
    const live = stateRef.current
    const me = live.users.find((u) => u.id === sessionRef.current)
    if (!me || !payload.targetUserId) return
    const target = live.users.find((u) => u.id === payload.targetUserId)
    const now = Date.now()
    const report = {
      id: uid('r'),
      reporterId: me.id,
      targetUserId: payload.targetUserId,
      messageId: payload.messageId || null,
      conversationId: payload.conversationId || null,
      reason: payload.reason || 'Inne naruszenie zasad',
      details: payload.details || 'Brak dodatkowego opisu.',
      severity: payload.reason === 'Podejrzane źródło / próba oszustwa' || payload.reason === 'Nękanie lub obraźliwe treści' ? 'high' : 'medium',
      status: 'open',
      createdAt: now,
      resolvedAt: null,
      resolution: '',
    }
    const adminNotif = {
      id: uid('n'),
      userId: 'u_admin',
      type: 'report',
      title: 'Nowe zgłoszenie użytkownika',
      body: `${me.name} zgłosił(a) ${target?.name || 'użytkownika'}: ${report.reason}`,
      conversationId: report.conversationId,
      actorId: me.id,
      createdAt: now,
      read: false,
    }
    setState((prev) => ({
      ...prev,
      reports: [report, ...prev.reports],
      notifications: [...prev.notifications, adminNotif],
    }))
    pushToast({
      type: 'success',
      title: 'Zgłoszenie wysłane',
      body: 'Administrator otrzymał zgłoszenie wraz z dostępem do historii rozmowy i podejmie decyzję.',
    })
  }, [pushToast])

  // ── Połączenia ────────────────────────────────────────────────────────────
  const startCall = useCallback((convId, type) => {
    const live = stateRef.current
    const me = sessionRef.current
    const conv = live.conversations.find((c) => c.id === convId)
    if (!conv || conv.type === 'saved') return
    if (callRef.current) return
    if (conv.type === 'dm') {
      const otherId = conv.participantIds.find((id) => id !== me)
      const other = live.users.find((u) => u.id === otherId)
      if (other?.status === 'blocked') {
        pushToast({ type: 'error', title: 'Nie można zadzwonić', body: 'Konto tego użytkownika zostało zablokowane przez administratora.' })
        return
      }
    }
    setCall({ id: uid('call'), conversationId: conv.id, conversation: conv, type, direction: 'outgoing', startedAt: Date.now() })
  }, [pushToast])

  const startCallWithUser = useCallback((userId, type) => {
    const live = stateRef.current
    const target = live.users.find((u) => u.id === userId)
    if (!target) return
    if (target.status === 'blocked') {
      pushToast({ type: 'error', title: 'Nie można zadzwonić', body: 'To konto zostało zablokowane przez administratora.' })
      return
    }
    if (callRef.current) return
    const conv = ensureDm(userId)
    if (!conv) return
    setCall({ id: uid('call'), conversationId: conv.id, conversation: conv, type, direction: 'outgoing', startedAt: Date.now() })
  }, [ensureDm, pushToast])

  const simulateIncomingCall = useCallback((fromUserId, type) => {
    const live = stateRef.current
    const me = live.users.find((u) => u.id === sessionRef.current)
    const caller = live.users.find((u) => u.id === fromUserId)
    if (!me || !caller || callRef.current) return
    const conv = ensureDm(fromUserId)
    if (!conv) return
    setCall({ id: uid('call'), conversationId: conv.id, conversation: conv, type, direction: 'incoming', fromUserId, startedAt: Date.now() })
    notifyBrowser('Połączenie przychodzące', `${caller.name} — ${type === 'video' ? 'rozmowa wideo' : 'połączenie głosowe'}`)
  }, [ensureDm, notifyBrowser])

  const finishCall = useCallback((result) => {
    const current = callRef.current
    if (!current) return
    callRef.current = null
    setCall(null)
    const live = stateRef.current
    const me = live.users.find((u) => u.id === sessionRef.current)
    const conv = live.conversations.find((c) => c.id === current.conversationId) || current.conversation
    if (!me || !conv) return
    const now = Date.now()
    const isVideo = current.type === 'video'
    const mediaWord = isVideo ? 'Rozmowa wideo' : 'Połączenie głosowe'
    const status = result.status
    const duration = result.duration || 0
    const label =
      status === 'answered'
        ? `${isVideo ? '📹' : '📞'} ${mediaWord} · ${formatDuration(duration)}`
        : status === 'missed'
          ? `${isVideo ? '📹' : '📞'} Nieodebrane połączenie ${isVideo ? 'wideo' : 'głosowe'}`
          : status === 'declined'
            ? `${isVideo ? '📹' : '📞'} Połączenie odrzucone`
            : `${isVideo ? '📹' : '📞'} Połączenie anulowane`
    const callerId = current.direction === 'incoming' ? current.fromUserId : me.id
    const callRecord = {
      id: uid('call'),
      conversationId: conv.id,
      callerId,
      calleeIds: conv.participantIds.filter((id) => id !== callerId),
      type: current.type,
      status,
      startedAt: current.startedAt,
      duration: status === 'answered' ? duration : 0,
    }
    const callMsg = {
      id: uid('m'),
      conversationId: conv.id,
      senderId: callerId,
      createdAt: now,
      type: 'call',
      text: label,
      status: 'read',
      call: { type: current.type, status, duration, direction: current.direction },
    }
    const notifs = []
    if (status === 'missed' && current.direction === 'incoming') {
      notifs.push({
        id: uid('n'),
        userId: me.id,
        type: 'call',
        title: 'Nieodebrane połączenie',
        body: `${live.users.find((u) => u.id === current.fromUserId)?.name || 'Rozmówca'} — ${isVideo ? 'rozmowa wideo' : 'połączenie głosowe'}`,
        conversationId: conv.id,
        actorId: current.fromUserId,
        createdAt: now,
        read: false,
      })
    }
    setState((prev) => {
      const hasConv = prev.conversations.some((c) => c.id === conv.id)
      return {
        ...prev,
        conversations: hasConv
          ? prev.conversations.map((c) => (c.id === conv.id ? { ...c, updatedAt: now } : c))
          : [conv, ...prev.conversations],
        conversationStates: upsertConvState(prev.conversationStates, me.id, conv.id, { lastReadAt: now }),
        messages: [...prev.messages, callMsg],
        calls: [...prev.calls, callRecord],
        notifications: [...prev.notifications, ...notifs],
      }
    })
    if (status === 'missed' && current.direction === 'incoming') {
      const caller = live.users.find((u) => u.id === current.fromUserId)
      pushToast({
        type: 'warning',
        title: 'Nieodebrane połączenie',
        body: `${caller?.name || 'Rozmówca'} — ${isVideo ? 'rozmowa wideo' : 'połączenie głosowe'}`,
        avatarUserId: current.fromUserId,
        conversationId: conv.id,
      })
    }
    const viewing =
      activeTabRef.current === 'chats' && activeConvRef.current === conv.id && typeof document !== 'undefined' && document.visibilityState === 'visible'
    if (status === 'answered' && !viewing) {
      pushToast({
        type: 'message',
        title: status === 'answered' && duration > 0 ? 'Rozmowa zakończona' : 'Połączenie zakończone',
        body: `${isVideo ? 'Rozmowa wideo' : 'Połączenie głosowe'} · ${formatDuration(duration)}`,
        conversationId: conv.id,
      })
    }
    playTone('end', prefsRef.current.soundEnabled)
  }, [notifyBrowser, pushToast])

  // ── Ustawienia / profil ───────────────────────────────────────────────────
  const updatePrefs = useCallback((patch) => {
    setPrefs((prev) => ({ ...prev, ...patch }))
  }, [])

  const setBrowserNotifications = useCallback(async (next) => {
    if (!next) {
      setPrefs((prev) => ({ ...prev, desktopNotifications: false }))
      return { ok: true }
    }
    if (typeof Notification === 'undefined') {
      return { ok: false, error: 'Twoja przeglądarka nie obsługuje powiadomień systemowych.' }
    }
    let permission = Notification.permission
    if (permission === 'default') {
      try { permission = await Notification.requestPermission() } catch { permission = 'denied' }
    }
    setNotifPermission(permission)
    if (permission !== 'granted') {
      return { ok: false, error: 'Nie wyrażono zgody na powiadomienia. Możesz włączyć je w ustawieniach witryny w przeglądarce.' }
    }
    setPrefs((prev) => ({ ...prev, desktopNotifications: true }))
    return { ok: true }
  }, [])

  const updateProfile = useCallback((patch) => {
    const me = sessionRef.current
    if (!me) return
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === me ? { ...u, ...patch } : u)),
    }))
  }, [])

  const changePassword = useCallback((currentPassword, newPassword) => {
    const live = stateRef.current
    const me = live.users.find((u) => u.id === sessionRef.current)
    if (!me) return { ok: false, error: 'Brak aktywnej sesji.' }
    if (me.password !== currentPassword) return { ok: false, error: 'Aktualne hasło jest nieprawidłowe.' }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === me.id ? { ...u, password: newPassword } : u)),
    }))
    return { ok: true }
  }, [])

  // ── Panel administratora ──────────────────────────────────────────────────
  const guardAdmin = useCallback(() => {
    const live = stateRef.current
    const me = live.users.find((u) => u.id === sessionRef.current)
    if (!me || !isAdminEmail(me.email)) return null
    return me
  }, [])

  const adminToggleBlock = useCallback((userId) => {
    const admin = guardAdmin()
    if (!admin) return
    const live = stateRef.current
    const target = live.users.find((u) => u.id === userId)
    if (!target || isAdminEmail(target.email)) return
    const nextStatus = target.status === 'active' ? 'blocked' : 'active'
    const now = Date.now()
    const entry = {
      id: uid('a'),
      adminId: admin.id,
      action: nextStatus === 'blocked' ? 'Zablokowano użytkownika' : 'Odblokowano użytkownika',
      detail: `${target.name} (${target.email || target.phone || target.id})`,
      createdAt: now,
    }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u)),
      auditLog: [entry, ...prev.auditLog],
    }))
    pushToast({
      type: nextStatus === 'blocked' ? 'warning' : 'success',
      title: nextStatus === 'blocked' ? 'Konto zablokowane' : 'Konto odblokowane',
      body: nextStatus === 'blocked' ? `${target.name} nie może teraz korzystać z Orbit.` : `${target.name} może ponownie korzystać z Orbit.`,
    })
  }, [guardAdmin, pushToast])

  const adminResolveReport = useCallback((reportId, resolution) => {
    const admin = guardAdmin()
    if (!admin) return
    const live = stateRef.current
    const report = live.reports.find((r) => r.id === reportId)
    if (!report || report.status === 'resolved') return
    const target = live.users.find((u) => u.id === report.targetUserId)
    const now = Date.now()
    const entry = {
      id: uid('a'),
      adminId: admin.id,
      action: 'Rozpatrzono zgłoszenie',
      detail: `Zgłoszenie ${report.id} (${report.reason}) — ${target?.name || 'nieznany użytkownik'}: ${truncate(resolution, 140)}`,
      createdAt: now,
    }
    setState((prev) => ({
      ...prev,
      reports: prev.reports.map((r) =>
        r.id === reportId ? { ...r, status: 'resolved', resolvedAt: now, resolution } : r,
      ),
      auditLog: [entry, ...prev.auditLog],
    }))
    pushToast({ type: 'success', title: 'Zgłoszenie rozwiązane', body: 'Decyzja została zapisana w dzienniku administratora.' })
  }, [guardAdmin, pushToast])

  const adminDeleteMessage = useCallback((messageId) => {
    const admin = guardAdmin()
    if (!admin) return
    const live = stateRef.current
    const msg = live.messages.find((m) => m.id === messageId)
    if (!msg || msg.deleted) return
    const sender = live.users.find((u) => u.id === msg.senderId)
    const conv = live.conversations.find((c) => c.id === msg.conversationId)
    const convName = conv ? (conv.type === 'group' ? conv.name : conv.type === 'saved' ? 'Wiadomości zapisane' : conv.participantIds.map((id) => live.users.find((u) => u.id === id)?.name || '?').join(' ↔ ')) : 'rozmowa'
    const entry = {
      id: uid('a'),
      adminId: admin.id,
      action: 'Usunięto wiadomość (moderacja)',
      detail: `Nadawca: ${sender?.name || 'nieznany'} · ${convName}: ${truncate(msg.text || msg.attachment?.name || 'załącznik', 120)}`,
      createdAt: Date.now(),
    }
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) =>
        m.id === messageId ? { ...m, deleted: true, text: '', attachment: null, replyTo: null, reactions: [] } : m,
      ),
      auditLog: [entry, ...prev.auditLog],
    }))
    pushToast({ type: 'success', title: 'Wiadomość usunięta', body: 'Treść została ukryta przed uczestnikami rozmowy.' })
  }, [guardAdmin, pushToast])

  const adminAddAudit = useCallback((action, detail) => {
    const admin = guardAdmin()
    if (!admin) return
    const entry = { id: uid('a'), adminId: admin.id, action, detail, createdAt: Date.now() }
    setState((prev) => ({ ...prev, auditLog: [entry, ...prev.auditLog] }))
  }, [guardAdmin])

  const setActiveConversation = useCallback((id) => {
    setActiveConvId(id)
    setInfoOpen(false)
  }, [])

  // ── Render ────────────────────────────────────────────────────────────────
  const navItems = useMemo(() => {
    const items = [
      { id: 'chats', label: 'Czaty', icon: MessageCircle, badge: totalUnreadChats },
      { id: 'calls', label: 'Połączenia', icon: PhoneCall },
      { id: 'contacts', label: 'Kontakty', icon: Users },
    ]
    if (isAdmin) items.push({ id: 'admin', label: 'Admin', icon: ShieldCheck })
    items.push({ id: 'settings', label: 'Ustawienia', icon: Settings })
    return items
  }, [isAdmin, totalUnreadChats])

  const callConversation = call ? state.conversations.find((c) => c.id === call.conversationId) || call.conversation : null
  const notifActor = (id) => usersById(state.users).get(id)

  return (
    <div className="app-root">
      {!currentUser ? (
        <AuthScreen
          users={state.users}
          onLogin={login}
          onRegisterUser={registerUser}
          onResetPassword={resetPassword}
        />
      ) : (
        <div className="app-shell">
          <aside className="rail">
            <div className="rail-logo" aria-label="Orbit">
              <Logo size={40} withText={false} />
            </div>
            <nav className="rail-nav" aria-label="Główna nawigacja">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={cx('rail-item', activeTab === item.id && 'is-active')}
                    onClick={() => { setActiveTab(item.id); setNotifOpen(false) }}
                    aria-current={activeTab === item.id ? 'page' : undefined}
                  >
                    <span className="rail-ic">
                      <Icon size={21} strokeWidth={activeTab === item.id ? 2.3 : 1.9} />
                      {item.badge > 0 && <b className="rail-badge">{item.badge > 99 ? '99+' : item.badge}</b>}
                    </span>
                    <span className="rail-label">{item.label}</span>
                  </button>
                )
              })}
            </nav>
            <div className="rail-bottom">
              <button type="button" className="rail-tool" onClick={() => updatePrefs({ theme: prefs.theme === 'dark' ? 'light' : 'dark' })} title={prefs.theme === 'dark' ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'} aria-label="Przełącz motyw">
                {prefs.theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
              </button>
              <button type="button" className="rail-tool" data-notif-trigger onClick={() => setNotifOpen((v) => !v)} title="Powiadomienia" aria-label="Powiadomienia">
                <Bell size={19} />
                {unreadNotifCount > 0 && <b className="rail-badge">{unreadNotifCount > 9 ? '9+' : unreadNotifCount}</b>}
              </button>
              <button type="button" className="rail-me" onClick={() => setActiveTab('settings')} title="Twój profil i ustawienia" aria-label="Twój profil">
                <Avatar user={currentUser} size={40} showStatus presence="online" />
              </button>
              <button type="button" className="rail-tool logout" onClick={logout} title="Wyloguj się" aria-label="Wyloguj się">
                <LogOut size={19} />
              </button>
            </div>
          </aside>

          <button type="button" className="mobile-notif-btn" data-notif-trigger onClick={() => setNotifOpen((v) => !v)} aria-label="Powiadomienia">
            <Bell size={20} />
            {unreadNotifCount > 0 && <b>{unreadNotifCount > 9 ? '9+' : unreadNotifCount}</b>}
          </button>

          <main className="app-main">
            {activeTab === 'chats' && (
              <ChatsView
                currentUser={currentUser}
                users={state.users}
                conversations={state.conversations}
                messages={state.messages}
                conversationStates={state.conversationStates}
                typing={typing}
                activeConversationId={activeConvId}
                onSelectConversation={setActiveConversation}
                infoOpen={infoOpen}
                onToggleInfo={() => setInfoOpen((v) => !v)}
                onSendMessage={sendMessage}
                onEditMessage={editMessage}
                onDeleteMessage={deleteMessage}
                onToggleReaction={toggleReaction}
                onToggleFlag={toggleConversationFlag}
                onCreateConversation={createConversation}
                onStartCall={startCall}
                onReportUser={reportUser}
                onToast={pushToast}
                soundEnabled={prefs.soundEnabled}
              />
            )}
            {activeTab === 'calls' && (
              <CallsView
                currentUser={currentUser}
                users={state.users}
                conversations={state.conversations}
                calls={state.calls}
                onStartCall={startCall}
                onSimulateIncomingCall={simulateIncomingCall}
                onStartCallWithUser={startCallWithUser}
                onOpenConversation={(convId) => { setActiveTab('chats'); setActiveConvId(convId); setInfoOpen(false) }}
              />
            )}
            {activeTab === 'contacts' && (
              <ContactsView
                currentUser={currentUser}
                users={state.users}
                conversations={state.conversations}
                onStartConversationWith={startConversationWith}
                onStartCallWithUser={startCallWithUser}
                onToast={pushToast}
              />
            )}
            {activeTab === 'settings' && (
              <SettingsView
                currentUser={currentUser}
                prefs={prefs}
                onUpdatePrefs={updatePrefs}
                onUpdateProfile={updateProfile}
                onChangePassword={changePassword}
                onSetBrowserNotifications={setBrowserNotifications}
                onLogout={logout}
                onOpenAdmin={() => setActiveTab('admin')}
                onToast={pushToast}
              />
            )}
            {activeTab === 'admin' && (
              isAdmin ? (
                <AdminView
                  currentUser={currentUser}
                  state={state}
                  onToggleBlock={adminToggleBlock}
                  onResolveReport={adminResolveReport}
                  onDeleteMessage={adminDeleteMessage}
                  onAddAudit={adminAddAudit}
                  onToast={pushToast}
                />
              ) : (
                <div className="view-scroll admin-denied">
                  <div className="denied-card">
                    <span className="denied-icon"><ShieldCheck size={38} /></span>
                    <h1>Brak dostępu</h1>
                    <p>Panel administracyjny jest dostępny wyłącznie dla konta <strong>{ADMIN_EMAIL}</strong>.</p>
                  </div>
                </div>
              )
            )}
          </main>
        </div>
      )}

      {notifOpen && currentUser && (
        <aside className="notif-popover" ref={notifPanelRef} aria-label="Centrum powiadomień">
          <header className="notif-head">
            <div>
              <span className="side-kicker">Centrum powiadomień</span>
              <h2>Powiadomienia {unreadNotifCount > 0 && <span className="notif-unread-count">{unreadNotifCount} nowe</span>}</h2>
            </div>
            <button type="button" className="link-btn" onClick={markAllNotificationsRead} disabled={unreadNotifCount === 0}>
              <Check size={14} /> Oznacz wszystkie
            </button>
          </header>
          <div className="notif-list">
            {notifications.length === 0 ? (
              <div className="notif-empty">
                <span><Bell size={22} /></span>
                <strong>Brak powiadomień</strong>
                <p>Gdy ktoś napisze lub zadzwoni, zobaczysz to tutaj.</p>
              </div>
            ) : (
              notifications.map((n) => {
                const actor = n.actorId ? notifActor(n.actorId) : null
                const TypeIcon = n.type === 'call' ? PhoneCall : n.type === 'report' ? ShieldCheck : n.type === 'system' ? Info : MessageCircle
                return (
                  <button key={n.id} type="button" className={cx('notif-item', !n.read && 'is-unread')} onClick={() => openNotification(n)}>
                    {actor ? <Avatar user={actor} size={40} /> : <span className={cx('notif-type-ic', n.type)}><TypeIcon size={18} /></span>}
                    <span className="notif-item-copy">
                      <strong>{n.title}</strong>
                      <span>{n.body}</span>
                      <small>{formatChatTime(n.createdAt)}{n.type === 'call' && ' · połączenie'}{n.type === 'report' && ' · wymaga decyzji'}</small>
                    </span>
                    {!n.read && <i className="unread-dot" />}
                  </button>
                )
              })
            )}
          </div>
          <footer className="notif-foot">
            <span><ShieldCheck size={13} /> Powiadomienia widzisz tylko Ty</span>
            {notifPermission === 'default' && (
              <button
                type="button"
                className="link-btn"
                onClick={async () => {
                  const res = await setBrowserNotifications(true)
                  if (!res.ok) pushToast({ type: 'error', title: 'Powiadomienia niedostępne', body: res.error })
                }}
              >
                Włącz alerty przeglądarki
              </button>
            )}
          </footer>
        </aside>
      )}

      {call && currentUser && (
        <CallOverlay
          key={call.id}
          call={call}
          conversation={callConversation}
          users={state.users}
          currentUser={currentUser}
          soundEnabled={prefs.soundEnabled}
          onFinish={finishCall}
        />
      )}

      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => {
          const Icon = TOAST_ICONS[t.type] || Info
          const actor = t.avatarUserId ? notifActor(t.avatarUserId) : null
          return (
            <div key={t.id} className={cx('toast', `toast-${t.type}`)} role="status">
              {actor ? <Avatar user={actor} size={38} /> : <span className="toast-ic"><Icon size={19} /></span>}
              <div className="toast-copy">
                <strong>{t.title}</strong>
                {t.body && <p>{t.body}</p>}
              </div>
              {t.conversationId && currentUser && (
                <button
                  type="button"
                  className="toast-open"
                  onClick={() => {
                    setActiveTab('chats')
                    setActiveConvId(t.conversationId)
                    setInfoOpen(false)
                    dismissToast(t.id)
                  }}
                >
                  Otwórz
                </button>
              )}
              <button type="button" className="toast-x" onClick={() => dismissToast(t.id)} aria-label="Zamknij powiadomienie"><X size={15} /></button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function usersById(users) {
  return new Map(users.map((u) => [u.id, u]))
}
