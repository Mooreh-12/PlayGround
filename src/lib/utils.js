export const ADMIN_EMAIL = 'kubacwyl1@gmail.com'

export const cx = (...parts) => parts.filter(Boolean).join(' ')

export const uid = (prefix = 'id') =>
  `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`

export const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #ff9a6c 0%, #ff5f7e 100%)',
  'linear-gradient(135deg, #7c8cff 0%, #a05cff 100%)',
  'linear-gradient(135deg, #35d6b2 0%, #0b9e9e 100%)',
  'linear-gradient(135deg, #ffc247 0%, #ff7a3d 100%)',
  'linear-gradient(135deg, #f277c6 0%, #a64bf4 100%)',
  'linear-gradient(135deg, #4db8ff 0%, #3b5bff 100%)',
  'linear-gradient(135deg, #a6e85c 0%, #27b36a 100%)',
  'linear-gradient(135deg, #c3cad8 0%, #6f7b91 100%)',
]

export function initials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function isAdminEmail(email) {
  return String(email || '').trim().toLowerCase() === ADMIN_EMAIL
}

const DAY = 86400000

export function isSameDay(a, b) {
  const da = new Date(a)
  const db = new Date(b)
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  )
}

export function formatTime(ts) {
  return new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit' }).format(new Date(ts))
}

export function formatDateLabel(ts) {
  const now = Date.now()
  if (isSameDay(ts, now)) return 'Dzisiaj'
  if (isSameDay(ts, now - DAY)) return 'Wczoraj'
  const d = new Date(ts)
  const sameYear = d.getFullYear() === new Date(now).getFullYear()
  return new Intl.DateTimeFormat('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    ...(sameYear ? {} : { year: 'numeric' }),
  }).format(d)
}

export function formatChatTime(ts) {
  if (!ts) return ''
  const now = Date.now()
  if (isSameDay(ts, now)) return formatTime(ts)
  if (isSameDay(ts, now - DAY)) return 'Wczoraj'
  if (now - ts < 6 * DAY) {
    return new Intl.DateTimeFormat('pl-PL', { weekday: 'short' }).format(new Date(ts))
  }
  return new Intl.DateTimeFormat('pl-PL', { day: '2-digit', month: '2-digit', year: '2-digit' }).format(
    new Date(ts),
  )
}

export function formatFullDate(ts) {
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts))
}

export function formatShortDate(ts) {
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts))
}

export function formatCount(n) {
  return new Intl.NumberFormat('pl-PL').format(n || 0)
}

export function formatDuration(totalSeconds = 0) {
  const s = Math.max(0, Math.round(totalSeconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  return `${m}:${String(sec).padStart(2, '0')}`
}

export function formatLastSeen(user) {
  if (!user) return ''
  if (user.showOnline === false) return 'offline'
  const diff = Date.now() - new Date(user.lastSeen || 0).getTime()
  if (diff < 3 * 60000) return 'online'
  if (diff < 60 * 60000) return `ostatnio ${Math.max(1, Math.round(diff / 60000))} min temu`
  if (diff < 24 * 60 * 60000) return `ostatnio ${Math.round(diff / 3600000)} godz. temu`
  if (diff < 48 * 60 * 60000) return 'ostatnio wczoraj'
  return `ostatnio ${new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'short' }).format(new Date(user.lastSeen))}`
}

export function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export function truncate(text = '', max = 64) {
  const clean = String(text).replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean
}

export function normalizePhone(value = '') {
  return String(value).replace(/[^\d+]/g, '').replace(/^00/, '+')
}

export function phoneDigits(value = '') {
  return String(value).replace(/\D/g, '')
}

export function maskEmail(email = '') {
  const [name, domain] = String(email).split('@')
  if (!domain) return email
  const head = name.slice(0, Math.min(2, name.length))
  return `${head}${'•'.repeat(Math.max(3, name.length - 2))}@${domain}`
}

export function maskPhone(phone = '') {
  const digits = phoneDigits(phone)
  if (digits.length < 5) return phone
  return `${phone.trim().slice(0, 3)} ••• ••• ${digits.slice(-3)}`
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

export function messagePreview(message, users = [], currentUserId) {
  if (!message) return ''
  if (message.deleted) return 'Wiadomość usunięta'
  const prefix =
    currentUserId && message.senderId === currentUserId
      ? 'Ty: '
      : ''
  if (message.type === 'image') return `${prefix}${message.text ? message.text : '📷 Zdjęcie'}`
  if (message.type === 'file') return `${prefix}📎 ${message.attachment?.name || 'Plik'}`
  if (message.type === 'voice') return `${prefix}🎤 Wiadomość głosowa`
  if (message.type === 'call') return `${prefix}${message.text || '📞 Połączenie'}`
  return `${prefix}${message.text || ''}`
}

export function matchesMessage(message, query = '') {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    String(message.text || '').toLowerCase().includes(q) ||
    String(message.attachment?.name || '').toLowerCase().includes(q)
  )
}

let audioCtx = null
function getAudioContext() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) audioCtx = new Ctx()
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {})
  return audioCtx
}

export function playTone(kind = 'message', enabled = true) {
  if (!enabled) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return
    const now = ctx.currentTime
    const notes =
      kind === 'message'
        ? [
            [880, 0, 0.09],
            [1174.66, 0.09, 0.14],
          ]
        : kind === 'send'
          ? [[659.25, 0, 0.07]]
          : kind === 'ring'
            ? [
                [523.25, 0, 0.22],
                [659.25, 0.24, 0.22],
                [783.99, 0.48, 0.3],
              ]
            : kind === 'connect'
              ? [
                  [523.25, 0, 0.1],
                  [659.25, 0.1, 0.1],
                  [783.99, 0.2, 0.18],
                ]
              : [[392, 0, 0.16], [293.66, 0.16, 0.24]]
    for (const [freq, offset, dur] of notes) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, now + offset)
      gain.gain.exponentialRampToValueAtTime(0.085, now + offset + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur)
      osc.connect(gain).connect(ctx.destination)
      osc.start(now + offset)
      osc.stop(now + offset + dur + 0.02)
    }
  } catch {
    /* dźwięk jest opcjonalny */
  }
}

export function svgDataUrl(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`
}

export const DEMO_ACCOUNTS = [
  {
    id: 'u_admin',
    name: 'Jakub Wyl',
    email: ADMIN_EMAIL,
    password: 'Admin123!',
    roleLabel: 'Administrator',
    desc: 'Pełny dostęp do panelu administratora',
  },
  {
    id: 'u_anna',
    name: 'Anna Kowalska',
    email: 'anna.kowalska@example.com',
    password: 'Demo1234!',
    roleLabel: 'Użytkownik',
    desc: 'Zaloguj się, aby sprawdzić zwykłe konto',
  },
]
