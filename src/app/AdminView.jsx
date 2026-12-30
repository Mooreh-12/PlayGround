import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Ban,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Contact,
  Copy,
  DatabaseBackup,
  Download,
  Eye,
  FileClock,
  FileJson,
  FileSpreadsheet,
  Flag,
  History,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Search,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Trash2,
  TrendingUp,
  Unlock,
  UserCheck,
  Users,
  Video,
  X,
} from 'lucide-react'
import { Avatar, Badge, EmptyState, Modal, Toggle } from '../components/ui'
import AdminIntegrations from './AdminIntegrations'
import {
  cx,
  formatBytes,
  formatChatTime,
  formatCount,
  formatDateLabel,
  formatDuration,
  formatFullDate,
  formatLastSeen,
  formatShortDate,
  formatTime,
  isSameDay,
  truncate,
} from '../lib/utils'

const TABS = [
  { id: 'overview', label: 'Przegląd', icon: LayoutDashboard },
  { id: 'users', label: 'Użytkownicy', icon: Users },
  { id: 'messages', label: 'Wiadomości', icon: MessageSquare },
  { id: 'history', label: 'Historia czatów', icon: History },
  { id: 'contacts', label: 'Kontakty', icon: Contact },
  { id: 'calls', label: 'Połączenia', icon: PhoneCall },
  { id: 'reports', label: 'Zgłoszenia', icon: Flag },
  { id: 'integrations', label: 'E-mail i SMS', icon: Settings2 },
  { id: 'audit', label: 'Dziennik', icon: FileClock },
]

function displayUser(user) {
  if (!user) return { name: 'Nieznany użytkownik', avatarTheme: 'linear-gradient(135deg,#6f7b91,#3c4557)' }
  return user
}

function convTitle(conv, users) {
  if (!conv) return '—'
  if (conv.type === 'saved') return 'Wiadomości zapisane'
  if (conv.type === 'group') return conv.name
  return conv.participantIds.map((id) => users.find((u) => u.id === id)?.name || 'Nieznany').join(' ↔ ')
}

function convShortTitle(conv, users) {
  if (!conv) return '—'
  if (conv.type === 'saved') return 'Wiadomości zapisane'
  if (conv.type === 'group') return conv.name
  return conv.participantIds.map((id) => users.find((u) => u.id === id)?.name?.split(' ')[0] || '?').join(' & ')
}

function convPseudo(conv, users) {
  if (!conv) return { name: 'Czat', avatarTheme: 'linear-gradient(135deg,#6f7b91,#3c4557)' }
  if (conv.type === 'group') return { name: conv.name, avatarTheme: conv.avatarTheme || 'linear-gradient(135deg,#7c8cff,#a05cff)' }
  if (conv.type === 'saved') return { name: 'Zapisane', kind: 'saved', avatarTheme: 'linear-gradient(135deg,#a6e85c,#27b36a)' }
  const first = users.find((u) => u.id === conv.participantIds[0])
  return displayUser(first)
}

function msgPlain(m) {
  if (!m) return ''
  if (m.deleted) return 'Wiadomość usunięta'
  if (m.type === 'image') return m.text ? `[Zdjęcie] ${m.text}` : `[Zdjęcie] ${m.attachment?.name || ''}`
  if (m.type === 'file') return `[Plik] ${m.attachment?.name || ''}${m.text ? ` — ${m.text}` : ''}`
  if (m.type === 'voice') return `[Wiadomość głosowa ${formatDuration(m.attachment?.duration || 0)}]`
  if (m.type === 'call') return m.text || '[Połączenie]'
  return m.text || ''
}

function msgTypeLabel(m) {
  if (m.deleted) return 'Usunięta'
  if (m.type === 'image') return 'Zdjęcie'
  if (m.type === 'file') return 'Plik'
  if (m.type === 'voice') return 'Głosówka'
  if (m.type === 'call') return 'Połączenie'
  return 'Tekst'
}

function downloadFile(filename, content, mime = 'application/json') {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

function csvEscape(value) {
  const s = String(value ?? '')
  return `"${s.replace(/"/g, '""')}"`
}

function buildTranscript(convMessages, users) {
  return convMessages
    .map((m) => {
      const u = users.find((x) => x.id === m.senderId)
      return `[${new Date(m.createdAt).toLocaleString('pl-PL')}] ${u?.name || 'Nieznany'}${m.deleted ? ' (usunięta)' : ''}: ${msgPlain(m)}`
    })
    .join('\n')
}

function KpiCard({ icon: Icon, tone, label, value, sub, spark }) {
  return (
    <div className={cx('admin-kpi', `tone-${tone}`)}>
      <div className="kpi-top">
        <span className="kpi-icon"><Icon size={20} /></span>
        {spark && <span className="kpi-spark"><TrendingUp size={13} /> {spark}</span>}
      </div>
      <strong className="kpi-value">{value}</strong>
      <span className="kpi-label">{label}</span>
      <small className="kpi-sub">{sub}</small>
    </div>
  )
}

function HistoryTranscript({ conv, messages, users, query, focusId, currentUser }) {
  const scrollRef = useRef(null)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return messages.filter((m) => {
      if (!q) return true
      const sender = users.find((u) => u.id === m.senderId)
      return msgPlain(m).toLowerCase().includes(q) || (sender?.name || '').toLowerCase().includes(q)
    })
  }, [messages, users, query])

  useEffect(() => {
    if (focusId) {
      const t = setTimeout(() => {
        scrollRef.current?.querySelector(`[data-history-id="${focusId}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      }, 80)
      return () => clearTimeout(t)
    }
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    return undefined
  }, [conv?.id, focusId])

  useEffect(() => {
    if (!query.trim() && focusId) {
      scrollRef.current?.querySelector(`[data-history-id="${focusId}"]`)?.scrollIntoView({ block: 'center' })
    }
  }, [query, focusId])

  if (!messages.length) {
    return <EmptyState icon={MessageSquare} title="Brak wiadomości" text="W tej rozmowie nie zapisano jeszcze żadnych wiadomości." />
  }
  if (!filtered.length) {
    return <EmptyState icon={Search} title="Brak trafień" text="Żadna wiadomość w tej rozmowie nie pasuje do wyszukiwania." />
  }

  return (
    <div className="history-transcript" ref={scrollRef}>
      {filtered.map((m, idx) => {
        const prev = filtered[idx - 1]
        const showDate = !prev || !isSameDay(prev.createdAt, m.createdAt)
        const sender = users.find((u) => u.id === m.senderId) || { name: 'Nieznany', avatarTheme: 'linear-gradient(135deg,#6f7b91,#3c4557)' }
        const isOwnAdmin = m.senderId === currentUser.id
        return (
          <div key={m.id}>
            {showDate && <div className="date-sep"><span>{formatDateLabel(m.createdAt)}</span></div>}
            <div className={cx('history-entry', m.deleted && 'is-deleted', focusId === m.id && 'is-focus')} data-history-id={m.id}>
              <Avatar user={displayUser(sender)} size={32} />
              <div className="history-entry-main">
                <div className="history-entry-head">
                  <strong>{sender.name}{isOwnAdmin && <em>Ty</em>}{sender.role === 'admin' && <em className="admin-em">Admin</em>}{sender.role === 'official' && <em className="official-em">Oficjalny</em>}</strong>
                  <span>{formatFullDate(m.createdAt)}</span>
                </div>
                <div className="history-entry-bubble">
                  {m.replyTo && <span className="history-reply">↳ Odpowiedź na: {truncate(m.replyTo.text, 80)}</span>}
                  <span className={cx('history-text', m.type !== 'text' && !m.deleted && 'has-type')}>
                    {m.type === 'image' && !m.deleted && <span className="type-chip"><Eye size={12} /> Zdjęcie</span>}
                    {m.type === 'file' && !m.deleted && <span className="type-chip"><FileJson size={12} /> Plik</span>}
                    {m.type === 'voice' && !m.deleted && <span className="type-chip"><Activity size={12} /> Głosówka</span>}
                    {m.type === 'call' && !m.deleted && <span className="type-chip"><PhoneCall size={12} /> Połączenie</span>}
                    {msgPlain(m)}
                  </span>
                  <span className="history-meta">
                    {formatTime(m.createdAt)}
                    {m.editedAt && !m.deleted && ' · edytowano'}
                    {m.deleted && ' · usunięta'}
                    {m.attachment?.size && !m.deleted && ` · ${formatBytes(m.attachment.size)}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function AdminView({
  currentUser,
  state,
  onToggleBlock,
  onResolveReport,
  onDeleteMessage,
  onAddAudit,
  onLoadIntegrations,
  onSaveIntegrations,
  onTestIntegration,
  onToast,
}) {
  const { users, conversations, messages, calls, reports, auditLog } = state
  const isAdmin = currentUser.role === 'admin'
  const [tab, setTab] = useState('overview')

  const [userQuery, setUserQuery] = useState('')
  const [userFilter, setUserFilter] = useState('all')
  const [profileUser, setProfileUser] = useState(null)
  const [confirmBlockUser, setConfirmBlockUser] = useState(null)

  const [msgQuery, setMsgQuery] = useState('')
  const [msgConv, setMsgConv] = useState('all')
  const [msgType, setMsgType] = useState('all')
  const [msgLimit, setMsgLimit] = useState(40)
  const [confirmDeleteMsg, setConfirmDeleteMsg] = useState(null)

  const [historyConvId, setHistoryConvId] = useState(null)
  const [historyQuery, setHistoryQuery] = useState('')
  const [historyFocusId, setHistoryFocusId] = useState(null)
  const [historyListQuery, setHistoryListQuery] = useState('')
  const [copiedHistory, setCopiedHistory] = useState(false)

  const [contactQuery, setContactQuery] = useState('')

  const [callQuery, setCallQuery] = useState('')
  const [callStatus, setCallStatus] = useState('all')

  const [reportFilter, setReportFilter] = useState('open')
  const [resolveTarget, setResolveTarget] = useState(null)
  const [resolveNote, setResolveNote] = useState('')
  const [resolveBlock, setResolveBlock] = useState(false)

  const userById = useMemo(() => new Map(users.map((u) => [u.id, u])), [users])
  const convById = useMemo(() => new Map(conversations.map((c) => [c.id, c])), [conversations])

  const msgsByConv = useMemo(() => {
    const map = new Map()
    for (const m of [...messages].sort((a, b) => a.createdAt - b.createdAt)) {
      if (!map.has(m.conversationId)) map.set(m.conversationId, [])
      map.get(m.conversationId).push(m)
    }
    return map
  }, [messages])

  const openReports = reports.filter((r) => r.status === 'open')
  const now = Date.now()
  const messagesToday = messages.filter((m) => isSameDay(m.createdAt, now)).length
  const activeUsers = users.filter((u) => u.status === 'active').length
  const blockedUsers = users.filter((u) => u.status === 'blocked').length
  const totalCallSeconds = calls.filter((c) => c.status === 'answered').reduce((s, c) => s + (c.duration || 0), 0)

  const dailyStats = useMemo(() => {
    const days = []
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date()
      d.setHours(0, 0, 0, 0)
      d.setDate(d.getDate() - i)
      const next = d.getTime() + 86400000
      const count = messages.filter((m) => m.createdAt >= d.getTime() && m.createdAt < next).length
      const callCount = calls.filter((c) => c.startedAt >= d.getTime() && c.startedAt < next).length
      days.push({
        ts: d.getTime(),
        label: new Intl.DateTimeFormat('pl-PL', { weekday: 'short' }).format(d),
        day: d.getDate(),
        messages: count,
        calls: callCount,
      })
    }
    const max = Math.max(4, ...days.map((d) => Math.max(d.messages, d.calls)))
    return { days, max }
  }, [messages, calls])

  const hourlyStats = useMemo(() => {
    const arr = Array.from({ length: 24 }, () => 0)
    for (const msg of messages) arr[new Date(msg.createdAt).getHours()] += 1
    const max = Math.max(1, ...arr)
    return arr.map((count, hour) => ({ hour, count, pct: count / max }))
  }, [messages])

  const topConversations = useMemo(() => {
    return conversations
      .map((c) => ({ conv: c, count: (msgsByConv.get(c.id) || []).length }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }, [conversations, msgsByConv])

  const maxTopCount = Math.max(1, ...topConversations.map((t) => t.count))

  const recentMessages = useMemo(
    () => [...messages].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6),
    [messages],
  )

  const filteredUsers = useMemo(() => {
    const q = userQuery.trim().toLowerCase()
    return users
      .filter((u) => {
        if (userFilter === 'active') return u.status === 'active'
        if (userFilter === 'blocked') return u.status === 'blocked'
        if (userFilter === 'admin') return u.role === 'admin'
        if (userFilter === 'verified') return u.verified
        return true
      })
      .filter((u) => {
        if (!q) return true
        return (
          u.name.toLowerCase().includes(q) ||
          (u.email || '').toLowerCase().includes(q) ||
          (u.phone || '').toLowerCase().includes(q) ||
          (u.about || '').toLowerCase().includes(q)
        )
      })
      .sort((a, b) => {
        if (a.role === 'admin' && b.role !== 'admin') return -1
        if (b.role === 'admin' && a.role !== 'admin') return 1
        return b.createdAt - a.createdAt
      })
  }, [users, userQuery, userFilter])

  const filteredMessages = useMemo(() => {
    const q = msgQuery.trim().toLowerCase()
    return [...messages]
      .filter((m) => {
        if (msgConv !== 'all' && m.conversationId !== msgConv) return false
        if (msgType === 'deleted' && !m.deleted) return false
        if (msgType !== 'all' && msgType !== 'deleted' && (m.deleted || m.type !== msgType)) return false
        if (!q) return true
        const sender = userById.get(m.senderId)
        return (
          msgPlain(m).toLowerCase().includes(q) ||
          (sender?.name || '').toLowerCase().includes(q) ||
          (sender?.email || '').toLowerCase().includes(q) ||
          convTitle(convById.get(m.conversationId), users).toLowerCase().includes(q)
        )
      })
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [messages, msgQuery, msgConv, msgType, userById, convById, users])

  const sortedConversations = useMemo(() => {
    const q = historyListQuery.trim().toLowerCase()
    return [...conversations]
      .filter((c) => {
        if (!q) return true
        return (
          convTitle(c, users).toLowerCase().includes(q) ||
          c.participantIds.some((id) => (userById.get(id)?.name || '').toLowerCase().includes(q))
        )
      })
      .sort((a, b) => {
        const la = (msgsByConv.get(a.id) || []).slice(-1)[0]?.createdAt || a.updatedAt
        const lb = (msgsByConv.get(b.id) || []).slice(-1)[0]?.createdAt || b.updatedAt
        return lb - la
      })
  }, [conversations, historyListQuery, users, userById, msgsByConv])

  const activeHistoryConv = convById.get(historyConvId) || sortedConversations[0] || null
  const activeHistoryMessages = activeHistoryConv ? msgsByConv.get(activeHistoryConv.id) || [] : []

  const contactLinks = useMemo(() => {
    const q = contactQuery.trim().toLowerCase()
    return conversations
      .map((conv) => {
        const participants = conv.participantIds.map((id) => userById.get(id)).filter(Boolean)
        const cMessages = msgsByConv.get(conv.id) || []
        const convCalls = calls.filter((c) => c.conversationId === conv.id)
        const stateRows = state.conversationStates.filter((s) => s.conversationId === conv.id)
        return {
          conv,
          participants,
          messageCount: cMessages.length,
          callCount: convCalls.length,
          lastActivity: cMessages.slice(-1)[0]?.createdAt || conv.updatedAt,
          archivedCount: stateRows.filter((s) => s.archived).length,
          mutedCount: stateRows.filter((s) => s.muted).length,
        }
      })
      .filter((row) => {
        if (!q) return true
        return (
          convTitle(row.conv, users).toLowerCase().includes(q) ||
          row.participants.some((p) => (p.email || '').toLowerCase().includes(q) || (p.phone || '').toLowerCase().includes(q))
        )
      })
      .sort((a, b) => b.lastActivity - a.lastActivity)
  }, [conversations, users, userById, msgsByConv, calls, state.conversationStates, contactQuery])

  const filteredCalls = useMemo(() => {
    const q = callQuery.trim().toLowerCase()
    return [...calls]
      .filter((c) => {
        if (callStatus !== 'all' && c.status !== callStatus) return false
        if (!q) return true
        const caller = userById.get(c.callerId)
        const callees = (c.calleeIds || []).map((id) => userById.get(id)?.name || '').join(' ')
        return (
          (caller?.name || '').toLowerCase().includes(q) ||
          callees.toLowerCase().includes(q) ||
          convTitle(convById.get(c.conversationId), users).toLowerCase().includes(q) ||
          c.type.includes(q)
        )
      })
      .sort((a, b) => b.startedAt - a.startedAt)
  }, [calls, callQuery, callStatus, userById, convById, users])

  const filteredReports = useMemo(() => {
    return [...reports]
      .filter((r) => (reportFilter === 'all' ? true : r.status === reportFilter))
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [reports, reportFilter])

  const sortedAudit = useMemo(() => [...auditLog].sort((a, b) => b.createdAt - a.createdAt), [auditLog])

  const openUserProfile = (user) => {
    setProfileUser(user)
    onAddAudit('Podgląd profilu użytkownika', `${user.name} (${user.email || user.phone || user.id})`)
  }

  const userStats = (user) => {
    const userMessages = messages.filter((m) => m.senderId === user.id && !m.deleted).length
    const userCalls = calls.filter((c) => c.callerId === user.id || c.calleeIds?.includes(user.id)).length
    const userReports = reports.filter((r) => r.targetUserId === user.id).length
    const userConvs = conversations.filter((c) => c.participantIds.includes(user.id)).length
    return { messages: userMessages, calls: userCalls, reports: userReports, conversations: userConvs }
  }

  const exportConversationJson = (conv, convMessages) => {
    const payload = {
      exportedAt: new Date().toISOString(),
      exportedBy: currentUser.email,
      conversation: {
        id: conv.id,
        type: conv.type,
        name: convTitle(conv, users),
        participants: conv.participantIds.map((id) => {
          const u = userById.get(id)
          return u ? { id: u.id, name: u.name, email: u.email || null, phone: u.phone || null } : { id }
        }),
      },
      messageCount: convMessages.length,
      messages: convMessages.map((m) => {
        const u = userById.get(m.senderId)
        return {
          id: m.id,
          timestamp: new Date(m.createdAt).toISOString(),
          sender: u ? { id: u.id, name: u.name, email: u.email || null } : { id: m.senderId },
          type: m.type,
          text: m.deleted ? null : m.text || '',
          attachment: m.attachment ? { name: m.attachment.name, size: m.attachment.size, mime: m.attachment.mime } : null,
          deleted: Boolean(m.deleted),
          edited: Boolean(m.editedAt),
          status: m.status,
        }
      }),
    }
    const file = `orbit-historia-${conv.id}-${new Date().toISOString().slice(0, 10)}.json`
    downloadFile(file, JSON.stringify(payload, null, 2), 'application/json')
    onAddAudit('Eksport historii czatu (JSON)', `${convTitle(conv, users)} — ${convMessages.length} wiadomości`)
    onToast({ type: 'success', title: 'Wyeksportowano historię czatu', body: file })
  }

  const exportConversationCsv = (conv, convMessages) => {
    const rows = [
      ['id', 'data_iso', 'data_lokalna', 'nadawca', 'email_nadawcy', 'typ', 'tresc', 'zalacznik', 'rozmiar_bajty', 'usunieta', 'status'],
      ...convMessages.map((m) => {
        const u = userById.get(m.senderId)
        return [
          m.id,
          new Date(m.createdAt).toISOString(),
          new Date(m.createdAt).toLocaleString('pl-PL'),
          u?.name || m.senderId,
          u?.email || '',
          m.type,
          m.deleted ? '' : m.text || '',
          m.attachment?.name || '',
          m.attachment?.size || '',
          m.deleted ? 'tak' : 'nie',
          m.status || '',
        ]
      }),
    ]
    const csv = `\ufeff${rows.map((r) => r.map(csvEscape).join(';')).join('\r\n')}`
    const file = `orbit-historia-${conv.id}-${new Date().toISOString().slice(0, 10)}.csv`
    downloadFile(file, csv, 'text/csv;charset=utf-8')
    onAddAudit('Eksport historii czatu (CSV)', `${convTitle(conv, users)} — ${convMessages.length} wiadomości`)
    onToast({ type: 'success', title: 'Wyeksportowano historię do CSV', body: file })
  }

  const copyConversationHistory = async (conv, convMessages) => {
    const text = `Historia rozmowy: ${convTitle(conv, users)}\nUczestnicy: ${conv.participantIds.map((id) => userById.get(id)?.name || id).join(', ')}\n\n${buildTranscript(convMessages, users)}`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedHistory(true)
      setTimeout(() => setCopiedHistory(false), 1800)
      onAddAudit('Skopiowano historię czatu', `${convTitle(conv, users)} — ${convMessages.length} wiadomości`)
      onToast({ type: 'success', title: 'Historia skopiowana', body: 'Pełny zapis rozmowy znajduje się w schowku.' })
    } catch {
      onToast({ type: 'error', title: 'Nie udało się skopiować', body: 'Przeglądarka zablokowała dostęp do schowka.' })
    }
  }

  const exportFullBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      exportedBy: currentUser.email,
      users: users.map(({ password, ...u }) => u),
      conversations,
      messages: messages.map((m) => ({ ...m, attachment: m.attachment ? { ...m.attachment, dataUrl: undefined } : undefined })),
      calls,
      reports,
      auditLog,
    }
    const file = `orbit-kopia-zapasowa-${new Date().toISOString().slice(0, 10)}.json`
    downloadFile(file, JSON.stringify(payload, null, 2), 'application/json')
    onAddAudit('Eksport danych', 'Pełna kopia zapasowa społeczności (JSON, bez haseł i załączników)')
    onToast({ type: 'success', title: 'Kopia zapasowa pobrana', body: `${file} — dane bez haseł i plików multimedialnych.` })
  }

  const showInHistory = (convId, messageId = null) => {
    setHistoryConvId(convId)
    setHistoryQuery('')
    setHistoryFocusId(messageId)
    setTab('history')
  }

  const openResolve = (report) => {
    setResolveTarget(report)
    const target = userById.get(report.targetUserId)
    setResolveNote(
      target?.status === 'blocked'
        ? 'Zgłoszenie zasadne. Konto zgłoszonego użytkownika pozostaje zablokowane.'
        : 'Zgłoszenie zasadne. Użytkownik został pouczony o zasadach społeczności Orbit.',
    )
    setResolveBlock(Boolean(target && target.status === 'active' && target.role !== 'admin'))
  }

  const confirmResolve = () => {
    if (!resolveTarget) return
    if (!resolveNote.trim()) {
      onToast({ type: 'error', title: 'Dodaj uzasadnienie', body: 'Opisz krótko, jak rozpatrzono zgłoszenie.' })
      return
    }
    const blockNeeded = resolveBlock && userById.get(resolveTarget.targetUserId)?.status === 'active'
    if (blockNeeded) onToggleBlock(resolveTarget.targetUserId)
    onResolveReport(resolveTarget.id, resolveNote.trim())
    setResolveTarget(null)
  }

  const tabCounts = {
    users: users.length,
    messages: messages.length,
    reports: openReports.length,
  }

  if (!isAdmin) {
    return (
      <div className="view-scroll admin-denied">
        <div className="denied-card">
          <span className="denied-icon"><ShieldAlert size={38} /></span>
          <h1>Brak dostępu</h1>
          <p>Panel administracyjny jest dostępny wyłącznie dla uprawnionych kont. Twoje konto nie ma wymaganych uprawnień.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="view-scroll admin-view">
      <header className="admin-head">
        <div className="admin-head-left">
          <span className="admin-shield"><ShieldCheck size={28} /></span>
          <div>
            <span className="side-kicker">Centrum dowodzenia</span>
            <h1>Panel administratora</h1>
            <p>Pełny wgląd w użytkowników, wiadomości, historię rozmów, kontakty i połączenia.</p>
          </div>
        </div>
        <div className="admin-head-right">
          <span className="admin-only-pill"><ShieldCheck size={14} /> Dostęp administratora</span>
          <button type="button" className="btn btn-dark btn-sm" onClick={exportFullBackup}><DatabaseBackup size={16} /> Kopia zapasowa</button>
        </div>
      </header>

      <nav className="admin-tabs" aria-label="Sekcje panelu administratora">
        {TABS.map((t) => {
          const Icon = t.icon
          return (
            <button key={t.id} type="button" className={cx('admin-tab', tab === t.id && 'is-active')} onClick={() => { setTab(t.id); if (t.id === 'history' && !historyConvId) setHistoryConvId(sortedConversations[0]?.id || null) }}>
              <Icon size={16} /> {t.label}
              {tabCounts[t.id] !== undefined && tabCounts[t.id] > 0 && <span className={cx('admin-tab-count', t.id === 'reports' && 'alert')}>{tabCounts[t.id]}</span>}
            </button>
          )
        })}
      </nav>

      {tab === 'overview' && (
        <div className="admin-section">
          <div className="admin-kpis">
            <KpiCard icon={Users} tone="lime" label="Zarejestrowani użytkownicy" value={formatCount(users.length)} sub={`${activeUsers} aktywnych · ${blockedUsers} zablokowanych`} spark={`${users.filter((u) => u.verified).length} zweryfikowanych`} />
            <KpiCard icon={MessageSquare} tone="blue" label="Wiadomości łącznie" value={formatCount(messages.length)} sub={`${messagesToday} wysłanych dzisiaj`} spark={`${conversations.length} rozmów`} />
            <KpiCard icon={PhoneCall} tone="violet" label="Połączenia" value={formatCount(calls.length)} sub={`${Math.round(totalCallSeconds / 60)} min łącznego czasu rozmów`} spark={`${calls.filter((c) => c.status === 'missed').length} nieodebranych`} />
            <KpiCard icon={Flag} tone="coral" label="Zgłoszenia do rozpatrzenia" value={formatCount(openReports.length)} sub={`${reports.length} zgłoszeń łącznie`} spark={openReports.length ? 'Wymaga uwagi' : 'Wszystko gotowe'} />
          </div>

          <div className="admin-grid two-one">
            <section className="admin-card chart-card">
              <div className="admin-card-head">
                <div>
                  <h2>Aktywność w ostatnich 7 dniach</h2>
                  <p>Liczba wysłanych wiadomości i wykonanych połączeń dziennie.</p>
                </div>
                <div className="chart-legend">
                  <span><i className="legend-dot lime" /> Wiadomości</span>
                  <span><i className="legend-dot violet" /> Połączenia</span>
                </div>
              </div>
              <div className="chart-area">
                {dailyStats.days.map((d) => (
                  <div key={d.ts} className="chart-col">
                    <div className="chart-values">
                      <span className="bar-val">{d.messages}</span>
                    </div>
                    <div className="chart-bars">
                      <div className="chart-bar-track">
                        <i className="chart-bar lime" style={{ height: `${Math.max(3, (d.messages / dailyStats.max) * 100)}%` }} title={`${d.messages} wiadomości`} />
                        <i className="chart-bar violet" style={{ height: `${Math.max(2, (d.calls / dailyStats.max) * 100)}%` }} title={`${d.calls} połączeń`} />
                      </div>
                    </div>
                    <span className="chart-day">{d.label} <b>{d.day}</b></span>
                  </div>
                ))}
              </div>
              <div className="hourly-activity">
                <div className="hourly-head"><span><Clock3 size={14} /> Rozkład aktywności w ciągu doby</span><small>najwięcej wiadomości około {String(hourlyStats.reduce((best, h) => (h.count > best.count ? h : best), hourlyStats[0]).hour).padStart(2, '0')}:00</small></div>
                <div className="hourly-bars">
                  {hourlyStats.map((h) => (
                    <i key={h.hour} style={{ height: `${Math.max(6, h.pct * 100)}%` }} title={`${String(h.hour).padStart(2, '0')}:00 — ${h.count} wiad.`} className={cx(h.pct > 0.66 && 'hot')} />
                  ))}
                </div>
                <div className="hourly-labels"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <div>
                  <h2>Najaktywniejsze rozmowy</h2>
                  <p>Według liczby wiadomości.</p>
                </div>
                <button type="button" className="link-btn" onClick={() => setTab('history')}>Historia <ArrowRight size={14} /></button>
              </div>
              <div className="top-conv-list">
                {topConversations.map(({ conv, count }, i) => (
                  <button key={conv.id} type="button" className="top-conv-row" onClick={() => showInHistory(conv.id)}>
                    <span className="top-rank">{i + 1}</span>
                    <Avatar user={convPseudo(conv, users)} size={38} />
                    <span className="top-conv-copy">
                      <strong>{convShortTitle(conv, users)}</strong>
                      <span className="top-conv-bar"><i style={{ width: `${Math.max(8, (count / maxTopCount) * 100)}%` }} /></span>
                    </span>
                    <span className="top-conv-count">{count}<small>wiad.</small></span>
                  </button>
                ))}
              </div>
              <div className="admin-email-note">
                <ShieldCheck size={16} />
                <span>Sesja administratora: <strong>{currentUser.email}</strong></span>
              </div>
            </section>
          </div>

          <div className="admin-grid two-one">
            <section className="admin-card">
              <div className="admin-card-head">
                <div>
                  <h2>Ostatnie wiadomości w społeczności</h2>
                  <p>Podgląd na żywo tego, o czym piszą użytkownicy.</p>
                </div>
                <button type="button" className="link-btn" onClick={() => setTab('messages')}>Wszystkie <ArrowRight size={14} /></button>
              </div>
              <div className="recent-msg-list">
                {recentMessages.map((m) => {
                  const sender = userById.get(m.senderId)
                  return (
                    <button key={m.id} type="button" className="recent-msg-row" onClick={() => showInHistory(m.conversationId, m.id)}>
                      <Avatar user={displayUser(sender)} size={36} />
                      <span className="recent-msg-main">
                        <span className="recent-msg-top"><strong>{sender?.name || 'Nieznany'}</strong><em>{convShortTitle(convById.get(m.conversationId), users)}</em><small>{formatChatTime(m.createdAt)}</small></span>
                        <span className={cx('recent-msg-text', m.deleted && 'deleted')}>{truncate(msgPlain(m), 92)}</span>
                      </span>
                      <ChevronRight size={16} />
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <div>
                  <h2>Dziennik administratora</h2>
                  <p>Ostatnie działania i zdarzenia.</p>
                </div>
                <button type="button" className="link-btn" onClick={() => setTab('audit')}>Pełny dziennik <ArrowRight size={14} /></button>
              </div>
              <div className="mini-audit-list">
                {sortedAudit.slice(0, 5).map((a) => (
                  <div key={a.id} className="mini-audit-row">
                    <span className="audit-dot" />
                    <div><strong>{a.action}</strong><small>{truncate(a.detail, 70)}</small></div>
                    <time>{formatChatTime(a.createdAt)}</time>
                  </div>
                ))}
              </div>
              {openReports.length > 0 && (
                <div className="open-report-callout">
                  <span className="callout-icon"><AlertTriangle size={18} /></span>
                  <div><strong>{openReports.length} zgłoszenie czeka na decyzję</strong><small>Sprawdź historię wiadomości i zablokuj konto, jeśli naruszono zasady.</small></div>
                  <button type="button" className="btn btn-dark btn-sm" onClick={() => { setTab('reports'); setReportFilter('open') }}>Rozpatrz <ArrowRight size={14} /></button>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="admin-section">
          <section className="admin-card">
            <div className="admin-card-head wrap">
              <div>
                <h2>Użytkownicy <span className="title-count">{filteredUsers.length} z {users.length}</span></h2>
                <p>Przeglądaj konta, weryfikację, status i aktywność. Zablokuj konto, aby uniemożliwić logowanie.</p>
              </div>
              <div className="admin-toolbar">
                <div className="search-box compact">
                  <Search size={16} />
                  <input type="search" placeholder="Szukaj: imię, e-mail, telefon…" value={userQuery} onChange={(e) => setUserQuery(e.target.value)} />
                </div>
                <select className="admin-select" value={userFilter} onChange={(e) => setUserFilter(e.target.value)} aria-label="Filtruj użytkowników">
                  <option value="all">Wszyscy użytkownicy</option>
                  <option value="active">Aktywni</option>
                  <option value="blocked">Zablokowani</option>
                  <option value="verified">Zweryfikowani</option>
                  <option value="admin">Administratorzy</option>
                </select>
              </div>
            </div>
            <div className="table-wrap">
              <table className="admin-table users-table">
                <thead>
                  <tr>
                    <th>Użytkownik</th>
                    <th>Dane kontaktowe</th>
                    <th>Weryfikacja</th>
                    <th>Status</th>
                    <th>Ostatnio widziany</th>
                    <th>Dołączył</th>
                    <th className="align-right">Akcje</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className={cx(u.status === 'blocked' && 'row-blocked')}>
                      <td>
                        <div className="table-user">
                          <Avatar user={displayUser(u)} size={38} showStatus presence={u.status === 'blocked' ? 'blocked' : formatLastSeen(u) === 'online' ? 'online' : 'offline'} />
                          <div>
                            <strong>{u.name}</strong>
                            <span className="role-line">
                              {u.role === 'admin' && <Badge tone="dark">Administrator</Badge>}
                              {u.role === 'official' && <Badge tone="lime">Oficjalny</Badge>}
                              {u.role === 'user' && <span>{truncate(u.about || 'Użytkownik Orbit', 34)}</span>}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="contact-cell">
                          {u.email ? <span><Mail size={13} /> {u.email}</span> : <span className="muted"><Mail size={13} /> brak e-maila</span>}
                          {u.phone ? <span><Phone size={13} /> {u.phone}</span> : <span className="muted"><Phone size={13} /> brak telefonu</span>}
                        </div>
                      </td>
                      <td>
                        <span className={cx('verify-chip', u.verified && 'ok')}>
                          {u.verifyMethod === 'phone' ? <Smartphone size={13} /> : <Mail size={13} />}
                          {u.verified ? (u.verifyMethod === 'phone' ? 'SMS' : 'E-mail') : 'Brak'}
                        </span>
                      </td>
                      <td>
                        <span className={cx('status-chip', u.status === 'active' ? 'active' : 'blocked')}>
                          <i /> {u.status === 'active' ? 'Aktywne' : 'Zablokowane'}
                        </span>
                      </td>
                      <td className="nowrap">{u.status === 'blocked' ? <span className="muted">—</span> : formatLastSeen(u)}</td>
                      <td className="nowrap">{formatShortDate(u.createdAt)}</td>
                      <td>
                        <div className="table-actions">
                          <button type="button" className="icon-btn soft" title="Podgląd profilu" aria-label={`Podgląd profilu ${u.name}`} onClick={() => openUserProfile(u)}><Eye size={16} /></button>
                          {u.role !== 'admin' && (
                            u.status === 'active' ? (
                              <button type="button" className="icon-btn soft danger" title="Zablokuj konto" aria-label={`Zablokuj ${u.name}`} onClick={() => setConfirmBlockUser(u)}><Ban size={16} /></button>
                            ) : (
                              <button type="button" className="icon-btn soft success" title="Odblokuj konto" aria-label={`Odblokuj ${u.name}`} onClick={() => onToggleBlock(u.id)}><Unlock size={16} /></button>
                            )
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredUsers.length === 0 && <EmptyState icon={Users} title="Brak użytkowników" text="Zmień frazę wyszukiwania lub filtr, aby zobaczyć innych." />}
            </div>
          </section>
        </div>
      )}

      {tab === 'messages' && (
        <div className="admin-section">
          <section className="admin-card">
            <div className="admin-card-head wrap">
              <div>
                <h2>Wszystkie wiadomości <span className="title-count">{filteredMessages.length} z {messages.length}</span></h2>
                <p>Pełny wgląd w treści wysyłane przez użytkowników. Kliknij „Historia”, aby zobaczyć kontekst rozmowy.</p>
              </div>
              <div className="admin-toolbar">
                <div className="search-box compact">
                  <Search size={16} />
                  <input type="search" placeholder="Szukaj treści, nadawcy, czatu…" value={msgQuery} onChange={(e) => { setMsgQuery(e.target.value); setMsgLimit(40) }} />
                </div>
                <select className="admin-select" value={msgConv} onChange={(e) => setMsgConv(e.target.value)} aria-label="Filtruj według rozmowy">
                  <option value="all">Wszystkie rozmowy</option>
                  {conversations.map((c) => <option key={c.id} value={c.id}>{convShortTitle(c, users)}</option>)}
                </select>
                <select className="admin-select" value={msgType} onChange={(e) => setMsgType(e.target.value)} aria-label="Filtruj według typu">
                  <option value="all">Każdy typ</option>
                  <option value="text">Tekst</option>
                  <option value="image">Zdjęcia</option>
                  <option value="file">Pliki</option>
                  <option value="voice">Głosówki</option>
                  <option value="call">Połączenia</option>
                  <option value="deleted">Usunięte</option>
                </select>
              </div>
            </div>
            <div className="table-wrap">
              <table className="admin-table messages-table">
                <thead>
                  <tr>
                    <th>Data i godzina</th>
                    <th>Nadawca</th>
                    <th>Odbiorca / czat</th>
                    <th>Treść wiadomości</th>
                    <th>Typ</th>
                    <th>Status</th>
                    <th className="align-right">Akcje</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMessages.slice(0, msgLimit).map((m) => {
                    const sender = userById.get(m.senderId)
                    const conv = convById.get(m.conversationId)
                    return (
                      <tr key={m.id} className={cx(m.deleted && 'row-deleted')}>
                        <td className="nowrap"><strong className="cell-date">{formatShortDate(m.createdAt)}</strong><small className="cell-sub">{formatChatTime(m.createdAt)}</small></td>
                        <td>
                          <div className="table-user compact">
                            <Avatar user={displayUser(sender)} size={30} />
                            <div><strong>{sender?.name || 'Nieznany'}</strong><span>{sender?.email || sender?.phone || '—'}</span></div>
                          </div>
                        </td>
                        <td><span className="chat-cell"><Avatar user={convPseudo(conv, users)} size={24} /> {truncate(convShortTitle(conv, users), 24)}</span></td>
                        <td className="msg-content-cell"><span className={cx('msg-cell-text', m.deleted && 'deleted')}>{truncate(m.deleted ? 'Wiadomość usunięta przez nadawcę lub moderatora' : msgPlain(m), 96)}</span></td>
                        <td><span className={cx('type-badge', `type-${m.deleted ? 'deleted' : m.type}`)}>{msgTypeLabel(m)}</span></td>
                        <td>{m.deleted ? <span className="muted">—</span> : <span className={cx('msg-status-cell', m.status === 'read' && 'read')}>{m.status === 'read' ? 'Odczytana' : m.status === 'delivered' ? 'Dostarczona' : 'Wysłana'}</span>}</td>
                        <td>
                          <div className="table-actions">
                            <button type="button" className="icon-btn soft" title="Pokaż w historii czatu" aria-label="Pokaż w historii czatu" onClick={() => showInHistory(m.conversationId, m.id)}><History size={16} /></button>
                            {!m.deleted && (
                              <button type="button" className="icon-btn soft danger" title="Usuń wiadomość (moderacja)" aria-label="Usuń wiadomość" onClick={() => setConfirmDeleteMsg(m)}><Trash2 size={16} /></button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {filteredMessages.length === 0 && <EmptyState icon={MessageSquare} title="Brak wiadomości" text="Nie znaleziono wiadomości spełniających wybrane kryteria." />}
            </div>
            {filteredMessages.length > msgLimit && (
              <div className="table-more">
                <button type="button" className="btn btn-dark btn-sm" onClick={() => setMsgLimit((n) => n + 40)}>Pokaż więcej ({filteredMessages.length - msgLimit} pozostałych)</button>
              </div>
            )}
          </section>
        </div>
      )}

      {tab === 'history' && (
        <div className="admin-section">
          <div className="history-layout">
            <aside className="admin-card history-list-card">
              <div className="history-list-head">
                <h2>Wszystkie rozmowy <span className="title-count">{sortedConversations.length}</span></h2>
                <div className="search-box compact">
                  <Search size={15} />
                  <input type="search" placeholder="Szukaj rozmowy lub osoby…" value={historyListQuery} onChange={(e) => setHistoryListQuery(e.target.value)} />
                </div>
              </div>
              <div className="history-conv-list">
                {sortedConversations.length === 0 && <p className="muted-center">Brak rozmów</p>}
                {sortedConversations.map((conv) => {
                  const list = msgsByConv.get(conv.id) || []
                  const last = list.slice(-1)[0]
                  const active = activeHistoryConv?.id === conv.id
                  return (
                    <button
                      key={conv.id}
                      type="button"
                      className={cx('history-conv-item', active && 'is-active')}
                      onClick={() => { setHistoryConvId(conv.id); setHistoryQuery(''); setHistoryFocusId(null) }}
                    >
                      <Avatar user={convPseudo(conv, users)} size={40} />
                      <span className="hc-copy">
                        <strong>{convShortTitle(conv, users)}</strong>
                        <small>{truncate(last ? msgPlain(last) : 'Brak wiadomości', 34)}</small>
                      </span>
                      <span className="hc-meta">
                        <time>{last ? formatChatTime(last.createdAt) : '—'}</time>
                        <em>{list.length}</em>
                      </span>
                    </button>
                  )
                })}
              </div>
            </aside>

            <section className="admin-card history-detail">
              {!activeHistoryConv ? (
                <EmptyState icon={History} title="Wybierz rozmowę" text="Wybierz czat z listy, aby zobaczyć pełną historię pisania." />
              ) : (
                <>
                  <div className="history-detail-head">
                    <div className="history-detail-title">
                      <Avatar user={convPseudo(activeHistoryConv, users)} size={46} />
                      <div>
                        <h2>{convTitle(activeHistoryConv, users)}</h2>
                        <p>
                          <Badge tone={activeHistoryConv.type === 'group' ? 'violet' : activeHistoryConv.type === 'saved' ? 'lime' : 'blue'}>{activeHistoryConv.type === 'group' ? 'Grupa' : activeHistoryConv.type === 'saved' ? 'Notatki' : 'Czat prywatny'}</Badge>
                          <span>{activeHistoryConv.participantIds.map((id) => userById.get(id)?.name || '?').join(' · ')}</span>
                        </p>
                      </div>
                    </div>
                    <div className="history-detail-actions">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => copyConversationHistory(activeHistoryConv, activeHistoryMessages)}>
                        {copiedHistory ? <Check size={15} /> : <Copy size={15} />} {copiedHistory ? 'Skopiowano' : 'Kopiuj historię'}
                      </button>
                      <button type="button" className="btn btn-dark btn-sm" onClick={() => exportConversationJson(activeHistoryConv, activeHistoryMessages)}><FileJson size={15} /> JSON</button>
                      <button type="button" className="btn btn-dark btn-sm" onClick={() => exportConversationCsv(activeHistoryConv, activeHistoryMessages)}><FileSpreadsheet size={15} /> CSV</button>
                    </div>
                  </div>
                  <div className="history-meta-strip">
                    <div><span>Wiadomości</span><strong>{activeHistoryMessages.length}</strong></div>
                    <div><span>Uczestnicy</span><strong>{activeHistoryConv.participantIds.length}</strong></div>
                    <div><span>Pierwsza wiadomość</span><strong>{activeHistoryMessages[0] ? formatShortDate(activeHistoryMessages[0].createdAt) : '—'}</strong></div>
                    <div><span>Ostatnia aktywność</span><strong>{activeHistoryMessages.length ? formatShortDate(activeHistoryMessages.slice(-1)[0].createdAt) : '—'}</strong></div>
                    <div><span>Usunięte</span><strong>{activeHistoryMessages.filter((m) => m.deleted).length}</strong></div>
                  </div>
                  <div className="history-searchbar">
                    <Search size={16} />
                    <input type="search" placeholder="Szukaj w historii tej rozmowy (treść lub nadawca)…" value={historyQuery} onChange={(e) => { setHistoryQuery(e.target.value); if (e.target.value) setHistoryFocusId(null) }} />
                    {historyQuery && <span className="search-count">{activeHistoryMessages.filter((m) => {
                      const q = historyQuery.trim().toLowerCase()
                      const s = userById.get(m.senderId)
                      return msgPlain(m).toLowerCase().includes(q) || (s?.name || '').toLowerCase().includes(q)
                    }).length} trafień</span>}
                    {historyQuery && <button type="button" className="icon-btn tiny" onClick={() => setHistoryQuery('')} aria-label="Wyczyść"><X size={15} /></button>}
                  </div>
                  <HistoryTranscript
                    conv={activeHistoryConv}
                    messages={activeHistoryMessages}
                    users={users}
                    query={historyQuery}
                    focusId={historyFocusId}
                    currentUser={currentUser}
                  />
                </>
              )}
            </section>
          </div>
        </div>
      )}

      {tab === 'contacts' && (
        <div className="admin-section">
          <div className="admin-mini-stats">
            <div><span className="ov-ic lime"><Contact size={18} /></span><strong>{conversations.length}</strong><small>relacji i rozmów</small></div>
            <div><span className="ov-ic teal"><Users size={18} /></span><strong>{users.length}</strong><small>użytkowników w ewidencji</small></div>
            <div><span className="ov-ic violet"><Mail size={18} /></span><strong>{users.filter((u) => u.email).length}</strong><small>z adresem e-mail</small></div>
            <div><span className="ov-ic coral"><Smartphone size={18} /></span><strong>{users.filter((u) => u.phone).length}</strong><small>z numerem telefonu</small></div>
          </div>
          <section className="admin-card">
            <div className="admin-card-head wrap">
              <div>
                <h2>Kontakty i relacje <span className="title-count">{contactLinks.length}</span></h2>
                <p>Kto z kim rozmawia, ile wiadomości wymieniono i kiedy miała miejsce ostatnia aktywność.</p>
              </div>
              <div className="search-box compact">
                <Search size={16} />
                <input type="search" placeholder="Szukaj osoby, e-maila, telefonu…" value={contactQuery} onChange={(e) => setContactQuery(e.target.value)} />
              </div>
            </div>
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Uczestnicy rozmowy</th>
                    <th>Typ</th>
                    <th>Wiadomości</th>
                    <th>Połączenia</th>
                    <th>Ostatnia aktywność</th>
                    <th>Ustawienia rozmowy</th>
                    <th className="align-right">Akcje</th>
                  </tr>
                </thead>
                <tbody>
                  {contactLinks.map((row) => (
                    <tr key={row.conv.id}>
                      <td>
                        <div className="relation-cell">
                          <div className="avatar-stack">
                            {row.participants.slice(0, 3).map((p) => <Avatar key={p.id} user={displayUser(p)} size={32} />)}
                          </div>
                          <div>
                            <strong>{row.participants.map((p) => p.name).join(' ↔ ')}</strong>
                            <span>{row.participants.map((p) => p.email || p.phone).filter(Boolean).join(' · ')}</span>
                          </div>
                        </div>
                      </td>
                      <td><Badge tone={row.conv.type === 'group' ? 'violet' : row.conv.type === 'saved' ? 'lime' : 'blue'}>{row.conv.type === 'group' ? 'Grupa' : row.conv.type === 'saved' ? 'Notatki' : 'Prywatna'}</Badge></td>
                      <td><strong>{row.messageCount}</strong></td>
                      <td><strong>{row.callCount}</strong></td>
                      <td className="nowrap">{formatShortDate(row.lastActivity)}</td>
                      <td>
                        <span className="muted-small">
                          {row.archivedCount > 0 && `${row.archivedCount} arch.`}
                          {row.archivedCount > 0 && row.mutedCount > 0 && ' · '}
                          {row.mutedCount > 0 && `${row.mutedCount} wyc.`}
                          {row.archivedCount === 0 && row.mutedCount === 0 && 'Domyślne'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button type="button" className="btn btn-ghost btn-xs" onClick={() => showInHistory(row.conv.id)}><History size={14} /> Historia</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {contactLinks.length === 0 && <EmptyState icon={Contact} title="Brak relacji" text="Nie znaleziono rozmów pasujących do wyszukiwania." />}
            </div>
          </section>
        </div>
      )}

      {tab === 'calls' && (
        <div className="admin-section">
          <section className="admin-card">
            <div className="admin-card-head wrap">
              <div>
                <h2>Rejestr połączeń <span className="title-count">{filteredCalls.length} z {calls.length}</span></h2>
                <p>Wszystkie połączenia głosowe i wideo: dzwoniący, odbiorcy, czas trwania i status.</p>
              </div>
              <div className="admin-toolbar">
                <div className="search-box compact">
                  <Search size={16} />
                  <input type="search" placeholder="Szukaj osoby lub rozmowy…" value={callQuery} onChange={(e) => setCallQuery(e.target.value)} />
                </div>
                <select className="admin-select" value={callStatus} onChange={(e) => setCallStatus(e.target.value)} aria-label="Filtruj status połączeń">
                  <option value="all">Każdy status</option>
                  <option value="answered">Odebrane</option>
                  <option value="missed">Nieodebrane</option>
                  <option value="declined">Odrzucone</option>
                  <option value="cancelled">Anulowane</option>
                </select>
              </div>
            </div>
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Dzwoniący</th>
                    <th>Odbiorcy</th>
                    <th>Typ</th>
                    <th>Status</th>
                    <th>Czas trwania</th>
                    <th>Rozmowa</th>
                    <th className="align-right">Historia</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCalls.map((c) => {
                    const caller = userById.get(c.callerId)
                    const callees = (c.calleeIds || []).map((id) => userById.get(id)).filter(Boolean)
                    const StatusIcon = c.status === 'answered' ? PhoneCall : c.status === 'missed' ? PhoneMissed : PhoneOutgoing
                    return (
                      <tr key={c.id}>
                        <td className="nowrap"><strong className="cell-date">{formatShortDate(c.startedAt)}</strong></td>
                        <td>
                          <div className="table-user compact">
                            <Avatar user={displayUser(caller)} size={30} />
                            <div><strong>{caller?.name || 'Nieznany'}</strong><span>{caller?.email || caller?.phone || '—'}</span></div>
                          </div>
                        </td>
                        <td>{callees.length ? callees.map((u) => u.name).join(', ') : <span className="muted">—</span>}</td>
                        <td><span className={cx('type-badge', c.type === 'video' ? 'type-image' : 'type-call')}>{c.type === 'video' ? <Video size={13} /> : <Phone size={13} />} {c.type === 'video' ? 'Wideo' : 'Głosowe'}</span></td>
                        <td><span className={cx('call-status-badge', c.status)}><StatusIcon size={13} /> {c.status === 'answered' ? 'Odebrane' : c.status === 'missed' ? 'Nieodebrane' : c.status === 'declined' ? 'Odrzucone' : 'Anulowane'}</span></td>
                        <td><strong>{c.status === 'answered' ? formatDuration(c.duration) : '—'}</strong></td>
                        <td>{truncate(convShortTitle(convById.get(c.conversationId), users), 26)}</td>
                        <td><div className="table-actions"><button type="button" className="icon-btn soft" title="Pokaż rozmowę w historii" aria-label="Pokaż rozmowę w historii" onClick={() => showInHistory(c.conversationId)}><History size={16} /></button></div></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {filteredCalls.length === 0 && <EmptyState icon={PhoneCall} title="Brak połączeń" text="Nie znaleziono połączeń spełniających wybrane kryteria." />}
            </div>
          </section>
        </div>
      )}

      {tab === 'reports' && (
        <div className="admin-section">
          <div className="reports-head">
            <div>
              <h2>Zgłoszenia użytkowników</h2>
              <p>Reakcje na nadużycia, spam i próby oszustwa. Rozwiązuj sprawy po zapoznaniu się z historią rozmowy.</p>
            </div>
            <div className="filter-tabs inline">
              {[
                { id: 'open', label: `Otwarte (${reports.filter((r) => r.status === 'open').length})` },
                { id: 'resolved', label: `Rozwiązane (${reports.filter((r) => r.status === 'resolved').length})` },
                { id: 'all', label: `Wszystkie (${reports.length})` },
              ].map((f) => (
                <button key={f.id} type="button" className={cx('filter-tab', reportFilter === f.id && 'is-active')} onClick={() => setReportFilter(f.id)}>{f.label}</button>
              ))}
            </div>
          </div>

          {filteredReports.length === 0 ? (
            <div className="admin-card"><EmptyState icon={Flag} title="Brak zgłoszeń" text="W tym widoku nie ma żadnych zgłoszeń do wyświetlenia." /></div>
          ) : (
            <div className="reports-grid">
              {filteredReports.map((r) => {
                const reporter = userById.get(r.reporterId)
                const target = userById.get(r.targetUserId)
                const message = messages.find((m) => m.id === r.messageId)
                const conv = convById.get(r.conversationId)
                return (
                  <article key={r.id} className={cx('report-card', r.severity, r.status)}>
                    <div className="report-card-head">
                      <div className="report-badges">
                        <span className={cx('severity-chip', r.severity)}><AlertTriangle size={13} /> {r.severity === 'high' ? 'Wysoki priorytet' : r.severity === 'medium' ? 'Średni priorytet' : 'Niski priorytet'}</span>
                        <span className={cx('report-status', r.status)}>{r.status === 'open' ? 'Otwarte' : <><CheckCircle2 size={13} /> Rozwiązane</>}</span>
                      </div>
                      <time>{formatFullDate(r.createdAt)}</time>
                    </div>
                    <h3>{r.reason}</h3>
                    <div className="report-people">
                      <div>
                        <Avatar user={displayUser(reporter)} size={30} />
                        <span><small>Zgłaszający</small><strong>{reporter?.name || 'Nieznany'}</strong></span>
                      </div>
                      <ArrowRight size={16} />
                      <div>
                        <Avatar user={displayUser(target)} size={30} />
                        <span><small>Zgłoszony</small><strong>{target?.name || 'Nieznany'} {target?.status === 'blocked' && <em className="blocked-em">zablokowany</em>}</strong></span>
                      </div>
                    </div>
                    <p className="report-details">{r.details}</p>
                    {message && (
                      <button type="button" className="report-message" onClick={() => showInHistory(r.conversationId, r.messageId)}>
                        <span className="report-quote-mark">„</span>
                        <span className="report-quote-body">
                          <strong>{reporter ? '' : ''}{userById.get(message.senderId)?.name || 'Użytkownik'} · {conv ? convShortTitle(conv, users) : 'rozmowa'}</strong>
                          <span>{truncate(msgPlain(message), 130)}</span>
                        </span>
                        <Eye size={16} />
                      </button>
                    )}
                    {r.status === 'resolved' && (
                      <div className="report-resolution"><CheckCircle2 size={15} /><div><strong>Rozwiązanie</strong><span>{r.resolution || 'Zgłoszenie rozpatrzone.'}</span>{r.resolvedAt && <small>{formatFullDate(r.resolvedAt)}</small>}</div></div>
                    )}
                    <div className="report-card-foot">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => showInHistory(r.conversationId, r.messageId)}><History size={15} /> Zobacz historię czatu</button>
                      {r.status === 'open' ? (
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => openResolve(r)}><CheckCircle2 size={16} /> Rozpatrz zgłoszenie</button>
                      ) : (
                        <button type="button" className="btn btn-dark btn-sm" onClick={() => { const u = userById.get(r.targetUserId); if (u) { setTab('users'); setUserQuery(u.email || u.phone || u.name); setUserFilter('all') } }}><Users size={15} /> Profil zgłoszonego</button>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'integrations' && (
        <AdminIntegrations
          onLoad={onLoadIntegrations}
          onSave={onSaveIntegrations}
          onTest={onTestIntegration}
          onToast={onToast}
        />
      )}

      {tab === 'audit' && (
        <div className="admin-section">
          <section className="admin-card">
            <div className="admin-card-head wrap">
              <div>
                <h2>Dziennik administratora <span className="title-count">{sortedAudit.length} wpisów</span></h2>
                <p>Każde działanie administratora jest rejestrowane. Dziennik pomaga zachować przejrzystość i rozliczalność.</p>
              </div>
              <button type="button" className="btn btn-dark btn-sm" onClick={exportFullBackup}><Download size={16} /> Pobierz kopię zapasową</button>
            </div>
            <div className="audit-access-note">
              <ShieldCheck size={18} />
              <span>Dostęp do panelu i dziennika mają wyłącznie konta z uprawnieniami administratora. Pozostali użytkownicy nie widzą zakładki administracyjnej ani danych innych osób.</span>
            </div>
            <div className="audit-timeline">
              {sortedAudit.map((a) => {
                const admin = userById.get(a.adminId)
                return (
                  <div key={a.id} className="audit-row">
                    <span className="audit-timeline-dot" />
                    <div className="audit-row-main">
                      <div className="audit-row-head">
                        <strong>{a.action}</strong>
                        <time>{formatFullDate(a.createdAt)}</time>
                      </div>
                      <p>{a.detail}</p>
                      <span className="audit-row-by"><Avatar user={displayUser(admin)} size={20} /> {admin?.name || 'Administrator'}{admin?.email ? ` · ${admin.email}` : ''}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      )}

      {/* Modal: profil użytkownika */}
      <Modal
        open={Boolean(profileUser)}
        onClose={() => setProfileUser(null)}
        title="Karta użytkownika"
        subtitle="Pełny podgląd konta i aktywności."
        size="md"
        footer={profileUser && (
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setProfileUser(null)}>Zamknij</button>
            {profileUser.role !== 'admin' && (
              profileUser.status === 'active' ? (
                <button type="button" className="btn btn-danger" onClick={() => { setConfirmBlockUser(profileUser); setProfileUser(null) }}><Ban size={16} /> Zablokuj konto</button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => { onToggleBlock(profileUser.id); setProfileUser(null) }}><Unlock size={16} /> Odblokuj konto</button>
              )
            )}
          </>
        )}
      >
        {profileUser && (() => {
          const stats = userStats(profileUser)
          return (
            <div className="user-profile-modal">
              <div className="upm-head">
                <Avatar user={displayUser(profileUser)} size={76} showStatus presence={profileUser.status === 'blocked' ? 'blocked' : formatLastSeen(profileUser) === 'online' ? 'online' : 'offline'} />
                <div>
                  <h3>{profileUser.name}</h3>
                  <p>{profileUser.about || 'Brak opisu profilu'}</p>
                  <div className="upm-chips">
                    <Badge tone={profileUser.role === 'admin' ? 'dark' : profileUser.role === 'official' ? 'lime' : 'blue'}>{profileUser.role === 'admin' ? 'Administrator' : profileUser.role === 'official' ? 'Konto oficjalne' : 'Użytkownik'}</Badge>
                    <span className={cx('status-chip', profileUser.status === 'active' ? 'active' : 'blocked')}><i /> {profileUser.status === 'active' ? 'Aktywne' : 'Zablokowane'}</span>
                    <span className="verify-chip ok">{profileUser.verifyMethod === 'phone' ? <Smartphone size={13} /> : <Mail size={13} />} {profileUser.verifyMethod === 'phone' ? 'SMS' : 'E-mail'}</span>
                  </div>
                </div>
              </div>
              <div className="upm-stats">
                <div><strong>{stats.messages}</strong><span>Wiadomości</span></div>
                <div><strong>{stats.calls}</strong><span>Połączenia</span></div>
                <div><strong>{stats.conversations}</strong><span>Rozmowy</span></div>
                <div><strong>{stats.reports}</strong><span>Zgłoszenia</span></div>
              </div>
              <div className="upm-rows">
                <div><span>Identyfikator</span><strong>{profileUser.id}</strong></div>
                <div><span>E-mail</span><strong>{profileUser.email || '—'}</strong></div>
                <div><span>Telefon</span><strong>{profileUser.phone || '—'}</strong></div>
                <div><span>Dołączył</span><strong>{formatFullDate(profileUser.createdAt)}</strong></div>
                <div><span>Ostatnio widziany</span><strong>{profileUser.status === 'blocked' ? 'Konto zablokowane' : formatLastSeen(profileUser)}</strong></div>
              </div>
            </div>
          )
        })()}
      </Modal>

      {/* Modal: potwierdzenie blokady */}
      <Modal
        open={Boolean(confirmBlockUser)}
        onClose={() => setConfirmBlockUser(null)}
        title="Zablokować użytkownika?"
        size="sm"
        footer={(
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmBlockUser(null)}>Anuluj</button>
            <button type="button" className="btn btn-danger" onClick={() => { onToggleBlock(confirmBlockUser.id); setConfirmBlockUser(null) }}><Ban size={16} /> Zablokuj konto</button>
          </>
        )}
      >
        {confirmBlockUser && (
          <div className="confirm-body">
            <div className="confirm-user"><Avatar user={displayUser(confirmBlockUser)} size={44} /><div><strong>{confirmBlockUser.name}</strong><span>{confirmBlockUser.email || confirmBlockUser.phone}</span></div></div>
            <p>Użytkownik natychmiast straci możliwość logowania i wysyłania wiadomości. Jego historia rozmów pozostanie widoczna w panelu. Możesz odblokować konto w każdej chwili.</p>
          </div>
        )}
      </Modal>

      {/* Modal: moderacja wiadomości */}
      <Modal
        open={Boolean(confirmDeleteMsg)}
        onClose={() => setConfirmDeleteMsg(null)}
        title="Usunąć tę wiadomość?"
        size="sm"
        footer={(
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmDeleteMsg(null)}>Anuluj</button>
            <button type="button" className="btn btn-danger" onClick={() => { onDeleteMessage(confirmDeleteMsg.id); setConfirmDeleteMsg(null) }}><Trash2 size={16} /> Usuń wiadomość</button>
          </>
        )}
      >
        {confirmDeleteMsg && (
          <div className="confirm-body">
            <div className="report-quote">
              <strong>{userById.get(confirmDeleteMsg.senderId)?.name || 'Użytkownik'} · {formatFullDate(confirmDeleteMsg.createdAt)}</strong>
              <span>{truncate(msgPlain(confirmDeleteMsg), 240)}</span>
            </div>
            <p>Wiadomość zostanie oznaczona jako usunięta dla wszystkich uczestników rozmowy. W historii administratora pozostanie widoczna jako „Wiadomość usunięta”.</p>
          </div>
        )}
      </Modal>

      {/* Modal: rozpatrzenie zgłoszenia */}
      <Modal
        open={Boolean(resolveTarget)}
        onClose={() => setResolveTarget(null)}
        title="Rozpatrz zgłoszenie"
        subtitle={resolveTarget ? `${resolveTarget.reason} — ${userById.get(resolveTarget.targetUserId)?.name || 'użytkownik'}` : ''}
        size="sm"
        footer={(
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setResolveTarget(null)}>Anuluj</button>
            <button type="button" className="btn btn-primary" onClick={confirmResolve}><CheckCircle2 size={16} /> Oznacz jako rozwiązane</button>
          </>
        )}
      >
        {resolveTarget && (
          <div className="resolve-form">
            <label className="field">
              <span className="field-label">Uzasadnienie decyzji (widoczne w dzienniku)</span>
              <span className="field-control textarea-control">
                <textarea rows={4} value={resolveNote} onChange={(e) => setResolveNote(e.target.value)} placeholder="Opisz podjęte działania…" />
              </span>
            </label>
            {userById.get(resolveTarget.targetUserId)?.status === 'active' && userById.get(resolveTarget.targetUserId)?.role !== 'admin' && (
              <div className="resolve-check">
                <Toggle
                  label="Zablokuj konto zgłoszonego użytkownika"
                  hint="Użytkownik straci dostęp do logowania i pisania wiadomości."
                  checked={resolveBlock}
                  onChange={setResolveBlock}
                />
              </div>
            )}
            <p className="report-note">Zgłoszenie otrzyma status „Rozwiązane”, a wpis trafi do dziennika administratora.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
