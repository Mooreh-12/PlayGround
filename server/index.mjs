import { createServer } from 'node:http'
import { createHash, randomBytes, randomInt, scryptSync, timingSafeEqual } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const DATA_DIR = process.env.DATA_DIR ? resolve(process.env.DATA_DIR) : join(ROOT, 'data')
const DB_FILE = join(DATA_DIR, 'db.json')
const PORT = Number(process.env.PORT || 3000)
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'kubacwyl1@gmail.com').trim().toLowerCase()
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000
const CODE_TTL = 15 * 60 * 1000
const MAX_BODY = 14 * 1024 * 1024
const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #ff9a6c 0%, #ff5f7e 100%)',
  'linear-gradient(135deg, #7c8cff 0%, #a05cff 100%)',
  'linear-gradient(135deg, #35d6b2 0%, #0b9e9e 100%)',
  'linear-gradient(135deg, #ffc247 0%, #ff7a3d 100%)',
  'linear-gradient(135deg, #f277c6 0%, #a64bf4 100%)',
  'linear-gradient(135deg, #4db8ff 0%, #3b5bff 100%)',
  'linear-gradient(135deg, #a6e85c 0%, #27b36a 100%)',
  'linear-gradient(135deg, #c3cad8 0%, #6f7b91 100%)',
]

// ── Baza danych (plik JSON) ────────────────────────────────────────────────
function emptyDb() {
  return {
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
    sessions: {},
    pending: {},
    resetCodes: {},
    integrations: {
      email: {},
      sms: {},
    },
  }
}

function loadDb() {
  try {
    if (existsSync(DB_FILE)) {
      const parsed = JSON.parse(readFileSync(DB_FILE, 'utf8'))
      const merged = { ...emptyDb(), ...parsed }
      merged.integrations = {
        email: { ...(merged.integrations?.email || {}) },
        sms: { ...(merged.integrations?.sms || {}) },
      }
      if (!Array.isArray(merged.games)) merged.games = []
      merged.games = merged.games
        .filter(
          (g) =>
            g &&
            ['tictactoe', 'rps', 'guess'].includes(g.type) &&
            typeof g.challengerId === 'string' &&
            typeof g.opponentId === 'string',
        )
        .map((g) => ({ picks: {}, guesses: [], range: { min: 1, max: 100 }, ...g }))
      return merged
    }
  } catch (error) {
    console.error('Nie udało się odczytać bazy danych, tworzę nową:', error.message)
  }
  return emptyDb()
}

mkdirSync(DATA_DIR, { recursive: true })
let db = loadDb()

function saveDb() {
  const tmp = `${DB_FILE}.tmp`
  writeFileSync(tmp, JSON.stringify(db), 'utf8')
  renameSync(tmp, DB_FILE)
}

// ── Narzędzia ───────────────────────────────────────────────────────────────
const uid = (prefix = 'id') => `${prefix}_${Date.now().toString(36)}_${randomBytes(5).toString('hex')}`
const hashToken = (token) => createHash('sha256').update(String(token)).digest('hex')
const normalizeEmail = (value = '') => String(value).trim().toLowerCase()
const phoneDigits = (value = '') => String(value).replace(/\D/g, '')
const normalizePhone = (value = '') => String(value).trim()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(String(password), salt, 64).toString('hex')
  return `${salt}:${hash}`
}

function verifyPassword(password, stored) {
  try {
    const [salt, hash] = String(stored).split(':')
    if (!salt || !hash) return false
    const candidate = scryptSync(String(password), salt, 64)
    const expected = Buffer.from(hash, 'hex')
    return candidate.length === expected.length && timingSafeEqual(candidate, expected)
  } catch {
    return false
  }
}

function passwordProblem(password = '') {
  if (String(password).length < 8) return 'Hasło musi mieć co najmniej 8 znaków.'
  if (!/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(password) || !/\d/.test(password)) return 'Hasło musi zawierać literę i cyfrę.'
  return ''
}

function maskEmail(email = '') {
  const [name, domain] = String(email).split('@')
  if (!domain) return String(email)
  return `${name.slice(0, Math.min(2, name.length))}${'•'.repeat(Math.max(3, name.length - 2))}@${domain}`
}

function maskPhone(phone = '') {
  const digits = phoneDigits(phone)
  if (digits.length < 5) return String(phone)
  return `${String(phone).trim().slice(0, 3)} ••• ••• ${digits.slice(-3)}`
}

function parseCookies(header = '') {
  const out = {}
  for (const part of String(header).split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const value = part.slice(idx + 1).trim()
    if (key) out[key] = decodeURIComponent(value)
  }
  return out
}

function findUserByLogin(identifier = '') {
  const q = String(identifier).trim().toLowerCase()
  if (!q) return null
  const digits = phoneDigits(q).slice(-9)
  return (
    db.users.find((u) => u.email && u.email.toLowerCase() === q) ||
    (digits.length === 9 ? db.users.find((u) => u.phone && phoneDigits(u.phone).slice(-9) === digits) : null) ||
    null
  )
}

function identifierKey(method, email, phone) {
  return method === 'phone' ? `phone:${phoneDigits(phone).slice(-9)}` : `email:${normalizeEmail(email)}`
}

function publicUser(user, full = false) {
  return {
    id: user.id,
    name: user.name,
    email: full ? user.email || '' : '',
    phone: full ? user.phone || '' : '',
    role: user.role || 'user',
    verified: Boolean(user.verified),
    verifyMethod: user.verifyMethod || 'email',
    status: user.status || 'active',
    avatarTheme: user.avatarTheme || AVATAR_GRADIENTS[0],
    avatarUrl: user.avatarUrl || null,
    about: user.about || '',
    showOnline: user.showOnline !== false,
    lastSeen: user.lastSeen || 0,
    createdAt: user.createdAt || 0,
  }
}

function stateFor(user) {
  const isAdmin = user.role === 'admin'
  const myConvIds = new Set(
    db.conversations.filter((c) => c.participantIds.includes(user.id)).map((c) => c.id),
  )
  const conversations = isAdmin ? db.conversations : db.conversations.filter((c) => myConvIds.has(c.id))
  const messages = isAdmin ? db.messages : db.messages.filter((m) => myConvIds.has(m.conversationId))
  const users = db.users
    .filter((u) => isAdmin || u.role !== 'admin')
    .map((u) => {
      const full = isAdmin || u.id === user.id
      const entry = publicUser(u, full)
      if (u.id !== user.id) entry.role = 'user'
      return entry
    })
  const calls = isAdmin
    ? db.calls
    : db.calls.filter(
        (c) =>
          myConvIds.has(c.conversationId) ||
          c.callerId === user.id ||
          (c.calleeIds || []).includes(user.id),
      )
  const visibleGames = isAdmin
    ? db.games
    : db.games.filter((g) => g.challengerId === user.id || g.opponentId === user.id)
  return {
    version: 4,
    users,
    conversations,
    messages,
    conversationStates: isAdmin ? db.conversationStates : db.conversationStates.filter((s) => s.userId === user.id),
    calls,
    games: visibleGames.map((g) => gameForViewer(g, user.id)),
    notifications: db.notifications.filter((n) => n.userId === user.id),
    reports: isAdmin ? db.reports : [],
    auditLog: isAdmin ? db.auditLog : [],
  }
}

function authPayload(user, extra = {}) {
  return { ok: true, me: publicUser(user, true), state: stateFor(user), ...extra }
}

function upsertConvState(userId, conversationId, patch = {}) {
  const idx = db.conversationStates.findIndex((s) => s.userId === userId && s.conversationId === conversationId)
  if (idx === -1) {
    db.conversationStates.push({
      userId,
      conversationId,
      pinned: false,
      muted: false,
      archived: false,
      lastReadAt: 0,
      ...patch,
    })
  } else {
    db.conversationStates[idx] = { ...db.conversationStates[idx], ...patch }
  }
}

function convStateOf(userId, conversationId) {
  return db.conversationStates.find((s) => s.userId === userId && s.conversationId === conversationId)
}

function previewTextOfMessage(m) {
  if (!m) return ''
  if (m.type === 'image') return m.text || '📷 Zdjęcie'
  if (m.type === 'file') return `📎 ${m.attachment?.name || 'Plik'}`
  if (m.type === 'voice') return '🎤 Wiadomość głosowa'
  if (m.type === 'call') return m.text || '📞 Połączenie'
  return m.text || ''
}

function sendEvent(userId, event, data) {
  const clients = sseClients.get(userId)
  if (!clients) return
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`
  for (const res of clients) {
    try { res.write(payload) } catch { /* połączenie już zamknięte */ }
  }
}

function broadcastState(userIds) {
  const ids = userIds ? [...new Set(userIds)] : db.users.map((u) => u.id)
  for (const id of ids) sendEvent(id, 'state:changed', {})
}

function broadcastPresence(user) {
  const data = { userId: user.id, lastSeen: user.lastSeen, showOnline: user.showOnline !== false }
  for (const id of sseClients.keys()) sendEvent(id, 'presence', data)
}

function createSession(userId) {
  const token = randomBytes(32).toString('hex')
  db.sessions[hashToken(token)] = { userId, createdAt: Date.now(), expiresAt: Date.now() + SESSION_TTL }
  return token
}

function sessionCookie(token, maxAgeSeconds = Math.floor(SESSION_TTL / 1000)) {
  return `orbit_session=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${maxAgeSeconds}`
}

function destroySession(req) {
  const token = parseCookies(req.headers.cookie || '').orbit_session
  if (!token) return
  const key = hashToken(token)
  if (db.sessions[key]) {
    delete db.sessions[key]
    saveDb()
  }
}

const touchMap = new Map()

function authenticate(req) {
  const token = parseCookies(req.headers.cookie || '').orbit_session
  if (!token) return null
  const key = hashToken(token)
  const session = db.sessions[key]
  if (!session) return null
  if (session.expiresAt < Date.now()) {
    delete db.sessions[key]
    saveDb()
    return null
  }
  const user = db.users.find((u) => u.id === session.userId)
  if (!user || user.status === 'blocked') return null
  const lastTouch = touchMap.get(user.id) || 0
  if (Date.now() - lastTouch > 15000) {
    touchMap.set(user.id, Date.now())
    user.lastSeen = Date.now()
  }
  return user
}

// ── SSE ─────────────────────────────────────────────────────────────────────
const sseClients = new Map()

function addSseClient(user, res) {
  let set = sseClients.get(user.id)
  if (!set) {
    set = new Set()
    sseClients.set(user.id, set)
  }
  set.add(res)
  user.lastSeen = Date.now()
  saveDb()
  broadcastPresence(user)
}

function removeSseClient(userId, res) {
  const set = sseClients.get(userId)
  if (!set) return
  set.delete(res)
  if (set.size === 0) {
    sseClients.delete(userId)
    const user = db.users.find((u) => u.id === userId)
    if (user) {
      user.lastSeen = Date.now() - 4 * 60 * 1000
      saveDb()
      broadcastPresence(user)
    }
  }
}

// ── Konfiguracja e-mail / SMS ──────────────────────────────────────────────
// Wartości zapisane w panelu administratora mają pierwszeństwo przed zmiennymi
// środowiskowymi. Sekrety nigdy nie są zwracane do klienta w pełnej postaci.
function integrationConfig() {
  const stored = db.integrations || {}
  const emailStored = stored.email || {}
  const smsStored = stored.sms || {}
  return {
    email: {
      apiKey: String(emailStored.apiKey || process.env.RESEND_API_KEY || '').trim(),
      from: String(emailStored.from || process.env.MAIL_FROM || 'Orbit <onboarding@resend.dev>').trim(),
    },
    sms: {
      accountSid: String(smsStored.accountSid || process.env.TWILIO_ACCOUNT_SID || '').trim(),
      authToken: String(smsStored.authToken || process.env.TWILIO_AUTH_TOKEN || '').trim(),
      from: String(smsStored.from || process.env.TWILIO_FROM || '').trim(),
    },
  }
}

function smsConfigured(sms) {
  return Boolean(sms.accountSid && sms.authToken && sms.from)
}

function maskSecret(value = '') {
  const s = String(value)
  if (!s) return ''
  if (s.length <= 8) return '•'.repeat(Math.max(4, s.length))
  return `${s.slice(0, 3)}••••••${s.slice(-4)}`
}

function publicIntegrations() {
  const cfg = integrationConfig()
  const stored = db.integrations || {}
  const emailStored = stored.email || {}
  const smsStored = stored.sms || {}
  const envEmail = Boolean(process.env.RESEND_API_KEY)
  const envSms = Boolean(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM)
  const emailPanel = Boolean(emailStored.apiKey)
  const smsPanel = Boolean(smsStored.accountSid && smsStored.authToken && smsStored.from)
  return {
    email: {
      provider: 'resend',
      configured: Boolean(cfg.email.apiKey),
      source: emailPanel ? 'panel' : envEmail ? 'env' : 'none',
      hasPanelConfig: Boolean(emailStored.apiKey || emailStored.from),
      from: cfg.email.from,
      apiKeyHint: maskSecret(cfg.email.apiKey),
      apiKeyStored: Boolean(emailStored.apiKey),
      fromStored: Boolean(emailStored.from),
    },
    sms: {
      provider: 'twilio',
      configured: smsConfigured(cfg.sms),
      source: smsPanel ? 'panel' : envSms ? 'env' : 'none',
      hasPanelConfig: Boolean(smsStored.accountSid || smsStored.authToken || smsStored.from),
      accountSid: cfg.sms.accountSid,
      from: cfg.sms.from,
      authTokenHint: maskSecret(cfg.sms.authToken),
      authTokenStored: Boolean(smsStored.authToken),
      accountSidStored: Boolean(smsStored.accountSid),
      fromStored: Boolean(smsStored.from),
    },
  }
}

async function providerFailure(response, fallback) {
  let detail = ''
  try {
    const data = await response.json()
    detail = String(data?.message || data?.error || '').trim()
  } catch {
    /* odpowiedź dostawcy nie jest JSON-em */
  }
  const error = new Error(detail ? `${fallback}: ${detail.slice(0, 220)}` : fallback)
  error.providerStatus = response.status
  return error
}

async function sendEmail(cfg, { to, subject, text }) {
  let response
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: cfg.from || 'Orbit <onboarding@resend.dev>',
        to: [to],
        subject,
        text,
      }),
    })
  } catch {
    throw new Error('Brak połączenia z serwerem Resend.')
  }
  if (!response.ok) throw await providerFailure(response, `Resend odrzucił żądanie (HTTP ${response.status})`)
}

async function sendSms(cfg, { to, body }) {
  const sid = cfg.accountSid
  let response
  try {
    response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${sid}:${cfg.authToken}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        To: to,
        From: cfg.from,
        Body: body,
      }),
    })
  } catch {
    throw new Error('Brak połączenia z serwerem Twilio.')
  }
  if (!response.ok) throw await providerFailure(response, `Twilio odrzuciło żądanie (HTTP ${response.status})`)
}

// ── Weryfikacja e-mail / SMS ───────────────────────────────────────────────
async function deliverCode(pending, code) {
  const cfg = integrationConfig()
  if (pending.method === 'email' && cfg.email.apiKey && pending.email) {
    try {
      await sendEmail(cfg.email, {
        to: pending.email,
        subject: `Twój kod weryfikacyjny Orbit: ${code}`,
        text: `Cześć ${pending.name},\n\nTwój kod weryfikacyjny Orbit to: ${code}\n\nKod jest ważny przez 15 minut. Jeśli to nie Ty, zignoruj tę wiadomość.`,
      })
    } catch {
      throw new HttpError(502, 'Nie udało się wysłać e-maila z kodem weryfikacyjnym. Sprawdź konfigurację poczty w panelu administratora.')
    }
    return { delivered: true }
  }
  if (pending.method === 'phone' && smsConfigured(cfg.sms) && pending.phone) {
    try {
      await sendSms(cfg.sms, {
        to: pending.phone,
        body: `Orbit: Twój kod weryfikacyjny to ${code}. Kod jest ważny 15 minut.`,
      })
    } catch {
      throw new HttpError(502, 'Nie udało się wysłać SMS-a z kodem weryfikacyjnym. Sprawdź konfigurację SMS w panelu administratora.')
    }
    return { delivered: true }
  }
  return { delivered: false }
}

// ── HTTP helpers ────────────────────────────────────────────────────────────
class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8',
}

function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  })
  res.end(JSON.stringify(data))
}

function readJson(req) {
  return new Promise((resolveBody, rejectBody) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY) {
        rejectBody(new HttpError(413, 'Przesłane dane są zbyt duże.'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (!chunks.length) return resolveBody({})
      try {
        resolveBody(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        rejectBody(new HttpError(400, 'Nieprawidłowy format danych.'))
      }
    })
    req.on('error', () => rejectBody(new HttpError(400, 'Nie udało się odczytać danych.')))
  })
}

function requireUser(req) {
  const user = authenticate(req)
  if (!user) throw new HttpError(401, 'Sesja wygasła. Zaloguj się ponownie.')
  return user
}

function requireAdmin(req) {
  const user = requireUser(req)
  if (user.role !== 'admin') throw new HttpError(403, 'Brak wymaganych uprawnień.')
  return user
}

function getConversationForUser(user, conversationId) {
  const conv = db.conversations.find((c) => c.id === conversationId)
  if (!conv || !conv.participantIds.includes(user.id)) throw new HttpError(404, 'Nie znaleziono rozmowy.')
  return conv
}

function findOrCreateDm(user, targetId) {
  const target = db.users.find((u) => u.id === targetId)
  if (!target || target.id === user.id) throw new HttpError(400, 'Nie można rozpocząć rozmowy z tym użytkownikiem.')
  if (target.status !== 'active') throw new HttpError(403, 'To konto zostało zablokowane.')
  const existing = db.conversations.find(
    (c) =>
      c.type === 'dm' &&
      c.participantIds.length === 2 &&
      c.participantIds.includes(user.id) &&
      c.participantIds.includes(targetId),
  )
  if (existing) return existing
  const now = Date.now()
  const conv = {
    id: uid('conv'),
    type: 'dm',
    participantIds: [user.id, targetId],
    createdAt: now,
    updatedAt: now,
  }
  db.conversations.push(conv)
  upsertConvState(user.id, conv.id, { lastReadAt: now })
  upsertConvState(targetId, conv.id, { lastReadAt: 0 })
  return conv
}

function createNotification(userId, data) {
  db.notifications.push({
    id: uid('n'),
    userId,
    type: data.type || 'message',
    title: data.title || 'Orbit',
    body: data.body || '',
    conversationId: data.conversationId || null,
    actorId: data.actorId || null,
    createdAt: Date.now(),
    read: false,
  })
}

function addAudit(admin, action, detail) {
  const entry = { id: uid('a'), adminId: admin.id, action, detail, createdAt: Date.now() }
  db.auditLog.unshift(entry)
  return entry
}

// ── Połączenia ──────────────────────────────────────────────────────────────
const activeCalls = new Map()

function publicCall(call) {
  return {
    id: call.id,
    conversationId: call.conversationId,
    callerId: call.callerId,
    calleeIds: call.calleeIds,
    type: call.type,
    status: call.answeredAt ? 'answered' : 'ringing',
    startedAt: call.startedAt,
    answeredAt: call.answeredAt || null,
  }
}

function callParticipants(call) {
  return [...new Set([call.callerId, ...call.calleeIds])]
}

function finalizeCall(call, outcome) {
  if (!activeCalls.has(call.id)) return null
  activeCalls.delete(call.id)
  if (call.timer) clearTimeout(call.timer)
  const now = Date.now()
  const status = call.answeredAt ? 'answered' : outcome
  const duration = call.answeredAt ? Math.max(0, Math.floor((now - call.answeredAt) / 1000)) : 0
  const isVideo = call.type === 'video'
  const mediaWord = isVideo ? 'Rozmowa wideo' : 'Połączenie głosowe'
  const label =
    status === 'answered'
      ? `${isVideo ? '📹' : '📞'} ${mediaWord} · ${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
      : status === 'missed'
        ? `${isVideo ? '📹' : '📞'} Nieodebrane połączenie ${isVideo ? 'wideo' : 'głosowe'}`
        : status === 'declined'
          ? `${isVideo ? '📹' : '📞'} Połączenie odrzucone`
          : `${isVideo ? '📹' : '📞'} Połączenie anulowane`
  const record = {
    id: call.id,
    conversationId: call.conversationId,
    callerId: call.callerId,
    calleeIds: call.calleeIds,
    type: call.type,
    status,
    startedAt: call.startedAt,
    duration,
  }
  db.calls.push(record)
  const conv = db.conversations.find((c) => c.id === call.conversationId)
  if (conv) {
    conv.updatedAt = now
    const callMsg = {
      id: uid('m'),
      conversationId: conv.id,
      senderId: call.callerId,
      createdAt: now,
      type: 'call',
      text: label,
      status: 'read',
      call: { type: call.type, status, duration },
    }
    db.messages.push(callMsg)
    if (status === 'missed') {
      for (const calleeId of call.calleeIds) {
        if (calleeId === call.callerId) continue
        createNotification(calleeId, {
          type: 'call',
          title: 'Nieodebrane połączenie',
          body: `${isVideo ? 'Rozmowa wideo' : 'Połączenie głosowe'} od ${db.users.find((u) => u.id === call.callerId)?.name || 'użytkownika'}`,
          conversationId: conv.id,
          actorId: call.callerId,
        })
      }
    }
  }
  saveDb()
  const endedPayload = { callId: call.id, call: record, status, duration, conversationId: call.conversationId }
  for (const id of callParticipants(call)) sendEvent(id, 'call:ended', endedPayload)
  broadcastState(callParticipants(call))
  return record
}

// ── Routing API ─────────────────────────────────────────────────────────────
const routes = []
function route(method, pattern, handler) {
  const keys = []
  const regex = new RegExp(
    '^' +
      pattern.replace(/:[A-Za-z]+/g, (match) => {
        keys.push(match.slice(1))
        return '([^/]+)'
      }) +
      '$',
  )
  routes.push({ method, regex, keys, handler })
}

// Konfiguracja publiczna klienta
route('GET', '/api/config', async ({ res }) => {
  let iceServers = [{ urls: 'stun:stun.l.google.com:19302' }]
  if (process.env.ICE_SERVERS) {
    try {
      const parsed = JSON.parse(process.env.ICE_SERVERS)
      if (Array.isArray(parsed) && parsed.length) iceServers = parsed
    } catch {
      /* nieprawidłowy JSON — używamy domyślnego STUN */
    }
  }
  sendJson(res, 200, { ok: true, iceServers })
})

// Autoryzacja
route('POST', '/api/auth/register', async ({ req, res, body }) => {
  const method = body.method === 'phone' ? 'phone' : 'email'
  const name = String(body.name || '').trim()
  const email = method === 'email' ? normalizeEmail(body.email) : ''
  const phone = method === 'phone' ? normalizePhone(body.phone) : ''
  const password = String(body.password || '')
  if (name.length < 3) throw new HttpError(400, 'Podaj imię i nazwisko (min. 3 znaki).')
  if (method === 'email' && !EMAIL_RE.test(email)) throw new HttpError(400, 'Podaj poprawny adres e-mail.')
  if (method === 'phone' && phoneDigits(phone).length < 9) throw new HttpError(400, 'Podaj poprawny numer telefonu (min. 9 cyfr).')
  const pwProblem = passwordProblem(password)
  if (pwProblem) throw new HttpError(400, pwProblem)

  if (method === 'email') {
    if (db.users.some((u) => u.email && u.email.toLowerCase() === email)) {
      throw new HttpError(409, 'Konto z tym adresem e-mail już istnieje. Zaloguj się lub odzyskaj hasło.')
    }
  } else {
    const digits = phoneDigits(phone).slice(-9)
    if (db.users.some((u) => u.phone && phoneDigits(u.phone).slice(-9) === digits)) {
      throw new HttpError(409, 'Konto z tym numerem telefonu już istnieje. Zaloguj się lub odzyskaj hasło.')
    }
  }

  const key = identifierKey(method, email, phone)
  const code = String(randomInt(0, 1000000)).padStart(6, '0')
  const pending = {
    name,
    method,
    email,
    phone,
    passwordHash: hashPassword(password),
    code,
    attempts: 0,
    createdAt: Date.now(),
    expiresAt: Date.now() + CODE_TTL,
  }
  const delivery = await deliverCode(pending, code)
  db.pending[key] = pending
  saveDb()
  sendJson(res, 200, {
    ok: true,
    pending: {
      identifier: key,
      method,
      targetMasked: method === 'email' ? maskEmail(email) : maskPhone(phone),
      devCode: delivery.delivered ? null : code,
    },
  })
})

route('POST', '/api/auth/resend', async ({ res, body }) => {
  const key = String(body.identifier || '')
  const pending = db.pending[key]
  if (!pending) throw new HttpError(404, 'Rejestracja wygasła. Wypełnij formularz ponownie.')
  if (pending.expiresAt < Date.now()) {
    delete db.pending[key]
    saveDb()
    throw new HttpError(410, 'Kod wygasł. Wypełnij formularz rejestracji ponownie.')
  }
  const code = String(randomInt(0, 1000000)).padStart(6, '0')
  const delivery = await deliverCode(pending, code)
  pending.code = code
  pending.attempts = 0
  pending.expiresAt = Date.now() + CODE_TTL
  saveDb()
  sendJson(res, 200, {
    ok: true,
    pending: {
      identifier: key,
      method: pending.method,
      targetMasked: pending.method === 'email' ? maskEmail(pending.email) : maskPhone(pending.phone),
      devCode: delivery.delivered ? null : code,
    },
  })
})

route('POST', '/api/auth/verify', async ({ req, res, body }) => {
  const key = String(body.identifier || '')
  const code = String(body.code || '').replace(/\D/g, '')
  const pending = db.pending[key]
  if (!pending) throw new HttpError(404, 'Rejestracja wygasła. Wypełnij formularz ponownie.')
  if (pending.expiresAt < Date.now()) {
    delete db.pending[key]
    saveDb()
    throw new HttpError(410, 'Kod wygasł. Wypełnij formularz rejestracji ponownie.')
  }
  if (pending.attempts >= 5) {
    delete db.pending[key]
    saveDb()
    throw new HttpError(429, 'Zbyt wiele nieudanych prób. Poproś o nowy kod.')
  }
  if (pending.method === 'email') {
    if (db.users.some((u) => u.email && u.email.toLowerCase() === pending.email)) {
      delete db.pending[key]
      saveDb()
      throw new HttpError(409, 'Konto z tym adresem e-mail już istnieje.')
    }
  } else if (db.users.some((u) => u.phone && phoneDigits(u.phone).slice(-9) === phoneDigits(pending.phone).slice(-9))) {
    delete db.pending[key]
    saveDb()
    throw new HttpError(409, 'Konto z tym numerem telefonu już istnieje.')
  }
  if (code.length !== 6 || code !== pending.code) {
    pending.attempts += 1
    saveDb()
    throw new HttpError(400, 'Kod jest nieprawidłowy. Sprawdź cyfry i spróbuj ponownie.')
  }

  const now = Date.now()
  const isPrivileged = pending.method === 'email' && pending.email === ADMIN_EMAIL
  const user = {
    id: uid('u'),
    name: pending.name,
    email: pending.email,
    phone: pending.phone,
    passwordHash: pending.passwordHash,
    role: isPrivileged ? 'admin' : 'user',
    verified: true,
    verifyMethod: pending.method,
    status: 'active',
    avatarTheme: AVATAR_GRADIENTS[randomInt(0, AVATAR_GRADIENTS.length)],
    avatarUrl: null,
    about: 'Cześć! Jestem w Orbit 👋',
    showOnline: true,
    lastSeen: now,
    createdAt: now,
  }
  db.users.push(user)

  const savedConv = {
    id: uid('conv'),
    type: 'saved',
    participantIds: [user.id],
    createdAt: now,
    updatedAt: now,
  }
  db.conversations.push(savedConv)
  upsertConvState(user.id, savedConv.id, { lastReadAt: now })
  createNotification(user.id, {
    type: 'system',
    title: 'Witaj w Orbit!',
    body: 'Twoje konto zostało potwierdzone i jest gotowe do rozmów.',
  })
  delete db.pending[key]
  const token = createSession(user.id)
  saveDb()
  broadcastState()
  sendJson(res, 200, { ok: true, user: publicUser(user, true) }, { 'Set-Cookie': sessionCookie(token) })
})

route('POST', '/api/auth/login', async ({ req, res, body }) => {
  const identifier = String(body.identifier || '').trim()
  const password = String(body.password || '')
  if (!identifier || !password) throw new HttpError(400, 'Podaj dane logowania.')
  const user = findUserByLogin(identifier)
  if (!user) throw new HttpError(404, 'Nie znaleziono konta z podanym e-mailem lub numerem telefonu.')
  if (user.status === 'blocked') throw new HttpError(403, 'To konto zostało zablokowane przez administratora.')
  if (!user.verified) throw new HttpError(403, 'Konto nie zostało jeszcze potwierdzone.')
  if (!verifyPassword(password, user.passwordHash)) throw new HttpError(401, 'Nieprawidłowe hasło. Sprawdź je i spróbuj ponownie.')
  user.lastSeen = Date.now()
  const token = createSession(user.id)
  saveDb()
  broadcastPresence(user)
  sendJson(res, 200, authPayload(user), { 'Set-Cookie': sessionCookie(token) })
})

route('POST', '/api/auth/logout', async ({ req, res }) => {
  const token = parseCookies(req.headers.cookie || '').orbit_session
  const session = token ? db.sessions[hashToken(token)] : null
  const user = session ? db.users.find((u) => u.id === session.userId) : null
  destroySession(req)
  if (user) {
    user.lastSeen = Date.now() - 4 * 60 * 1000
    saveDb()
    broadcastPresence(user)
  }
  sendJson(res, 200, { ok: true }, { 'Set-Cookie': sessionCookie('', 0) })
})

route('POST', '/api/auth/reset/request', async ({ res, body }) => {
  const identifier = String(body.identifier || '').trim()
  const user = findUserByLogin(identifier)
  if (!user) throw new HttpError(404, 'Nie znaleziono konta z podanym e-mailem lub numerem telefonu.')
  const code = String(randomInt(0, 1000000)).padStart(6, '0')
  const record = { userId: user.id, code, attempts: 0, expiresAt: Date.now() + CODE_TTL }
  const delivery = await deliverCode({ method: user.email ? 'email' : 'phone', email: user.email, phone: user.phone, name: user.name }, code)
  db.resetCodes[user.id] = record
  saveDb()
  sendJson(res, 200, {
    ok: true,
    resetId: user.id,
    targetMasked: user.email ? maskEmail(user.email) : maskPhone(user.phone),
    devCode: delivery.delivered ? null : code,
  })
})

route('POST', '/api/auth/reset/confirm', async ({ res, body }) => {
  const resetId = String(body.resetId || '')
  const code = String(body.code || '').replace(/\D/g, '')
  const password = String(body.password || '')
  const record = db.resetCodes[resetId]
  if (!record) throw new HttpError(404, 'Nie znaleziono aktywnego kodu resetującego.')
  if (record.expiresAt < Date.now()) {
    delete db.resetCodes[resetId]
    saveDb()
    throw new HttpError(410, 'Kod resetujący wygasł. Poproś o nowy.')
  }
  if (record.attempts >= 5) {
    delete db.resetCodes[resetId]
    saveDb()
    throw new HttpError(429, 'Zbyt wiele nieudanych prób. Poproś o nowy kod.')
  }
  if (code !== record.code) {
    record.attempts += 1
    saveDb()
    throw new HttpError(400, 'Nieprawidłowy kod resetujący.')
  }
  const pwProblem = passwordProblem(password)
  if (pwProblem) throw new HttpError(400, pwProblem)
  const user = db.users.find((u) => u.id === record.userId)
  if (!user) throw new HttpError(404, 'Nie znaleziono konta.')
  user.passwordHash = hashPassword(password)
  for (const [key, session] of Object.entries(db.sessions)) {
    if (session.userId === user.id) delete db.sessions[key]
  }
  delete db.resetCodes[resetId]
  saveDb()
  sendJson(res, 200, { ok: true })
})

// Stan
route('GET', '/api/state', async ({ req, res }) => {
  const user = requireUser(req)
  sendJson(res, 200, authPayload(user))
})

// Rozmowy
route('POST', '/api/conversations', async ({ req, res, body }) => {
  const user = requireUser(req)
  const type = body.type === 'group' ? 'group' : 'dm'
  if (type === 'dm') {
    const targetId = body.participantIds?.[0]
    const conv = findOrCreateDm(user, targetId)
    saveDb()
    broadcastState(conv.participantIds)
    sendJson(res, 200, authPayload(user, { conversationId: conv.id }))
    return
  }
  const name = String(body.name || '').trim()
  if (name.length < 3) throw new HttpError(400, 'Nazwa grupy musi mieć co najmniej 3 znaki.')
  const requested = Array.isArray(body.participantIds) ? body.participantIds : []
  const members = [...new Set(requested)].filter((id) => id !== user.id && db.users.some((u) => u.id === id && u.status === 'active'))
  if (!members.length) throw new HttpError(400, 'Wybierz co najmniej jedną osobę do nowej grupy.')
  const now = Date.now()
  const conv = {
    id: uid('conv'),
    type: 'group',
    name,
    participantIds: [user.id, ...members],
    avatarTheme: AVATAR_GRADIENTS[randomInt(0, AVATAR_GRADIENTS.length)],
    about: 'Nowa grupa w Orbit',
    createdAt: now,
    updatedAt: now,
  }
  db.conversations.push(conv)
  for (const pid of conv.participantIds) {
    upsertConvState(pid, conv.id, { lastReadAt: pid === user.id ? now : 0 })
  }
  saveDb()
  broadcastState(conv.participantIds)
  sendJson(res, 200, authPayload(user, { conversationId: conv.id }))
})

route('POST', '/api/conversations/:id/read', async ({ req, res, params }) => {
  const user = requireUser(req)
  const conv = getConversationForUser(user, params.id)
  const now = Date.now()
  upsertConvState(user.id, conv.id, { lastReadAt: now })
  for (const n of db.notifications) {
    if (n.userId === user.id && n.conversationId === conv.id && !n.read) n.read = true
  }
  let changed = false
  for (const m of db.messages) {
    if (m.conversationId === conv.id && m.senderId !== user.id && m.status !== 'read') {
      m.status = 'read'
      changed = true
    }
  }
  saveDb()
  if (changed) broadcastState(conv.participantIds)
  sendJson(res, 200, authPayload(user))
})

route('POST', '/api/conversations/:id/flags', async ({ req, res, params, body }) => {
  const user = requireUser(req)
  const conv = getConversationForUser(user, params.id)
  const flag = String(body.flag || '')
  if (!['pinned', 'muted', 'archived'].includes(flag)) throw new HttpError(400, 'Nieprawidłowa opcja rozmowy.')
  const current = convStateOf(user.id, conv.id)
  upsertConvState(user.id, conv.id, { [flag]: !(current ? current[flag] : false) })
  saveDb()
  sendJson(res, 200, authPayload(user))
})

// Wiadomości
route('POST', '/api/messages', async ({ req, res, body }) => {
  const user = requireUser(req)
  const conv = getConversationForUser(user, String(body.conversationId || ''))
  const type = ['text', 'image', 'file', 'voice'].includes(body.type) ? body.type : 'text'
  const text = String(body.text || '').slice(0, 8000)
  if (type === 'text' && !text.trim()) throw new HttpError(400, 'Wiadomość nie może być pusta.')
  let attachment = null
  if (body.attachment) {
    attachment = {
      name: String(body.attachment.name || 'załącznik').slice(0, 180),
      size: Number(body.attachment.size) || 0,
      mime: String(body.attachment.mime || 'application/octet-stream').slice(0, 120),
      dataUrl: String(body.attachment.dataUrl || ''),
      duration: body.attachment.duration ? Number(body.attachment.duration) || null : undefined,
    }
    if (attachment.dataUrl.length > 4 * 1024 * 1024) throw new HttpError(413, 'Załącznik jest zbyt duży.')
  }
  if (conv.type === 'dm') {
    const otherId = conv.participantIds.find((id) => id !== user.id)
    const other = db.users.find((u) => u.id === otherId)
    if (other?.status === 'blocked') throw new HttpError(403, 'To konto zostało zablokowane przez administratora.')
  }
  const now = Date.now()
  const msg = {
    id: uid('m'),
    conversationId: conv.id,
    senderId: user.id,
    createdAt: now,
    type,
    text,
    status: conv.type === 'saved' ? 'read' : 'sent',
    replyTo: body.replyTo
      ? {
          id: String(body.replyTo.id || ''),
          senderName: String(body.replyTo.senderName || '').slice(0, 120),
          text: String(body.replyTo.text || '').slice(0, 500),
        }
      : null,
    attachment,
    reactions: [],
  }
  db.messages.push(msg)
  conv.updatedAt = now
  upsertConvState(user.id, conv.id, { lastReadAt: now })
  const bodyPreview = previewTextOfMessage(msg)
  const recipients = conv.participantIds.filter((id) => id !== user.id)
  for (const rid of recipients) {
    if (!db.users.some((u) => u.id === rid)) continue
    createNotification(rid, {
      type: 'message',
      title: conv.type === 'group' ? conv.name : user.name,
      body: conv.type === 'group' ? `${user.name.split(' ')[0]}: ${bodyPreview}` : bodyPreview,
      conversationId: conv.id,
      actorId: user.id,
    })
  }
  saveDb()
  for (const rid of recipients) {
    sendEvent(rid, 'message', {
      message: msg,
      conversation: conv,
      actor: publicUser(user, false),
    })
  }
  broadcastState(conv.participantIds)
  sendJson(res, 200, authPayload(user, { message: msg }))
})

route('PATCH', '/api/messages/:id', async ({ req, res, params, body }) => {
  const user = requireUser(req)
  const msg = db.messages.find((m) => m.id === params.id)
  if (!msg || msg.deleted) throw new HttpError(404, 'Nie znaleziono wiadomości.')
  if (msg.senderId !== user.id) throw new HttpError(403, 'Możesz edytować tylko własne wiadomości.')
  if (msg.type !== 'text') throw new HttpError(400, 'Tej wiadomości nie można edytować.')
  const text = String(body.text || '').trim()
  if (!text) throw new HttpError(400, 'Wiadomość nie może być pusta.')
  msg.text = text.slice(0, 8000)
  msg.editedAt = Date.now()
  saveDb()
  const conv = db.conversations.find((c) => c.id === msg.conversationId)
  if (conv) broadcastState(conv.participantIds)
  sendJson(res, 200, authPayload(user))
})

route('DELETE', '/api/messages/:id', async ({ req, res, params }) => {
  const user = requireUser(req)
  const msg = db.messages.find((m) => m.id === params.id)
  if (!msg) throw new HttpError(404, 'Nie znaleziono wiadomości.')
  if (msg.senderId !== user.id) throw new HttpError(403, 'Możesz usuwać tylko własne wiadomości.')
  msg.deleted = true
  msg.text = ''
  msg.attachment = null
  msg.replyTo = null
  msg.reactions = []
  saveDb()
  const conv = db.conversations.find((c) => c.id === msg.conversationId)
  if (conv) broadcastState(conv.participantIds)
  sendJson(res, 200, authPayload(user))
})

route('POST', '/api/messages/:id/reactions', async ({ req, res, params, body }) => {
  const user = requireUser(req)
  const msg = db.messages.find((m) => m.id === params.id)
  if (!msg || msg.deleted) throw new HttpError(404, 'Nie znaleziono wiadomości.')
  const conv = getConversationForUser(user, msg.conversationId)
  const emoji = String(body.emoji || '').trim().slice(0, 12)
  if (!emoji) throw new HttpError(400, 'Nieprawidłowa reakcja.')
  const reactions = msg.reactions || []
  const existing = reactions.find((r) => r.emoji === emoji)
  if (existing) {
    const mine = existing.users.includes(user.id)
    existing.users = mine ? existing.users.filter((id) => id !== user.id) : [...existing.users, user.id]
  } else {
    reactions.push({ emoji, users: [user.id] })
  }
  msg.reactions = reactions.filter((r) => r.users.length > 0)
  saveDb()
  broadcastState(conv.participantIds)
  sendJson(res, 200, authPayload(user))
})

route('POST', '/api/typing', async ({ req, res, body }) => {
  const user = requireUser(req)
  const conv = getConversationForUser(user, String(body.conversationId || ''))
  for (const pid of conv.participantIds) {
    if (pid === user.id) continue
    sendEvent(pid, 'typing', { conversationId: conv.id, userId: user.id, isTyping: Boolean(body.isTyping) })
  }
  sendJson(res, 200, { ok: true })
})

// Profil
route('PATCH', '/api/profile', async ({ req, res, body }) => {
  const user = requireUser(req)
  const patch = body.patch && typeof body.patch === 'object' ? body.patch : body
  if (patch.name !== undefined) {
    const name = String(patch.name).trim()
    if (name.length < 3) throw new HttpError(400, 'Imię i nazwisko musi mieć co najmniej 3 znaki.')
    user.name = name.slice(0, 80)
  }
  if (patch.about !== undefined) user.about = String(patch.about).trim().slice(0, 140)
  if (patch.phone !== undefined) {
    const phone = normalizePhone(patch.phone)
    if (phone && phoneDigits(phone).length < 9) throw new HttpError(400, 'Numer telefonu jest nieprawidłowy.')
    if (phone) {
      const digits = phoneDigits(phone).slice(-9)
      const duplicate = db.users.some((u) => u.id !== user.id && u.phone && phoneDigits(u.phone).slice(-9) === digits)
      if (duplicate) throw new HttpError(409, 'Ten numer telefonu jest już przypisany do innego konta.')
    }
    user.phone = phone
  }
  if (patch.avatarUrl !== undefined) {
    const url = patch.avatarUrl === null ? null : String(patch.avatarUrl)
    if (url && (!url.startsWith('data:image/') || url.length > 2.5 * 1024 * 1024)) {
      throw new HttpError(400, 'Nieprawidłowy plik zdjęcia profilowego.')
    }
    user.avatarUrl = url
  }
  if (patch.avatarTheme !== undefined) {
    const theme = String(patch.avatarTheme)
    if (!AVATAR_GRADIENTS.includes(theme)) throw new HttpError(400, 'Nieprawidłowy motyw awatara.')
    user.avatarTheme = theme
  }
  if (patch.showOnline !== undefined) user.showOnline = Boolean(patch.showOnline)
  saveDb()
  broadcastState([user.id])
  sendJson(res, 200, authPayload(user))
})

route('POST', '/api/profile/password', async ({ req, res, body }) => {
  const user = requireUser(req)
  const currentPassword = String(body.currentPassword || '')
  const newPassword = String(body.newPassword || '')
  if (!verifyPassword(currentPassword, user.passwordHash)) throw new HttpError(400, 'Aktualne hasło jest nieprawidłowe.')
  const pwProblem = passwordProblem(newPassword)
  if (pwProblem) throw new HttpError(400, pwProblem)
  if (newPassword === currentPassword) throw new HttpError(400, 'Nowe hasło musi różnić się od aktualnego.')
  user.passwordHash = hashPassword(newPassword)
  saveDb()
  sendJson(res, 200, authPayload(user))
})

// Powiadomienia
route('POST', '/api/notifications/read-all', async ({ req, res }) => {
  const user = requireUser(req)
  for (const n of db.notifications) {
    if (n.userId === user.id) n.read = true
  }
  saveDb()
  sendJson(res, 200, authPayload(user))
})

route('POST', '/api/notifications/:id/read', async ({ req, res, params }) => {
  const user = requireUser(req)
  const notif = db.notifications.find((n) => n.id === params.id && n.userId === user.id)
  if (notif) {
    notif.read = true
    saveDb()
  }
  sendJson(res, 200, authPayload(user))
})

// Zgłoszenia
route('POST', '/api/reports', async ({ req, res, body }) => {
  const user = requireUser(req)
  const targetId = String(body.targetUserId || '')
  const target = db.users.find((u) => u.id === targetId)
  if (!target) throw new HttpError(404, 'Nie znaleziono zgłaszanego użytkownika.')
  const now = Date.now()
  const report = {
    id: uid('r'),
    reporterId: user.id,
    targetUserId: targetId,
    messageId: body.messageId ? String(body.messageId) : null,
    conversationId: body.conversationId ? String(body.conversationId) : null,
    reason: String(body.reason || 'Inne naruszenie zasad').slice(0, 160),
    details: String(body.details || 'Brak dodatkowego opisu.').slice(0, 2000),
    severity:
      body.reason === 'Podejrzane źródło / próba oszustwa' || body.reason === 'Nękanie lub obraźliwe treści'
        ? 'high'
        : 'medium',
    status: 'open',
    createdAt: now,
    resolvedAt: null,
    resolution: '',
  }
  db.reports.unshift(report)
  const admins = db.users.filter((u) => u.role === 'admin')
  for (const admin of admins) {
    const notif = {
      id: uid('n'),
      userId: admin.id,
      type: 'report',
      title: 'Nowe zgłoszenie użytkownika',
      body: `${user.name} zgłosił(a) ${target.name}: ${report.reason}`,
      conversationId: report.conversationId,
      actorId: user.id,
      createdAt: now,
      read: false,
    }
    db.notifications.push(notif)
    sendEvent(admin.id, 'notification', notif)
  }
  saveDb()
  broadcastState(admins.map((a) => a.id))
  sendJson(res, 200, authPayload(user))
})

// Panel administratora
route('POST', '/api/admin/users/:id/toggle-block', async ({ req, res, params }) => {
  const admin = requireAdmin(req)
  const target = db.users.find((u) => u.id === params.id)
  if (!target) throw new HttpError(404, 'Nie znaleziono użytkownika.')
  if (target.id === admin.id || target.role === 'admin') throw new HttpError(403, 'Nie można zablokować tego konta.')
  target.status = target.status === 'active' ? 'blocked' : 'active'
  const wasBlocked = target.status === 'blocked'
  if (wasBlocked) {
    for (const [key, session] of Object.entries(db.sessions)) {
      if (session.userId === target.id) delete db.sessions[key]
    }
    sendEvent(target.id, 'session:revoked', { reason: 'Twoje konto zostało zablokowane przez administratora.' })
  } else {
    target.lastSeen = Date.now()
  }
  addAudit(admin, wasBlocked ? 'Zablokowano użytkownika' : 'Odblokowano użytkownika', `${target.name} (${target.email || target.phone || target.id})`)
  saveDb()
  broadcastState()
  sendJson(res, 200, authPayload(admin, { message: wasBlocked ? `${target.name} nie może teraz korzystać z Orbit.` : `${target.name} może ponownie korzystać z Orbit.`, status: target.status }))
})

route('POST', '/api/admin/reports/:id/resolve', async ({ req, res, params, body }) => {
  const admin = requireAdmin(req)
  const report = db.reports.find((r) => r.id === params.id)
  if (!report || report.status === 'resolved') throw new HttpError(404, 'Nie znaleziono otwartego zgłoszenia.')
  const target = db.users.find((u) => u.id === report.targetUserId)
  const resolution = String(body.resolution || '').trim().slice(0, 1000) || 'Zgłoszenie rozpatrzone.'
  report.status = 'resolved'
  report.resolvedAt = Date.now()
  report.resolution = resolution
  addAudit(admin, 'Rozpatrzono zgłoszenie', `Zgłoszenie ${report.id} (${report.reason}) — ${target?.name || 'nieznany użytkownik'}: ${resolution.slice(0, 140)}`)
  saveDb()
  broadcastState([admin.id])
  sendJson(res, 200, authPayload(admin))
})

route('DELETE', '/api/admin/messages/:id', async ({ req, res, params }) => {
  const admin = requireAdmin(req)
  const msg = db.messages.find((m) => m.id === params.id)
  if (!msg) throw new HttpError(404, 'Nie znaleziono wiadomości.')
  if (!msg.deleted) {
    const sender = db.users.find((u) => u.id === msg.senderId)
    const conv = db.conversations.find((c) => c.id === msg.conversationId)
    const convName = conv
      ? conv.type === 'group'
        ? conv.name
        : conv.type === 'saved'
          ? 'Wiadomości zapisane'
          : conv.participantIds.map((id) => db.users.find((u) => u.id === id)?.name || '?').join(' ↔ ')
      : 'rozmowa'
    addAudit(admin, 'Usunięto wiadomość (moderacja)', `Nadawca: ${sender?.name || 'nieznany'} · ${convName}: ${String(msg.text || msg.attachment?.name || 'załącznik').slice(0, 120)}`)
    msg.deleted = true
    msg.text = ''
    msg.attachment = null
    msg.replyTo = null
    msg.reactions = []
  }
  saveDb()
  broadcastState()
  sendJson(res, 200, authPayload(admin))
})

route('POST', '/api/admin/audit', async ({ req, res, body }) => {
  const admin = requireAdmin(req)
  const action = String(body.action || '').trim().slice(0, 160)
  const detail = String(body.detail || '').trim().slice(0, 500)
  if (action) addAudit(admin, action, detail)
  saveDb()
  sendJson(res, 200, authPayload(admin))
})

// Konfiguracja dostawców e-mail / SMS (tylko administrator)
function validSenderAddress(value) {
  const raw = String(value || '').trim()
  if (!raw || raw.length > 200 || /[\r\n]/.test(raw)) return false
  const match = raw.match(/<([^<>]+)>$/)
  const address = match ? match[1].trim() : raw
  return EMAIL_RE.test(address)
}

function validSmsFrom(value) {
  const raw = String(value || '').trim()
  if (!raw || raw.length > 40 || /[\r\n]/.test(raw)) return false
  return /^\+[1-9]\d{6,14}$/.test(raw) || /^[A-Za-z0-9 ._-]{1,11}$/.test(raw)
}

route('GET', '/api/admin/integrations', async ({ req, res }) => {
  requireAdmin(req)
  sendJson(res, 200, { ok: true, integrations: publicIntegrations() })
})

route('PATCH', '/api/admin/integrations', async ({ req, res, body }) => {
  const admin = requireAdmin(req)
  if (!db.integrations || typeof db.integrations !== 'object') db.integrations = { email: {}, sms: {} }
  if (!db.integrations.email || typeof db.integrations.email !== 'object') db.integrations.email = {}
  if (!db.integrations.sms || typeof db.integrations.sms !== 'object') db.integrations.sms = {}
  const emailStored = db.integrations.email
  const smsStored = db.integrations.sms
  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key)
  const changedChannels = []
  let emailChanged = false
  let smsChanged = false

  const emailPatch = body?.email && typeof body.email === 'object' ? body.email : null
  if (emailPatch) {
    if (has(emailPatch, 'apiKey')) {
      if (emailPatch.apiKey === null) {
        if (emailStored.apiKey) {
          delete emailStored.apiKey
          emailChanged = true
        }
      } else {
        const apiKey = String(emailPatch.apiKey || '').trim()
        if (apiKey) {
          if (apiKey.length < 8 || apiKey.length > 300) throw new HttpError(400, 'Klucz API Resend ma nieprawidłową długość.')
          if (emailStored.apiKey !== apiKey) {
            emailStored.apiKey = apiKey
            emailChanged = true
          }
        }
      }
    }
    if (has(emailPatch, 'from')) {
      if (emailPatch.from === null) {
        if (emailStored.from) {
          delete emailStored.from
          emailChanged = true
        }
      } else {
        const from = String(emailPatch.from || '').trim()
        if (from) {
          if (!validSenderAddress(from)) throw new HttpError(400, 'Podaj poprawny adres nadawcy, np. Orbit <no-reply@twojadomena.pl>.')
          if (emailStored.from !== from) {
            emailStored.from = from
            emailChanged = true
          }
        }
      }
    }
    if (emailChanged) changedChannels.push('email')
  }

  const smsPatch = body?.sms && typeof body.sms === 'object' ? body.sms : null
  if (smsPatch) {
    if (has(smsPatch, 'accountSid')) {
      if (smsPatch.accountSid === null) {
        if (smsStored.accountSid) {
          delete smsStored.accountSid
          smsChanged = true
        }
      } else {
        const accountSid = String(smsPatch.accountSid || '').trim()
        if (accountSid) {
          if (!/^AC[0-9a-fA-F]{32}$/.test(accountSid)) throw new HttpError(400, 'Account SID Twilio powinien zaczynać się od „AC” i mieć 32 znaki szesnastkowe.')
          if (smsStored.accountSid !== accountSid) {
            smsStored.accountSid = accountSid
            smsChanged = true
          }
        }
      }
    }
    if (has(smsPatch, 'authToken')) {
      if (smsPatch.authToken === null) {
        if (smsStored.authToken) {
          delete smsStored.authToken
          smsChanged = true
        }
      } else {
        const authToken = String(smsPatch.authToken || '').trim()
        if (authToken) {
          if (authToken.length < 16 || authToken.length > 200 || /\s/.test(authToken)) {
            throw new HttpError(400, 'Auth Token Twilio ma nieprawidłowy format.')
          }
          if (smsStored.authToken !== authToken) {
            smsStored.authToken = authToken
            smsChanged = true
          }
        }
      }
    }
    if (has(smsPatch, 'from')) {
      if (smsPatch.from === null) {
        if (smsStored.from) {
          delete smsStored.from
          smsChanged = true
        }
      } else {
        const from = String(smsPatch.from || '').trim()
        if (from) {
          if (!validSmsFrom(from)) throw new HttpError(400, 'Podaj numer nadawcy SMS w formacie E.164 (np. +14155550123) lub nazwę nadawcy (max 11 znaków).')
          if (smsStored.from !== from) {
            smsStored.from = from
            smsChanged = true
          }
        }
      }
    }
    if (smsChanged) changedChannels.push('sms')
  }

  if (changedChannels.length) {
    const info = publicIntegrations()
    const cfg = integrationConfig()
    if (emailChanged) {
      addAudit(
        admin,
        'Zmieniono konfigurację e-maila',
        `Dostawca: Resend · ${info.email.configured ? 'kanał aktywny' : 'kanał nieaktywny'} · nadawca: ${cfg.email.from}`,
      )
    }
    if (smsChanged) {
      addAudit(
        admin,
        'Zmieniono konfigurację SMS',
        `Dostawca: Twilio · ${info.sms.configured ? 'kanał aktywny' : 'kanał nieaktywny'} · nadawca: ${cfg.sms.from || '—'}`,
      )
    }
    saveDb()
  }

  const labels = changedChannels.map((channel) => (channel === 'email' ? 'e-mail' : 'SMS'))
  sendJson(
    res,
    200,
    authPayload(admin, {
      integrations: publicIntegrations(),
      message: labels.length ? `Zapisano konfigurację: ${labels.join(', ')}.` : 'Brak zmian do zapisania.',
    }),
  )
})

route('POST', '/api/admin/integrations/test', async ({ req, res, body }) => {
  const admin = requireAdmin(req)
  const channel = body.channel === 'sms' ? 'sms' : 'email'
  const to = String(body.to || '').trim()
  const cfg = integrationConfig()
  const info = publicIntegrations()

  if (channel === 'email') {
    if (!EMAIL_RE.test(to)) throw new HttpError(400, 'Podaj poprawny adres e-mail do wysłania testu.')
    if (!info.email.configured) throw new HttpError(400, 'Najpierw zapisz klucz API Resend w konfiguracji e-maila.')
    try {
      await sendEmail(cfg.email, {
        to,
        subject: 'Test konfiguracji e-maila Orbit',
        text: `Cześć ${admin.name},\n\nTo jest testowa wiadomość z konfiguracji e-maila w Orbit. Jeśli ją widzisz, wysyłka działa poprawnie.\n\n— Orbit`,
      })
    } catch (error) {
      throw new HttpError(502, `Nie udało się wysłać testowego e-maila. ${error.message || 'Sprawdź klucz API i adres nadawcy.'}`)
    }
    addAudit(admin, 'Test konfiguracji e-maila', `Wysłano testowy e-mail na ${maskEmail(to)}`)
    saveDb()
    sendJson(
      res,
      200,
      authPayload(admin, {
        integrations: publicIntegrations(),
        message: `Testowy e-mail został wysłany na ${maskEmail(to)}. Sprawdź skrzynkę (także folder spam).`,
      }),
    )
    return
  }

  if (phoneDigits(to).length < 9) throw new HttpError(400, 'Podaj poprawny numer telefonu do wysłania testu (min. 9 cyfr).')
  if (!info.sms.configured) throw new HttpError(400, 'Najpierw uzupełnij Account SID, Auth Token i numer nadawcy Twilio.')
  try {
    await sendSms(cfg.sms, {
      to,
      body: 'Orbit: to jest testowa wiadomość SMS z konfiguracji panelu administratora. Jeśli ją widzisz, wysyłka działa poprawnie.',
    })
  } catch (error) {
    throw new HttpError(502, `Nie udało się wysłać testowego SMS-a. ${error.message || 'Sprawdź dane konta Twilio i numer nadawcy.'}`)
  }
  const lastThree = phoneDigits(to).slice(-3)
  addAudit(admin, 'Test konfiguracji SMS', `Wysłano testowy SMS na numer ••• ${lastThree}`)
  saveDb()
  sendJson(
    res,
    200,
    authPayload(admin, {
      integrations: publicIntegrations(),
      message: `Testowy SMS został wysłany na numer kończący się ${lastThree}. Sprawdź telefon.`,
    }),
  )
})

// ── Gry między kontaktami ───────────────────────────────────────────────────
const GAME_TYPES = {
  tictactoe: 'Kółko i krzyżyk',
  rps: 'Kamień, papier, nożyce',
  guess: 'Zgadnij liczbę',
}
const GUESS_MAX_ATTEMPTS = 30
const TTT_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]
const RPS_PICKS = ['rock', 'paper', 'scissors']

function newGameRecord(type, challengerId, opponentId, { active = false, turnId = null } = {}) {
  const now = Date.now()
  return {
    id: uid('g'),
    type,
    challengerId,
    opponentId,
    status: active ? 'active' : 'pending',
    board: Array(9).fill(null),
    picks: {},
    guesses: [],
    secret: type === 'guess' ? randomInt(1, 101) : null,
    range: { min: 1, max: 100 },
    turnId,
    winnerId: null,
    result: '',
    createdAt: now,
    updatedAt: now,
  }
}

function gameForViewer(game, viewerId) {
  if (game.type === 'guess') {
    const { secret, ...safe } = game
    return game.status === 'finished' ? { ...safe, secret } : safe
  }
  if (game.type === 'rps' && game.status === 'active') {
    const myPick = game.picks?.[viewerId] || null
    const opponentId = game.challengerId === viewerId ? game.opponentId : game.challengerId
    const opponentPick = game.picks?.[opponentId] || null
    return {
      ...game,
      picks: myPick && opponentPick ? { ...game.picks } : {},
      myPick: myPick || null,
      opponentPicked: Boolean(opponentPick),
    }
  }
  if (game.type === 'rps') {
    const myPick = game.picks?.[viewerId] || null
    const opponentId = game.challengerId === viewerId ? game.opponentId : game.challengerId
    return { ...game, myPick: myPick || null, opponentPicked: Boolean(game.picks?.[opponentId]) }
  }
  return game
}

function tttWinner(board) {
  for (const [a, b, c] of TTT_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]
  }
  return null
}

function rpsBeats(a, b) {
  return (a === 'rock' && b === 'scissors') || (a === 'paper' && b === 'rock') || (a === 'scissors' && b === 'paper')
}

function getGameForUser(user, id) {
  const game = db.games.find((g) => g.id === id)
  if (!game) throw new HttpError(404, 'Nie znaleziono gry.')
  if (game.challengerId !== user.id && game.opponentId !== user.id) {
    throw new HttpError(403, 'Nie bierzesz udziału w tej grze.')
  }
  return game
}

function notifyGame(userId, data) {
  const notif = {
    id: uid('n'),
    userId,
    type: 'game',
    title: data.title,
    body: data.body,
    conversationId: null,
    actorId: data.actorId || null,
    gameId: data.gameId || null,
    createdAt: Date.now(),
    read: false,
  }
  db.notifications.push(notif)
  sendEvent(userId, 'notification', notif)
  return notif
}

function finishGame(game) {
  game.status = 'finished'
  game.turnId = null
  game.updatedAt = Date.now()
  const label = GAME_TYPES[game.type]
  const [a, b] = [game.challengerId, game.opponentId]
  const names = new Map(
    [a, b].map((id) => {
      const u = db.users.find((x) => x.id === id)
      return [id, u?.name || 'Gracz']
    }),
  )
  if (game.winnerId) {
    const winnerId = game.winnerId
    const loserId = winnerId === a ? b : a
    game.result = `win:${winnerId}`
    notifyGame(winnerId, {
      title: 'Wygrana w grze!',
      body: `Pokonałeś(-aś) ${names.get(loserId)} w grze „${label}”.`,
      actorId: loserId,
      gameId: game.id,
    })
    notifyGame(loserId, {
      title: 'Koniec gry',
      body: `${names.get(winnerId)} wygrał(a) z Tobą w grze „${label}”. Zagraj rewanż!`,
      actorId: winnerId,
      gameId: game.id,
    })
  } else {
    game.result = 'draw'
    for (const id of [a, b]) {
      const other = id === a ? b : a
      notifyGame(id, {
        title: 'Remis w grze',
        body: `Gra „${label}” z ${names.get(other)} zakończyła się remisem.`,
        actorId: other,
        gameId: game.id,
      })
    }
  }
  broadcastState([a, b])
}

route('POST', '/api/games', async ({ req, res, body }) => {
  const user = requireUser(req)
  const type = ['rps', 'guess'].includes(body.type) ? body.type : 'tictactoe'
  const opponent = db.users.find((u) => u.id === String(body.opponentId || ''))
  if (!opponent || opponent.id === user.id) throw new HttpError(404, 'Nie znaleziono kontaktu do gry.')
  if (opponent.role === 'admin' && user.role !== 'admin') throw new HttpError(404, 'Nie znaleziono kontaktu do gry.')
  if (opponent.status !== 'active' || !opponent.verified) throw new HttpError(400, 'Ten kontakt nie może teraz zagrać.')
  const duplicate = db.games.find(
    (g) =>
      g.type === type &&
      ((g.challengerId === user.id && g.opponentId === opponent.id) ||
        (g.challengerId === opponent.id && g.opponentId === user.id)) &&
      (g.status === 'pending' || g.status === 'active'),
  )
  if (duplicate) {
    throw new HttpError(409, `Masz już trwającą grę „${GAME_TYPES[type]}” z ${opponent.name}. Dokończ ją przed rozpoczęciem nowej.`)
  }
  const game = newGameRecord(type, user.id, opponent.id)
  db.games.push(game)
  notifyGame(opponent.id, {
    title: 'Zaproszenie do gry',
    body: `${user.name} zaprasza Cię do gry „${GAME_TYPES[type]}”.`,
    actorId: user.id,
    gameId: game.id,
  })
  saveDb()
  broadcastState([user.id, opponent.id])
  sendJson(
    res,
    200,
    authPayload(user, {
      game: gameForViewer(game, user.id),
      message: `Zaproszenie do gry „${GAME_TYPES[type]}” wysłane do ${opponent.name}.`,
    }),
  )
})

route('POST', '/api/games/:id/accept', async ({ req, res, params }) => {
  const user = requireUser(req)
  const game = getGameForUser(user, params.id)
  if (game.opponentId !== user.id) throw new HttpError(403, 'Tylko zaproszony gracz może przyjąć zaproszenie.')
  if (game.status !== 'pending') throw new HttpError(400, 'To zaproszenie nie jest już aktywne.')
  game.status = 'active'
  game.turnId = game.type === 'tictactoe' || game.type === 'guess' ? game.challengerId : null
  game.updatedAt = Date.now()
  const challenger = db.users.find((u) => u.id === game.challengerId)
  notifyGame(game.challengerId, {
    title: 'Zaproszenie przyjęte',
    body: `${user.name} przyjął(-ęła) zaproszenie do gry „${GAME_TYPES[game.type]}”.${game.type === 'tictactoe' || game.type === 'guess' ? ' Twój ruch!' : ''}`,
    actorId: user.id,
    gameId: game.id,
  })
  saveDb()
  broadcastState([game.challengerId, game.opponentId])
  sendJson(res, 200, authPayload(user, { message: `Dołączyłeś(-aś) do gry „${GAME_TYPES[game.type]}”. Powodzenia!` }))
})

route('POST', '/api/games/:id/decline', async ({ req, res, params }) => {
  const user = requireUser(req)
  const game = getGameForUser(user, params.id)
  if (game.opponentId !== user.id) throw new HttpError(403, 'Tylko zaproszony gracz może odrzucić zaproszenie.')
  if (game.status !== 'pending') throw new HttpError(400, 'To zaproszenie nie jest już aktywne.')
  game.status = 'declined'
  game.updatedAt = Date.now()
  notifyGame(game.challengerId, {
    title: 'Zaproszenie odrzucone',
    body: `${user.name} odrzucił(-ęła) zaproszenie do gry „${GAME_TYPES[game.type]}”.`,
    actorId: user.id,
    gameId: game.id,
  })
  saveDb()
  broadcastState([game.challengerId, game.opponentId])
  sendJson(res, 200, authPayload(user, { message: 'Zaproszenie zostało odrzucone.' }))
})

route('POST', '/api/games/:id/cancel', async ({ req, res, params }) => {
  const user = requireUser(req)
  const game = getGameForUser(user, params.id)
  if (game.status !== 'pending' && game.status !== 'active') throw new HttpError(400, 'Ta gra już się zakończyła.')
  game.status = 'cancelled'
  game.updatedAt = Date.now()
  game.turnId = null
  const otherId = game.challengerId === user.id ? game.opponentId : game.challengerId
  notifyGame(otherId, {
    title: 'Gra anulowana',
    body: `${user.name} anulował(a) grę „${GAME_TYPES[game.type]}”.`,
    actorId: user.id,
    gameId: game.id,
  })
  saveDb()
  broadcastState([game.challengerId, game.opponentId])
  sendJson(res, 200, authPayload(user, { message: 'Gra została anulowana.' }))
})

route('POST', '/api/games/:id/move', async ({ req, res, params, body }) => {
  const user = requireUser(req)
  const game = getGameForUser(user, params.id)
  if (game.type !== 'tictactoe') throw new HttpError(400, 'Ta gra nie przyjmuje ruchów na planszy.')
  if (game.status !== 'active') throw new HttpError(400, 'Gra nie jest aktywna.')
  if (game.turnId !== user.id) throw new HttpError(409, 'To nie jest Twój ruch.')
  const index = Number(body.index)
  if (!Number.isInteger(index) || index < 0 || index > 8) throw new HttpError(400, 'Nieprawidłowe pole planszy.')
  if (game.board[index]) throw new HttpError(409, 'To pole jest już zajęte.')
  const mark = game.challengerId === user.id ? 'X' : 'O'
  game.board[index] = mark
  game.updatedAt = Date.now()
  const winnerMark = tttWinner(game.board)
  if (winnerMark) {
    game.winnerId = winnerMark === 'X' ? game.challengerId : game.opponentId
    finishGame(game)
  } else if (game.board.every(Boolean)) {
    game.winnerId = null
    finishGame(game)
  } else {
    game.turnId = game.challengerId === user.id ? game.opponentId : game.challengerId
    broadcastState([game.challengerId, game.opponentId])
  }
  saveDb()
  sendJson(res, 200, authPayload(user, { message: winnerMark || game.status === 'finished' ? 'Gra zakończona.' : 'Ruch zapisany.' }))
})

route('POST', '/api/games/:id/rps', async ({ req, res, params, body }) => {
  const user = requireUser(req)
  const game = getGameForUser(user, params.id)
  if (game.type !== 'rps') throw new HttpError(400, 'Ta gra nie przyjmuje wyborów kamień/papier/nożyce.')
  if (game.status !== 'active') throw new HttpError(400, 'Gra nie jest aktywna.')
  const pick = String(body.pick || '')
  if (!RPS_PICKS.includes(pick)) throw new HttpError(400, 'Wybierz kamień, papier lub nożyce.')
  if (game.picks[user.id]) throw new HttpError(409, 'Twój wybór został już zapisany w tej rundzie.')
  game.picks[user.id] = pick
  game.updatedAt = Date.now()
  const opponentId = game.challengerId === user.id ? game.opponentId : game.challengerId
  const opponentPick = game.picks[opponentId]
  if (opponentPick) {
    if (pick === opponentPick) {
      game.winnerId = null
    } else if (rpsBeats(pick, opponentPick)) {
      game.winnerId = user.id
    } else {
      game.winnerId = opponentId
    }
    finishGame(game)
  } else {
    notifyGame(opponentId, {
      title: 'Rywal czeka na Twój ruch',
      body: `${user.name} wybrał(a) już swoją figurę w grze „Kamień, papier, nożyce”.`,
      actorId: user.id,
      gameId: game.id,
    })
    broadcastState([game.challengerId, game.opponentId])
  }
  saveDb()
  sendJson(res, 200, authPayload(user, { message: opponentPick ? 'Runda rozstrzygnięta.' : 'Wybór zapisany. Czekamy na przeciwnika.' }))
})

route('POST', '/api/games/:id/guess', async ({ req, res, params, body }) => {
  const user = requireUser(req)
  const game = getGameForUser(user, params.id)
  if (game.type !== 'guess') throw new HttpError(400, 'Ta gra nie polega na zgadywaniu liczby.')
  if (game.status !== 'active') throw new HttpError(400, 'Gra nie jest aktywna.')
  if (game.turnId !== user.id) throw new HttpError(409, 'To nie jest Twój ruch.')
  const value = Number(body.number)
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    throw new HttpError(400, 'Podaj liczbę całkowitą od 1 do 100.')
  }
  if (game.guesses.some((g) => g.value === value)) {
    throw new HttpError(409, 'Ta liczba została już sprawdzona w tej grze.')
  }
  const opponentId = game.challengerId === user.id ? game.opponentId : game.challengerId
  let hint = 'correct'
  if (value < game.secret) {
    hint = 'higher'
    game.range.min = Math.max(game.range.min, value + 1)
  } else if (value > game.secret) {
    hint = 'lower'
    game.range.max = Math.min(game.range.max, value - 1)
  }
  game.guesses.push({ userId: user.id, value, hint, at: Date.now() })
  game.updatedAt = Date.now()

  if (hint === 'correct') {
    game.winnerId = user.id
    finishGame(game)
  } else if (game.guesses.length >= GUESS_MAX_ATTEMPTS) {
    game.winnerId = null
    finishGame(game)
  } else {
    game.turnId = opponentId
    const word = hint === 'higher' ? 'Za mało! Szukaj większej liczby.' : 'Za dużo! Szukaj mniejszej liczby.'
    notifyGame(opponentId, {
      title: 'Twój ruch w grze „Zgadnij liczbę”',
      body: `${user.name} sprawdził(a) liczbę ${value}. ${word} Zakres: ${game.range.min}–${game.range.max}.`,
      actorId: user.id,
      gameId: game.id,
    })
    broadcastState([game.challengerId, game.opponentId])
  }
  saveDb()
  const feedback =
    hint === 'correct'
      ? `Trafiłeś(-aś)! Liczba ${value} była poprawna.`
      : hint === 'higher'
        ? `${value} to za mało — szukaj większej liczby.`
        : `${value} to za dużo — szukaj mniejszej liczby.`
  sendJson(
    res,
    200,
    authPayload(user, {
      message: hint === 'correct' || game.status === 'finished' ? 'Gra zakończona.' : 'Ruch zapisany.',
      feedback,
    }),
  )
})

route('POST', '/api/games/:id/rematch', async ({ req, res, params }) => {
  const user = requireUser(req)
  const previous = getGameForUser(user, params.id)
  if (previous.status === 'pending' || previous.status === 'active') {
    throw new HttpError(400, 'Rewanż można rozpocząć po zakończeniu poprzedniej gry.')
  }
  const opponentId = previous.challengerId === user.id ? previous.opponentId : previous.challengerId
  const type = previous.type
  const existing = db.games.find(
    (g) =>
      g.type === type &&
      ((g.challengerId === user.id && g.opponentId === opponentId) ||
        (g.challengerId === opponentId && g.opponentId === user.id)) &&
      (g.status === 'pending' || g.status === 'active'),
  )
  if (existing) {
    throw new HttpError(409, `Macie już trwającą grę „${GAME_TYPES[type]}”. Dokończcie ją przed rozpoczęciem rewanżu.`)
  }
  const game = newGameRecord(type, opponentId, user.id, {
    active: true,
    turnId: type === 'tictactoe' || type === 'guess' ? opponentId : null,
  })
  db.games.push(game)
  notifyGame(opponentId, {
    title: 'Rewanż w grze',
    body: `${user.name} rozpoczyna rewanż w grze „${GAME_TYPES[type]}”.`,
    actorId: user.id,
    gameId: game.id,
  })
  saveDb()
  broadcastState([game.challengerId, game.opponentId])
  sendJson(
    res,
    200,
    authPayload(user, {
      game: gameForViewer(game, user.id),
      message: `Rozpoczęto rewanż w grze „${GAME_TYPES[type]}”.`,
    }),
  )
})

route('DELETE', '/api/games/:id', async ({ req, res, params }) => {
  const user = requireUser(req)
  const game = getGameForUser(user, params.id)
  if (game.status === 'pending' || game.status === 'active') {
    throw new HttpError(400, 'Anuluj grę przed usunięciem jej z historii.')
  }
  db.games = db.games.filter((g) => g.id !== game.id)
  saveDb()
  broadcastState([game.challengerId, game.opponentId])
  sendJson(res, 200, authPayload(user, { message: 'Gra została usunięta z historii.' }))
})

// Połączenia
route('POST', '/api/calls/start', async ({ req, res, body }) => {
  const user = requireUser(req)
  const conv = getConversationForUser(user, String(body.conversationId || ''))
  if (conv.type === 'saved') throw new HttpError(400, 'Nie można dzwonić do zapisanych wiadomości.')
  const type = body.type === 'video' ? 'video' : 'voice'
  for (const active of activeCalls.values()) {
    if (active.conversationId === conv.id && callParticipants(active).includes(user.id)) {
      throw new HttpError(409, 'W tej rozmowie trwa już połączenie.')
    }
  }
  const calleeIds = conv.participantIds.filter((id) => id !== user.id)
  if (!calleeIds.length) throw new HttpError(400, 'Brak uczestników do połączenia.')
  if (conv.type === 'dm') {
    const other = db.users.find((u) => u.id === calleeIds[0])
    if (!other || other.status !== 'active' || other.id === user.id) throw new HttpError(403, 'Nie można zadzwonić do tego użytkownika.')
  }
  const call = {
    id: uid('call'),
    conversationId: conv.id,
    callerId: user.id,
    calleeIds,
    type,
    startedAt: Date.now(),
    answeredAt: null,
    timer: null,
  }
  call.timer = setTimeout(() => {
    const existing = activeCalls.get(call.id)
    if (existing && !existing.answeredAt) finalizeCall(existing, 'missed')
  }, 45000)
  call.timer.unref?.()
  activeCalls.set(call.id, call)
  const payload = { call: publicCall(call), conversation: conv, caller: publicUser(user, false) }
  for (const calleeId of calleeIds) sendEvent(calleeId, 'call:incoming', payload)
  sendJson(res, 200, { ok: true, call: publicCall(call), conversation: conv })
})

route('POST', '/api/calls/:id/accept', async ({ req, res, params }) => {
  const user = requireUser(req)
  const call = activeCalls.get(params.id)
  if (!call) throw new HttpError(404, 'Połączenie nie jest już dostępne.')
  if (!call.calleeIds.includes(user.id) || call.callerId === user.id) throw new HttpError(403, 'Nie możesz odebrać tego połączenia.')
  if (!call.answeredAt) {
    call.answeredAt = Date.now()
    if (call.timer) clearTimeout(call.timer)
  }
  const all = callParticipants(call)
  for (const id of all) sendEvent(id, 'call:accepted', { call: publicCall(call), byUserId: user.id })
  sendJson(res, 200, { ok: true, call: publicCall(call) })
})

route('POST', '/api/calls/:id/decline', async ({ req, res, params }) => {
  const user = requireUser(req)
  const call = activeCalls.get(params.id)
  if (!call) return sendJson(res, 200, { ok: true })
  if (!call.calleeIds.includes(user.id)) throw new HttpError(403, 'Nie możesz odrzucić tego połączenia.')
  finalizeCall(call, call.answeredAt ? 'answered' : 'declined')
  sendJson(res, 200, { ok: true })
})

route('POST', '/api/calls/:id/cancel', async ({ req, res, params }) => {
  const user = requireUser(req)
  const call = activeCalls.get(params.id)
  if (!call) return sendJson(res, 200, { ok: true })
  if (call.callerId !== user.id) throw new HttpError(403, 'Nie możesz anulować tego połączenia.')
  finalizeCall(call, call.answeredAt ? 'answered' : 'cancelled')
  sendJson(res, 200, { ok: true })
})

route('POST', '/api/calls/:id/end', async ({ req, res, params }) => {
  const user = requireUser(req)
  const call = activeCalls.get(params.id)
  if (!call) return sendJson(res, 200, { ok: true })
  if (!callParticipants(call).includes(user.id)) throw new HttpError(403, 'Nie należysz do tego połączenia.')
  const outcome = call.answeredAt ? 'answered' : user.id === call.callerId ? 'cancelled' : 'declined'
  finalizeCall(call, outcome)
  sendJson(res, 200, { ok: true })
})

route('POST', '/api/calls/:id/signal', async ({ req, res, params, body }) => {
  const user = requireUser(req)
  const call = activeCalls.get(params.id)
  if (!call) return sendJson(res, 200, { ok: true, ignored: true })
  if (!callParticipants(call).includes(user.id)) throw new HttpError(403, 'Nie należysz do tego połączenia.')
  const targets = body.targetUserId
    ? [String(body.targetUserId)].filter((id) => callParticipants(call).includes(id) && id !== user.id)
    : callParticipants(call).filter((id) => id !== user.id)
  for (const target of targets) {
    sendEvent(target, 'call:signal', { callId: call.id, fromUserId: user.id, signal: body.signal })
  }
  sendJson(res, 200, { ok: true })
})

// ── Serwer HTTP ─────────────────────────────────────────────────────────────
async function handleApi(req, res, url) {
  const method = req.method || 'GET'
  for (const r of routes) {
    if (r.method !== method) continue
    const match = url.pathname.match(r.regex)
    if (!match) continue
    const params = {}
    r.keys.forEach((key, i) => {
      params[key] = decodeURIComponent(match[i + 1])
    })
    let body = {}
    if (method !== 'GET' && method !== 'HEAD') body = await readJson(req)
    await r.handler({ req, res, params, body, url })
    return true
  }
  return false
}

function serveStatic(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405)
    res.end('Method not allowed')
    return
  }
  let pathname
  try {
    pathname = decodeURIComponent(url.pathname)
  } catch {
    res.writeHead(400)
    res.end('Bad request')
    return
  }
  let file = resolve(DIST, '.' + normalize(pathname))
  if (file !== DIST && !file.startsWith(DIST + '/')) {
    res.writeHead(403)
    res.end('Forbidden')
    return
  }
  try {
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
    if (!existsSync(file)) {
      // SPA fallback dla ścieżek bez rozszerzenia
      if (!extname(pathname)) file = join(DIST, 'index.html')
      else {
        res.writeHead(404)
        res.end('Not found')
        return
      }
    }
    const content = readFileSync(file)
    res.writeHead(200, {
      'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': extname(file) === '.html' ? 'no-cache' : 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    })
    res.end(req.method === 'HEAD' ? undefined : content)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  try {
    if (url.pathname === '/api/events') {
      const user = authenticate(req)
      if (!user) {
        sendJson(res, 401, { ok: false, error: 'Brak sesji.' })
        return
      }
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      })
      res.write(': connected\n\n')
      res.write(`event: ready\ndata: ${JSON.stringify({ userId: user.id })}\n\n`)
      addSseClient(user, res)
      const heartbeat = setInterval(() => {
        try { res.write(': keepalive\n\n') } catch { /* ignore */ }
      }, 20000)
      req.on('close', () => {
        clearInterval(heartbeat)
        removeSseClient(user.id, res)
      })
      return
    }
    if (url.pathname.startsWith('/api/')) {
      const handled = await handleApi(req, res, url)
      if (!handled) sendJson(res, 404, { ok: false, error: 'Nie znaleziono endpointu.' })
      return
    }
    serveStatic(req, res, url)
  } catch (error) {
    if (res.headersSent) {
      try { res.end() } catch { /* ignore */ }
      return
    }
    if (error instanceof HttpError) {
      sendJson(res, error.status, { ok: false, error: error.message })
    } else {
      console.error('Błąd serwera:', error)
      sendJson(res, 500, { ok: false, error: 'Wystąpił błąd serwera. Spróbuj ponownie.' })
    }
  }
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Orbit server listening on http://0.0.0.0:${PORT}`)
})

function shutdown() {
  for (const set of sseClients.values()) {
    for (const res of set) {
      try { res.end() } catch { /* ignore */ }
    }
  }
  server.close(() => process.exit(0))
  setTimeout(() => process.exit(0), 1500).unref()
}
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
