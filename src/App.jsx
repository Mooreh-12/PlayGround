import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Gamepad2,
  Info,
  LogOut,
  MessageCircle,
  Moon,
  PhoneCall,
  Settings,
  ShieldCheck,
  Sun,
  Users,
  X,
} from 'lucide-react'
import AuthScreen from './auth/AuthScreen'
import ChatsView from './app/ChatsView'
import CallsView from './app/CallsView'
import ContactsView from './app/ContactsView'
import GamesView from './app/GamesView'
import SettingsView from './app/SettingsView'
import AdminView from './app/AdminView'
import CallOverlay from './app/CallOverlay'
import { Avatar, Logo } from './components/ui'
import { api } from './api'
import { cx, formatChatTime, formatDuration, playTone } from './lib/utils'

const PREFS_KEY = 'orbit_prefs_v1'

const EMPTY_STATE = {
  version: 4,
  users: [],
  conversations: [],
  messages: [],
  conversationStates: [],
  calls: [],
  games: [],
  notifications: [],
  reports: [],
  auditLog: [],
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

function previewTextOfMessage(m) {
  if (!m) return ''
  if (m.type === 'image') return m.text || '📷 Zdjęcie'
  if (m.type === 'file') return `📎 ${m.attachment?.name || 'Plik'}`
  if (m.type === 'voice') return '🎤 Wiadomość głosowa'
  if (m.type === 'call') return m.text || '📞 Połączenie'
  return m.text || ''
}

const TOAST_ICONS = {
  success: CheckCircle2,
  error: AlertTriangle,
  warning: AlertTriangle,
  info: Info,
  message: MessageCircle,
}

let toastSeq = 0

export default function App() {
  const [me, setMe] = useState(null)
  const [state, setState] = useState(EMPTY_STATE)
  const [booting, setBooting] = useState(true)
  const [prefs, setPrefs] = useState(loadPrefs)
  const [activeTab, setActiveTab] = useState('chats')
  const [activeConvId, setActiveConvId] = useState(null)
  const [gamePresetOpponent, setGamePresetOpponent] = useState('')
  const [infoOpen, setInfoOpen] = useState(false)
  const [typing, setTyping] = useState({})
  const [call, setCall] = useState(null)
  const [toasts, setToasts] = useState([])
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifPermission, setNotifPermission] = useState(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported',
  )
  const [iceServers, setIceServers] = useState([{ urls: 'stun:stun.l.google.com:19302' }])

  const stateRef = useRef(state)
  stateRef.current = state
  const meRef = useRef(me)
  meRef.current = me
  const prefsRef = useRef(prefs)
  prefsRef.current = prefs
  const activeTabRef = useRef(activeTab)
  activeTabRef.current = activeTab
  const activeConvRef = useRef(activeConvId)
  activeConvRef.current = activeConvId
  const callRef = useRef(call)
  callRef.current = call

  const notifPanelRef = useRef(null)
  const refreshTimerRef = useRef(null)
  const pendingRefreshRef = useRef(false)
  const typingTimersRef = useRef(new Map())
  const markedUnreadRef = useRef('')
  const callListenersRef = useRef(new Set())

  const currentUser = me

  // ── Toasty ───────────────────────────────────────────────────────────────
  const pushToast = useCallback((toast) => {
    const id = `toast_${Date.now()}_${(toastSeq += 1)}`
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

  const applyPayload = useCallback((data) => {
    if (data?.state) setState({ ...EMPTY_STATE, ...data.state })
    if (data && 'me' in data) setMe(data.me || null)
  }, [])

  // ── Preferencje lokalne ───────────────────────────────────────────────────
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
    } catch {
      /* ignore */
    }
    document.documentElement.dataset.theme = prefs.theme
  }, [prefs])

  // ── Start: sprawdzenie sesji + konfiguracja ───────────────────────────────
  useEffect(() => {
    let alive = true
    api('/state')
      .then((data) => {
        if (!alive) return
        applyPayload(data)
      })
      .catch((err) => {
        if (!alive) return
        if (err.status && err.status !== 401) {
          pushToast({ type: 'error', title: 'Brak połączenia z serwerem', body: err.message })
        }
      })
      .finally(() => {
        if (alive) setBooting(false)
      })
    api('/config')
      .then((data) => {
        if (alive && Array.isArray(data?.iceServers) && data.iceServers.length) setIceServers(data.iceServers)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [applyPayload, pushToast])

  const refreshState = useCallback(async () => {
    try {
      const data = await api('/state')
      applyPayload(data)
    } catch (err) {
      if (err.status === 401) {
        setMe(null)
        setState(EMPTY_STATE)
        callRef.current = null
        setCall(null)
      }
    }
  }, [applyPayload])

  const scheduleRefresh = useCallback(() => {
    if (refreshTimerRef.current) {
      pendingRefreshRef.current = true
      return
    }
    refreshTimerRef.current = setTimeout(() => {
      refreshTimerRef.current = null
      pendingRefreshRef.current = false
      refreshState()
    }, 40)
  }, [refreshState])

  // ── Call events bus (dla CallOverlay) ─────────────────────────────────────
  const subscribeCallEvents = useCallback((handler) => {
    callListenersRef.current.add(handler)
    return () => callListenersRef.current.delete(handler)
  }, [])

  const emitCallEvent = useCallback((event) => {
    for (const handler of callListenersRef.current) {
      try {
        handler(event)
      } catch {
        /* ignore */
      }
    }
  }, [])

  // ── SSE: real-time ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!me?.id) return undefined
    const es = new EventSource('/api/events')
    const parse = (event) => {
      try {
        return JSON.parse(event.data)
      } catch {
        return null
      }
    }

    es.addEventListener('state:changed', () => scheduleRefresh())

    es.addEventListener('message', (event) => {
      const data = parse(event)
      if (!data?.message) return
      const msg = data.message
      const actor = data.actor
      const conv = data.conversation
      if (msg.senderId !== meRef.current?.id) {
        const viewing =
          activeTabRef.current === 'chats' &&
          activeConvRef.current === msg.conversationId &&
          typeof document !== 'undefined' &&
          document.visibilityState === 'visible'
        if (!viewing) {
          const raw = previewTextOfMessage(msg)
          const title = conv?.type === 'group' ? conv.name : actor?.name || 'Nowa wiadomość'
          const body = conv?.type === 'group' ? `${(actor?.name || 'Użytkownik').split(' ')[0]}: ${raw}` : raw
          pushToast({
            type: 'message',
            title,
            body,
            avatarUserId: msg.senderId,
            conversationId: msg.conversationId,
          })
          notifyBrowser(title, body)
          playTone('message', prefsRef.current.soundEnabled)
        }
      }
      scheduleRefresh()
    })

    es.addEventListener('typing', (event) => {
      const data = parse(event)
      if (!data?.conversationId || data.userId === meRef.current?.id) return
      const key = `${data.conversationId}:${data.userId}`
      const existing = typingTimersRef.current.get(key)
      if (existing) clearTimeout(existing)
      setTyping((prev) => {
        if (data.isTyping) return { ...prev, [data.conversationId]: data.userId }
        if (prev[data.conversationId] !== data.userId) return prev
        const next = { ...prev }
        delete next[data.conversationId]
        return next
      })
      if (data.isTyping) {
        const timer = setTimeout(() => {
          typingTimersRef.current.delete(key)
          setTyping((prev) => {
            if (prev[data.conversationId] !== data.userId) return prev
            const next = { ...prev }
            delete next[data.conversationId]
            return next
          })
        }, 6000)
        typingTimersRef.current.set(key, timer)
      } else {
        typingTimersRef.current.delete(key)
      }
    })

    es.addEventListener('presence', (event) => {
      const data = parse(event)
      if (!data?.userId) return
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === data.userId ? { ...u, lastSeen: data.lastSeen, showOnline: data.showOnline } : u,
        ),
      }))
    })

    es.addEventListener('notification', (event) => {
      const data = parse(event)
      if (data?.type === 'game' && data.title) {
        pushToast({ type: 'info', title: data.title, body: data.body })
        playTone('message', prefsRef.current.soundEnabled)
      }
      scheduleRefresh()
    })

    es.addEventListener('call:incoming', (event) => {
      const data = parse(event)
      if (!data?.call) return
      if (callRef.current) {
        api(`/calls/${data.call.id}/decline`, { method: 'POST' }).catch(() => {})
        return
      }
      const nextCall = {
        ...data.call,
        direction: 'incoming',
        fromUserId: data.call.callerId,
        conversation: data.conversation,
        caller: data.caller,
      }
      callRef.current = nextCall
      setCall(nextCall)
      notifyBrowser(
        'Połączenie przychodzące',
        `${data.caller?.name || 'Rozmówca'} — ${data.call.type === 'video' ? 'rozmowa wideo' : 'połączenie głosowe'}`,
      )
    })

    es.addEventListener('call:accepted', (event) => {
      const data = parse(event)
      if (!data?.call) return
      if (callRef.current?.id === data.call.id) {
        const next = { ...callRef.current, answeredAt: data.call.answeredAt, status: 'answered' }
        callRef.current = next
        setCall(next)
      }
      emitCallEvent({ type: 'call:accepted', ...data })
    })

    es.addEventListener('call:ended', (event) => {
      const data = parse(event)
      if (!data?.callId) return
      const current = callRef.current
      if (current?.id === data.callId) {
        callRef.current = null
        setCall(null)
        const record = data.call
        const isVideo = record?.type === 'video'
        const word = isVideo ? 'Rozmowa wideo' : 'Połączenie głosowe'
        if (record?.status === 'missed') {
          const outgoing = record.callerId === meRef.current?.id
          pushToast({
            type: 'warning',
            title: outgoing ? 'Brak odpowiedzi' : 'Nieodebrane połączenie',
            body: outgoing ? `${word} — rozmówca nie odebrał` : `${word} — nie odebrano`,
            conversationId: data.conversationId,
            avatarUserId: outgoing ? undefined : record.callerId,
          })
        } else if (record?.status === 'declined') {
          pushToast({
            type: 'info',
            title: 'Połączenie odrzucone',
            body: `${word} nie zostało odebrane`,
            conversationId: data.conversationId,
          })
        } else if (record?.status === 'answered') {
          pushToast({
            type: 'info',
            title: 'Rozmowa zakończona',
            body: `${word} · ${formatDuration(record.duration || 0)}`,
            conversationId: data.conversationId,
          })
        }
        playTone('end', prefsRef.current.soundEnabled)
      }
      emitCallEvent({ type: 'call:ended', ...data })
      scheduleRefresh()
    })

    es.addEventListener('call:signal', (event) => {
      const data = parse(event)
      if (!data) return
      emitCallEvent({ type: 'call:signal', ...data })
    })

    es.addEventListener('session:revoked', (event) => {
      const data = parse(event)
      pushToast({
        type: 'error',
        title: 'Konto zostało zablokowane',
        body: data?.reason || 'Dostęp do Orbit został odebrany przez administratora.',
      })
      callRef.current = null
      setCall(null)
      setMe(null)
      setState(EMPTY_STATE)
      setActiveTab('chats')
      setActiveConvId(null)
      setInfoOpen(false)
    })

    return () => {
      es.close()
    }
  }, [me?.id, emitCallEvent, notifyBrowser, pushToast, scheduleRefresh])

  // Sprzątanie timerów przy wylogowaniu
  useEffect(() => {
    if (me?.id) return undefined
    for (const timer of typingTimersRef.current.values()) clearTimeout(timer)
    typingTimersRef.current.clear()
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current)
      refreshTimerRef.current = null
    }
    setTyping({})
    return undefined
  }, [me?.id])

  // ── Tytuł dokumentu ───────────────────────────────────────────────────────
  const totalUnreadChats = useMemo(() => {
    if (!me) return 0
    let total = 0
    for (const conv of state.conversations) {
      if (!conv.participantIds.includes(me.id)) continue
      const st = state.conversationStates.find((s) => s.userId === me.id && s.conversationId === conv.id)
      if (st?.archived) continue
      total += state.messages.filter(
        (m) =>
          m.conversationId === conv.id &&
          m.senderId !== me.id &&
          m.createdAt > (st?.lastReadAt || 0) &&
          !m.deleted,
      ).length
    }
    return total
  }, [state.conversations, state.conversationStates, state.messages, me])

  useEffect(() => {
    document.title =
      me && totalUnreadChats > 0 ? `(${totalUnreadChats}) Orbit — rozmowy bliżej ludzi` : 'Orbit — rozmowy bliżej ludzi'
  }, [me, totalUnreadChats])

  // ── Autoryzacja ───────────────────────────────────────────────────────────
  const login = useCallback(
    async (identifier, password) => {
      try {
        const data = await api('/auth/login', { method: 'POST', body: { identifier, password } })
        applyPayload(data)
        setActiveTab('chats')
        setActiveConvId(null)
        setInfoOpen(false)
        setNotifOpen(false)
        playTone('connect', prefsRef.current.soundEnabled)
        return { ok: true, user: data.me }
      } catch (err) {
        return { ok: false, error: err.message }
      }
    },
    [applyPayload],
  )

  const registerStart = useCallback(async (payload) => {
    try {
      const data = await api('/auth/register', {
        method: 'POST',
        body: {
          name: payload.name,
          method: payload.method,
          email: payload.email,
          phone: payload.phone,
          password: payload.password,
        },
      })
      return { ok: true, pending: data.pending }
    } catch (err) {
      return { ok: false, error: err.message }
    }
  }, [])

  const verifyRegistration = useCallback(async (identifier, code) => {
    try {
      const data = await api('/auth/verify', { method: 'POST', body: { identifier, code } })
      return { ok: true, user: data.user }
    } catch (err) {
      return { ok: false, error: err.message }
    }
  }, [])

  const resendCode = useCallback(async (identifier) => {
    try {
      const data = await api('/auth/resend', { method: 'POST', body: { identifier } })
      return { ok: true, pending: data.pending }
    } catch (err) {
      return { ok: false, error: err.message }
    }
  }, [])

  const resetRequest = useCallback(async (identifier) => {
    try {
      const data = await api('/auth/reset/request', { method: 'POST', body: { identifier } })
      return { ok: true, resetId: data.resetId, targetMasked: data.targetMasked, devCode: data.devCode }
    } catch (err) {
      return { ok: false, error: err.message }
    }
  }, [])

  const resetConfirm = useCallback(async (resetId, code, password) => {
    try {
      await api('/auth/reset/confirm', { method: 'POST', body: { resetId, code, password } })
      return { ok: true }
    } catch (err) {
      return { ok: false, error: err.message }
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await api('/auth/logout', { method: 'POST' })
    } catch {
      /* sesja mogła już wygasnąć */
    }
    callRef.current = null
    markedUnreadRef.current = ''
    setMe(null)
    setState(EMPTY_STATE)
    setActiveTab('chats')
    setActiveConvId(null)
    setInfoOpen(false)
    setNotifOpen(false)
    setCall(null)
  }, [])

  // ── Odczyt rozmów / powiadomień ───────────────────────────────────────────
  const markConversationRead = useCallback(
    async (convId) => {
      try {
        const data = await api(`/conversations/${convId}/read`, { method: 'POST' })
        applyPayload(data)
      } catch {
        /* nie blokujemy UI */
      }
    },
    [applyPayload],
  )

  useEffect(() => {
    if (!me || activeTab !== 'chats' || !activeConvId) return
    const conv = state.conversations.find((c) => c.id === activeConvId)
    if (!conv || !conv.participantIds.includes(me.id)) return
    const st = state.conversationStates.find((s) => s.userId === me.id && s.conversationId === activeConvId)
    const unreadMsgs = state.messages
      .filter((m) => m.conversationId === activeConvId && m.senderId !== me.id && m.createdAt > (st?.lastReadAt || 0))
      .map((m) => m.id)
    const unreadNotifs = state.notifications.filter((n) => n.conversationId === activeConvId && !n.read).map((n) => n.id)
    if (!unreadMsgs.length && !unreadNotifs.length) return
    const signature = `${activeConvId}:${unreadMsgs.join(',')}:${unreadNotifs.join(',')}`
    if (markedUnreadRef.current === signature) return
    markedUnreadRef.current = signature
    markConversationRead(activeConvId)
  }, [
    me,
    activeTab,
    activeConvId,
    state.conversations,
    state.conversationStates,
    state.messages,
    state.notifications,
    markConversationRead,
  ])

  const notifications = useMemo(() => {
    if (!me) return []
    return state.notifications
      .filter((n) => n.userId === me.id)
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [state.notifications, me])

  const unreadNotifCount = notifications.filter((n) => !n.read).length

  const markNotificationRead = useCallback(
    async (id) => {
      try {
        const data = await api(`/notifications/${id}/read`, { method: 'POST' })
        applyPayload(data)
      } catch {
        /* ignore */
      }
    },
    [applyPayload],
  )

  const markAllNotificationsRead = useCallback(async () => {
    if (!meRef.current) return
    try {
      const data = await api('/notifications/read-all', { method: 'POST' })
      applyPayload(data)
    } catch (err) {
      pushToast({ type: 'error', title: 'Nie udało się oznaczyć powiadomień', body: err.message })
    }
  }, [applyPayload, pushToast])

  const openNotification = useCallback(
    async (notif) => {
      setNotifOpen(false)
      markNotificationRead(notif.id)
      const live = stateRef.current
      const user = meRef.current
      if (notif.conversationId) {
        const conv = live.conversations.find((c) => c.id === notif.conversationId)
        if (conv && user && conv.participantIds.includes(user.id)) {
          setActiveTab('chats')
          setActiveConvId(conv.id)
          setInfoOpen(false)
          return
        }
      }
      if (notif.type === 'game' || notif.gameId) {
        setActiveTab('games')
        return
      }
      if (user?.role === 'admin') setActiveTab('admin')
    },
    [markNotificationRead],
  )

  // Zamknięcie panelu powiadomień po kliknięciu poza nim / Escape
  useEffect(() => {
    if (!notifOpen) return undefined
    const onDown = (e) => {
      if (notifPanelRef.current?.contains(e.target)) return
      if (e.target.closest?.('[data-notif-trigger]')) return
      setNotifOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setNotifOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [notifOpen])

  // ── Wiadomości ────────────────────────────────────────────────────────────
  const sendTyping = useCallback((convId, isTyping) => {
    if (!convId) return
    api('/typing', { method: 'POST', body: { conversationId: convId, isTyping } }).catch(() => {})
  }, [])

  const sendMessage = useCallback(
    async (convId, payload) => {
      try {
        const data = await api('/messages', {
          method: 'POST',
          body: { conversationId: convId, ...payload },
        })
        applyPayload(data)
        playTone('send', prefsRef.current.soundEnabled)
        sendTyping(convId, false)
        return data.message
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie wysłano wiadomości', body: err.message })
        return null
      }
    },
    [applyPayload, pushToast, sendTyping],
  )

  const editMessage = useCallback(
    async (messageId, newText) => {
      try {
        const data = await api(`/messages/${messageId}`, { method: 'PATCH', body: { text: newText } })
        applyPayload(data)
        return true
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się edytować', body: err.message })
        return false
      }
    },
    [applyPayload, pushToast],
  )

  const deleteMessage = useCallback(
    async (messageId) => {
      try {
        const data = await api(`/messages/${messageId}`, { method: 'DELETE' })
        applyPayload(data)
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się usunąć wiadomości', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  const toggleReaction = useCallback(
    async (messageId, emoji) => {
      try {
        const data = await api(`/messages/${messageId}/reactions`, { method: 'POST', body: { emoji } })
        applyPayload(data)
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się dodać reakcji', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  const toggleConversationFlag = useCallback(
    async (convId, flag) => {
      try {
        const data = await api(`/conversations/${convId}/flags`, { method: 'POST', body: { flag } })
        applyPayload(data)
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się zapisać zmiany', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  // ── Nowe rozmowy ──────────────────────────────────────────────────────────
  const createConversation = useCallback(
    async (type, data = {}) => {
      try {
        const res = await api('/conversations', {
          method: 'POST',
          body: {
            type,
            name: data.name,
            participantIds: data.participantIds || [],
          },
        })
        applyPayload(res)
        setActiveTab('chats')
        setActiveConvId(res.conversationId)
        setInfoOpen(false)
        if (type === 'group') {
          pushToast({
            type: 'success',
            title: 'Grupa utworzona',
            body: `„${data.name}” jest gotowa do rozmowy.`,
          })
        }
        return res.conversationId
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się utworzyć rozmowy', body: err.message })
        return null
      }
    },
    [applyPayload, pushToast],
  )

  const startConversationWith = useCallback(
    async (userId) => {
      const target = stateRef.current.users.find((u) => u.id === userId)
      if (!target) return
      if (target.status === 'blocked') {
        pushToast({
          type: 'error',
          title: 'Nie można rozpocząć rozmowy',
          body: 'To konto zostało zablokowane przez administratora.',
        })
        return
      }
      await createConversation('dm', { participantIds: [userId] })
    },
    [createConversation, pushToast],
  )

  // ── Zgłoszenia ────────────────────────────────────────────────────────────
  const reportUser = useCallback(
    async (payload) => {
      if (!payload?.targetUserId) return
      try {
        const data = await api('/reports', { method: 'POST', body: payload })
        applyPayload(data)
        pushToast({
          type: 'success',
          title: 'Zgłoszenie wysłane',
          body: 'Administrator otrzymał zgłoszenie wraz z dostępem do historii rozmowy i podejmie decyzję.',
        })
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się wysłać zgłoszenia', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  // ── Połączenia ────────────────────────────────────────────────────────────
  const startCall = useCallback(
    async (convId, type) => {
      if (callRef.current) return
      try {
        const data = await api('/calls/start', {
          method: 'POST',
          body: { conversationId: convId, type },
        })
        const next = {
          ...data.call,
          direction: 'outgoing',
          conversation: data.conversation,
        }
        callRef.current = next
        setCall(next)
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie można rozpocząć połączenia', body: err.message })
      }
    },
    [pushToast],
  )

  const startCallWithUser = useCallback(
    async (userId, type) => {
      if (callRef.current) return
      const target = stateRef.current.users.find((u) => u.id === userId)
      if (!target) return
      if (target.status === 'blocked') {
        pushToast({
          type: 'error',
          title: 'Nie można zadzwonić',
          body: 'To konto zostało zablokowane przez administratora.',
        })
        return
      }
      try {
        const convRes = await api('/conversations', {
          method: 'POST',
          body: { type: 'dm', participantIds: [userId] },
        })
        applyPayload(convRes)
        const data = await api('/calls/start', {
          method: 'POST',
          body: { conversationId: convRes.conversationId, type },
        })
        const next = {
          ...data.call,
          direction: 'outgoing',
          conversation: data.conversation,
        }
        callRef.current = next
        setCall(next)
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie można rozpocząć połączenia', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  const acceptCall = useCallback(
    async (callId) => {
      try {
        const data = await api(`/calls/${callId}/accept`, { method: 'POST' })
        if (callRef.current?.id === callId) {
          const next = { ...callRef.current, answeredAt: data.call.answeredAt, status: 'answered' }
          callRef.current = next
          setCall(next)
        }
        emitCallEvent({ type: 'call:accepted', call: data.call, byUserId: meRef.current?.id })
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się odebrać połączenia', body: err.message })
      }
    },
    [emitCallEvent, pushToast],
  )

  const declineCall = useCallback(
    async (callId) => {
      try {
        await api(`/calls/${callId}/decline`, { method: 'POST' })
      } catch {
        /* połączenie mogło już zostać zakończone */
      }
    },
    [],
  )

  const cancelCall = useCallback(async (callId) => {
    try {
      await api(`/calls/${callId}/cancel`, { method: 'POST' })
    } catch {
      /* ignore */
    }
  }, [])

  const endCall = useCallback(async (callId) => {
    try {
      await api(`/calls/${callId}/end`, { method: 'POST' })
    } catch {
      /* ignore */
    }
  }, [])

  const sendCallSignal = useCallback(async (callId, targetUserId, signal) => {
    try {
      await api(`/calls/${callId}/signal`, {
        method: 'POST',
        body: { targetUserId, signal },
      })
    } catch {
      /* sygnały ICE mogą zostać pominięte */
    }
  }, [])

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
      try {
        permission = await Notification.requestPermission()
      } catch {
        permission = 'denied'
      }
    }
    setNotifPermission(permission)
    if (permission !== 'granted') {
      return {
        ok: false,
        error:
          'Nie wyrażono zgody na powiadomienia. Możesz włączyć je w ustawieniach witryny w przeglądarce.',
      }
    }
    setPrefs((prev) => ({ ...prev, desktopNotifications: true }))
    return { ok: true }
  }, [])

  const updateProfile = useCallback(
    async (patch) => {
      try {
        const data = await api('/profile', { method: 'PATCH', body: { patch } })
        applyPayload(data)
        return { ok: true }
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się zapisać profilu', body: err.message })
        return { ok: false, error: err.message }
      }
    },
    [applyPayload, pushToast],
  )

  const changePassword = useCallback(
    async (currentPassword, newPassword) => {
      try {
        const data = await api('/profile/password', {
          method: 'POST',
          body: { currentPassword, newPassword },
        })
        applyPayload(data)
        return { ok: true }
      } catch (err) {
        return { ok: false, error: err.message }
      }
    },
    [applyPayload],
  )

  // ── Panel administratora ──────────────────────────────────────────────────
  const adminToggleBlock = useCallback(
    async (userId) => {
      try {
        const data = await api(`/admin/users/${userId}/toggle-block`, { method: 'POST' })
        applyPayload(data)
        pushToast({
          type: data.status === 'blocked' ? 'warning' : 'success',
          title: data.status === 'blocked' ? 'Konto zablokowane' : 'Konto odblokowane',
          body: data.message,
        })
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się zmienić statusu konta', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  const adminResolveReport = useCallback(
    async (reportId, resolution) => {
      try {
        const data = await api(`/admin/reports/${reportId}/resolve`, {
          method: 'POST',
          body: { resolution },
        })
        applyPayload(data)
        pushToast({
          type: 'success',
          title: 'Zgłoszenie rozwiązane',
          body: 'Decyzja została zapisana w dzienniku administratora.',
        })
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się rozpatrzyć zgłoszenia', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  const adminDeleteMessage = useCallback(
    async (messageId) => {
      try {
        const data = await api(`/admin/messages/${messageId}`, { method: 'DELETE' })
        applyPayload(data)
        pushToast({
          type: 'success',
          title: 'Wiadomość usunięta',
          body: 'Treść została ukryta przed uczestnikami rozmowy.',
        })
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się usunąć wiadomości', body: err.message })
      }
    },
    [applyPayload, pushToast],
  )

  const adminAddAudit = useCallback(
    async (action, detail) => {
      try {
        const data = await api('/admin/audit', { method: 'POST', body: { action, detail } })
        applyPayload(data)
      } catch {
        /* wpis dziennika nie jest krytyczny */
      }
    },
    [applyPayload],
  )

  const adminLoadIntegrations = useCallback(async () => {
    try {
      const data = await api('/admin/integrations')
      return { ok: true, integrations: data.integrations }
    } catch (err) {
      return { ok: false, error: err.message }
    }
  }, [])

  const adminSaveIntegrations = useCallback(
    async (patch) => {
      try {
        const data = await api('/admin/integrations', { method: 'PATCH', body: patch })
        applyPayload(data)
        return { ok: true, integrations: data.integrations, message: data.message }
      } catch (err) {
        return { ok: false, error: err.message }
      }
    },
    [applyPayload],
  )

  const adminTestIntegration = useCallback(
    async (channel, to) => {
      try {
        const data = await api('/admin/integrations/test', { method: 'POST', body: { channel, to } })
        applyPayload(data)
        return { ok: true, integrations: data.integrations, message: data.message }
      } catch (err) {
        return { ok: false, error: err.message }
      }
    },
    [applyPayload],
  )

  const createGame = useCallback(
    async (type, opponentId) => {
      try {
        const data = await api('/games', { method: 'POST', body: { type, opponentId } })
        applyPayload(data)
        return { ok: true, game: data.game, message: data.message }
      } catch (err) {
        pushToast({ type: 'error', title: 'Nie udało się zaprosić do gry', body: err.message })
        return { ok: false, error: err.message }
      }
    },
    [applyPayload, pushToast],
  )

  const gameAction = useCallback(
    async (gameId, action, body) => {
      try {
        const data =
          action === 'delete'
            ? await api(`/games/${gameId}`, { method: 'DELETE' })
            : await api(`/games/${gameId}/${action}`, { method: 'POST', body: body || {} })
        applyPayload(data)
        return { ok: true, message: data.message, feedback: data.feedback }
      } catch (err) {
        pushToast({ type: 'error', title: 'Akcja w grze nie powiodła się', body: err.message })
        return { ok: false, error: err.message }
      }
    },
    [applyPayload, pushToast],
  )

  const challengeContact = useCallback((userId) => {
    setGamePresetOpponent(userId || '')
    setActiveTab('games')
    setNotifOpen(false)
  }, [])

  const setActiveConversation = useCallback((id) => {
    setActiveConvId(id)
    setInfoOpen(false)
  }, [])

  const isAdmin = me?.role === 'admin'
  const gameInviteCount = useMemo(
    () => (me ? state.games.filter((g) => g.status === 'pending' && g.opponentId === me.id).length : 0),
    [state.games, me],
  )

  // ── Render ────────────────────────────────────────────────────────────────
  const navItems = useMemo(() => {
    const items = [
      { id: 'chats', label: 'Czaty', icon: MessageCircle, badge: totalUnreadChats },
      { id: 'calls', label: 'Połączenia', icon: PhoneCall },
      { id: 'contacts', label: 'Kontakty', icon: Users },
      { id: 'games', label: 'Gry', icon: Gamepad2, badge: gameInviteCount },
    ]
    if (isAdmin) items.push({ id: 'admin', label: 'Admin', icon: ShieldCheck })
    items.push({ id: 'settings', label: 'Ustawienia', icon: Settings })
    return items
  }, [isAdmin, totalUnreadChats, gameInviteCount])

  const callConversation = call
    ? state.conversations.find((c) => c.id === call.conversationId) || call.conversation
    : null
  const notifActor = (id) => usersById(state.users).get(id)

  if (booting) {
    return (
      <div className="app-root app-loading">
        <Logo size={52} />
        <span>Łączenie z Orbit…</span>
      </div>
    )
  }

  return (
    <div className="app-root">
      {!currentUser ? (
        <AuthScreen
          onLogin={login}
          onRegisterStart={registerStart}
          onVerifyRegistration={verifyRegistration}
          onResendCode={resendCode}
          onResetRequest={resetRequest}
          onResetConfirm={resetConfirm}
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
                    onClick={() => {
                      setActiveTab(item.id)
                      setNotifOpen(false)
                    }}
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
              <button
                type="button"
                className="rail-tool"
                onClick={() => updatePrefs({ theme: prefs.theme === 'dark' ? 'light' : 'dark' })}
                title={prefs.theme === 'dark' ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'}
                aria-label="Przełącz motyw"
              >
                {prefs.theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
              </button>
              <button
                type="button"
                className="rail-tool"
                data-notif-trigger
                onClick={() => setNotifOpen((v) => !v)}
                title="Powiadomienia"
                aria-label="Powiadomienia"
              >
                <Bell size={19} />
                {unreadNotifCount > 0 && <b className="rail-badge">{unreadNotifCount > 9 ? '9+' : unreadNotifCount}</b>}
              </button>
              <button
                type="button"
                className="rail-me"
                onClick={() => setActiveTab('settings')}
                title="Twój profil i ustawienia"
                aria-label="Twój profil"
              >
                <Avatar user={currentUser} size={40} showStatus presence="online" />
              </button>
              <button type="button" className="rail-tool logout" onClick={logout} title="Wyloguj się" aria-label="Wyloguj się">
                <LogOut size={19} />
              </button>
            </div>
          </aside>

          <button
            type="button"
            className="mobile-notif-btn"
            data-notif-trigger
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Powiadomienia"
          >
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
                onTyping={sendTyping}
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
                onStartCallWithUser={startCallWithUser}
                onOpenConversation={(convId) => {
                  setActiveTab('chats')
                  setActiveConvId(convId)
                  setInfoOpen(false)
                }}
              />
            )}
            {activeTab === 'contacts' && (
              <ContactsView
                currentUser={currentUser}
                users={state.users}
                conversations={state.conversations}
                onStartConversationWith={startConversationWith}
                onStartCallWithUser={startCallWithUser}
                onChallengeGame={challengeContact}
                onToast={pushToast}
              />
            )}
            {activeTab === 'games' && (
              <GamesView
                currentUser={currentUser}
                users={state.users}
                games={state.games}
                initialOpponentId={gamePresetOpponent}
                onCreateGame={createGame}
                onGameAction={gameAction}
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
            {activeTab === 'admin' &&
              (isAdmin ? (
                <AdminView
                  currentUser={currentUser}
                  state={state}
                  onToggleBlock={adminToggleBlock}
                  onResolveReport={adminResolveReport}
                  onDeleteMessage={adminDeleteMessage}
                  onAddAudit={adminAddAudit}
                  onLoadIntegrations={adminLoadIntegrations}
                  onSaveIntegrations={adminSaveIntegrations}
                  onTestIntegration={adminTestIntegration}
                  onToast={pushToast}
                />
              ) : (
                <div className="view-scroll admin-denied">
                  <div className="denied-card">
                    <span className="denied-icon">
                      <ShieldCheck size={38} />
                    </span>
                    <h1>Brak dostępu</h1>
                    <p>Twoje konto nie ma uprawnień do panelu administracyjnego.</p>
                  </div>
                </div>
              ))}
          </main>
        </div>
      )}

      {notifOpen && currentUser && (
        <aside className="notif-popover" ref={notifPanelRef} aria-label="Centrum powiadomień">
          <header className="notif-head">
            <div>
              <span className="side-kicker">Centrum powiadomień</span>
              <h2>
                Powiadomienia{' '}
                {unreadNotifCount > 0 && <span className="notif-unread-count">{unreadNotifCount} nowe</span>}
              </h2>
            </div>
            <button type="button" className="link-btn" onClick={markAllNotificationsRead} disabled={unreadNotifCount === 0}>
              <Check size={14} /> Oznacz wszystkie
            </button>
          </header>
          <div className="notif-list">
            {notifications.length === 0 ? (
              <div className="notif-empty">
                <span>
                  <Bell size={22} />
                </span>
                <strong>Brak powiadomień</strong>
                <p>Gdy ktoś napisze lub zadzwoni, zobaczysz to tutaj.</p>
              </div>
            ) : (
              notifications.map((n) => {
                const actor = n.actorId ? notifActor(n.actorId) : null
                const TypeIcon =
                  n.type === 'call'
                    ? PhoneCall
                    : n.type === 'report'
                      ? ShieldCheck
                      : n.type === 'system'
                        ? Info
                        : n.type === 'game'
                          ? Gamepad2
                          : MessageCircle
                return (
                  <button
                    key={n.id}
                    type="button"
                    className={cx('notif-item', !n.read && 'is-unread')}
                    onClick={() => openNotification(n)}
                  >
                    {actor ? (
                      <Avatar user={actor} size={40} />
                    ) : (
                      <span className={cx('notif-type-ic', n.type)}>
                        <TypeIcon size={18} />
                      </span>
                    )}
                    <span className="notif-item-copy">
                      <strong>{n.title}</strong>
                      <span>{n.body}</span>
                      <small>
                        {formatChatTime(n.createdAt)}
                        {n.type === 'call' && ' · połączenie'}
                        {n.type === 'report' && ' · wymaga decyzji'}
                      </small>
                    </span>
                    {!n.read && <i className="unread-dot" />}
                  </button>
                )
              })
            )}
          </div>
          <footer className="notif-foot">
            <span>
              <ShieldCheck size={13} /> Powiadomienia widzisz tylko Ty
            </span>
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
          iceServers={iceServers}
          subscribeCallEvents={subscribeCallEvents}
          onAccept={acceptCall}
          onDecline={declineCall}
          onCancel={cancelCall}
          onEnd={endCall}
          onSignal={sendCallSignal}
        />
      )}

      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => {
          const Icon = TOAST_ICONS[t.type] || Info
          const actor = t.avatarUserId ? notifActor(t.avatarUserId) : null
          return (
            <div key={t.id} className={cx('toast', `toast-${t.type}`)} role="status">
              {actor ? (
                <Avatar user={actor} size={38} />
              ) : (
                <span className="toast-ic">
                  <Icon size={19} />
                </span>
              )}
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
              <button type="button" className="toast-x" onClick={() => dismissToast(t.id)} aria-label="Zamknij powiadomienie">
                <X size={15} />
              </button>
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
