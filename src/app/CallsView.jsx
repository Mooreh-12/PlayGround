import { useMemo, useState } from 'react'
import {
  CalendarDays,
  Clock3,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Plus,
  Search,
  Video,
} from 'lucide-react'
import { Avatar, EmptyState, Modal } from '../components/ui'
import { cx, formatChatTime, formatDateLabel, formatDuration, formatTime, isSameDay, truncate } from '../lib/utils'

const FILTERS = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'missed', label: 'Nieodebrane' },
  { id: 'video', label: 'Wideo' },
  { id: 'voice', label: 'Głosowe' },
]

function displayUser(user) {
  if (!user) return { name: 'Nieznany', avatarTheme: 'linear-gradient(135deg,#7c8cff,#a05cff)' }
  return user
}

function callDirection(call, userId) {
  if (call.status === 'missed') return call.callerId === userId ? 'outgoing' : 'missed'
  if (call.callerId === userId) return 'outgoing'
  return 'incoming'
}

function CallRow({ call, currentUser, users, conversation, onStartCall, onOpenChat }) {
  const direction = callDirection(call, currentUser.id)
  const caller = users.find((u) => u.id === call.callerId)
  const isGroup = conversation?.type === 'group'
  const otherId = call.calleeIds?.find((id) => id !== currentUser.id) || call.callerId
  const other = users.find((u) => u.id === (call.callerId === currentUser.id ? otherId : call.callerId))
  const peer = isGroup
    ? { name: conversation.name, avatarTheme: conversation.avatarTheme }
    : displayUser(other)
  const who = isGroup ? `${caller?.name || 'Uczestnik'} • ${conversation.name}` : peer.name
  const statusLabel =
    call.status === 'answered'
      ? formatDuration(call.duration)
      : call.status === 'missed'
        ? 'Nieodebrane'
        : call.status === 'declined'
          ? 'Odrzucone'
          : call.status === 'cancelled'
            ? 'Anulowane'
            : 'Nieodebrane'
  const DirIcon = direction === 'missed' ? PhoneMissed : direction === 'outgoing' ? PhoneOutgoing : PhoneIncoming
  const TypeIcon = call.type === 'video' ? Video : Phone

  return (
    <div className={cx('call-row', call.status === 'missed' && call.callerId !== currentUser.id && 'is-missed')}>
      <div className="call-avatar-wrap">
        <Avatar user={peer} size={48} />
        <span className={cx('call-dir-badge', direction)}>
          <DirIcon size={13} />
        </span>
      </div>
      <button type="button" className="call-main" onClick={() => onOpenChat?.(call.conversationId)}>
        <strong>{who}</strong>
        <span className="call-sub">
          <TypeIcon size={14} />
          {call.type === 'video' ? 'Rozmowa wideo' : 'Połączenie głosowe'}
          <i>·</i>
          <span className={cx('call-status-text', call.status === 'missed' && 'missed')}>{statusLabel}</span>
        </span>
      </button>
      <div className="call-when">
        <strong>{formatChatTime(call.startedAt)}, {formatTime(call.startedAt)}</strong>
        <span>czat: {truncate(conversation?.name || peer.name, 22)}</span>
      </div>
      <div className="call-actions">
        <button type="button" className="icon-btn soft" title="Zadzwoń ponownie" aria-label={`Zadzwoń do ${who}`} onClick={() => onStartCall(call.conversationId, 'voice')}>
          <Phone size={17} />
        </button>
        <button type="button" className="icon-btn soft" title="Rozmowa wideo" aria-label={`Rozmowa wideo z ${who}`} onClick={() => onStartCall(call.conversationId, 'video')}>
          <Video size={18} />
        </button>
      </div>
    </div>
  )
}

export default function CallsView({
  currentUser,
  users,
  conversations,
  calls,
  onStartCall,
  onStartCallWithUser,
  onOpenConversation,
}) {
  const [filter, setFilter] = useState('all')
  const [newCallOpen, setNewCallOpen] = useState(false)
  const [peopleQuery, setPeopleQuery] = useState('')

  const myCalls = useMemo(() => {
    const myConvIds = new Set(conversations.filter((c) => c.participantIds.includes(currentUser.id)).map((c) => c.id))
    return calls
      .filter((c) => myConvIds.has(c.conversationId) || c.calleeIds?.includes(currentUser.id) || c.callerId === currentUser.id)
      .sort((a, b) => b.startedAt - a.startedAt)
  }, [calls, conversations, currentUser.id])

  const filtered = useMemo(() => {
    return myCalls.filter((c) => {
      if (filter === 'missed') {
        const dir = callDirection(c, currentUser.id)
        return c.status === 'missed' || c.status === 'declined' || dir === 'missed'
      }
      if (filter === 'video' || filter === 'voice') return c.type === filter
      return true
    })
  }, [myCalls, filter, currentUser.id])

  const grouped = useMemo(() => {
    const groups = []
    for (const call of filtered) {
      const last = groups[groups.length - 1]
      if (last && isSameDay(last.calls[0].startedAt, call.startedAt)) last.calls.push(call)
      else groups.push({ date: call.startedAt, calls: [call] })
    }
    return groups
  }, [filtered])

  const stats = useMemo(() => {
    const answered = myCalls.filter((c) => c.status === 'answered')
    const minutes = Math.round(answered.reduce((sum, c) => sum + (c.duration || 0), 0) / 60)
    const missed = myCalls.filter((c) => c.status === 'missed' && c.callerId !== currentUser.id).length
    const video = myCalls.filter((c) => c.type === 'video').length
    return { total: myCalls.length, minutes, missed, video, answered: answered.length }
  }, [myCalls, currentUser.id])

  const recentContact = useMemo(() => {
    const myConvs = conversations
      .filter((c) => c.participantIds.includes(currentUser.id) && c.type === 'dm')
      .sort((a, b) => b.updatedAt - a.updatedAt)
    for (const conv of myConvs) {
      const other = users.find((u) => u.id !== currentUser.id && conv.participantIds.includes(u.id))
      if (other && other.status === 'active') return other
    }
    return users.find((u) => u.id !== currentUser.id && u.status === 'active') || null
  }, [conversations, users, currentUser.id])

  const people = useMemo(() => {
    const q = peopleQuery.trim().toLowerCase()
    return users
      .filter((u) => u.id !== currentUser.id && u.status === 'active')
      .filter((u) => !q || u.name.toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q) || (u.phone || '').includes(q))
  }, [users, currentUser.id, peopleQuery])

  return (
    <div className="view-scroll calls-view">
      <header className="page-head">
        <div>
          <span className="side-kicker">Połączenia</span>
          <h1>Rozmawiajcie <em>twarzymi</em></h1>
          <p>Historia połączeń głosowych i wideo. Zadzwoń jednym kliknięciem do kontaktu lub całej grupy.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => { setNewCallOpen(true); setPeopleQuery('') }}>
          <Plus size={18} /> Nowe połączenie
        </button>
      </header>

      <section className="calls-top-grid">
        <div className="calls-stats-card">
          <div className="stat-tile"><span className="stat-ic blue"><PhoneCall size={19} /></span><div><strong>{stats.total}</strong><small>Wszystkich połączeń</small></div></div>
          <div className="stat-tile"><span className="stat-ic lime"><Clock3 size={19} /></span><div><strong>{stats.minutes} min</strong><small>Łączny czas rozmów</small></div></div>
          <div className="stat-tile"><span className="stat-ic coral"><PhoneMissed size={19} /></span><div><strong>{stats.missed}</strong><small>Nieodebranych</small></div></div>
          <div className="stat-tile"><span className="stat-ic violet"><Video size={19} /></span><div><strong>{stats.video}</strong><small>Rozmów wideo</small></div></div>
        </div>

        <div className="incoming-demo-card">
          <div className="incoming-demo-glow" />
          <span className="demo-pill"><PhoneCall size={13} /> Szybkie połączenie</span>
          <div className="incoming-demo-body">
            <div className="incoming-demo-copy">
              <h3>{recentContact ? `Zadzwoń do ${recentContact.name}` : 'Rozpocznij rozmowę'}</h3>
              <p>
                {recentContact
                  ? 'Wybierz połączenie głosowe lub wideo. Rozmówca odbierze połączenie w swoim Orbit.'
                  : 'Gdy w Orbit pojawi się kolejna osoba, będziesz mógł zadzwonić do niej jednym kliknięciem.'}
              </p>
            </div>
            {recentContact && (
              <div className="incoming-demo-avatar">
                <span className="ring-pulse p1" /><span className="ring-pulse p2" />
                <Avatar user={displayUser(recentContact)} size={64} />
              </div>
            )}
          </div>
          <div className="incoming-demo-actions">
            <button type="button" className="btn btn-dark" disabled={!recentContact} onClick={() => recentContact && onStartCallWithUser(recentContact.id, 'voice')}>
              <Phone size={16} /> Połączenie głosowe
            </button>
            <button type="button" className="btn btn-lime" disabled={!recentContact} onClick={() => recentContact && onStartCallWithUser(recentContact.id, 'video')}>
              <Video size={17} /> Rozmowa wideo
            </button>
          </div>
        </div>
      </section>

      <section className="calls-history-card">
        <div className="calls-history-head">
          <div>
            <h2>Historia połączeń</h2>
            <p>{filtered.length} {filtered.length === 1 ? 'połączenie' : 'połączeń'} w wybranym widoku</p>
          </div>
          <div className="filter-tabs inline" role="tablist">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} className={cx('filter-tab', filter === f.id && 'is-active')} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {grouped.length === 0 ? (
          <EmptyState icon={PhoneCall} title="Brak połączeń w tym widoku" text="Zmień filtr lub zadzwoń do kogoś z listy kontaktów." action={<button type="button" className="btn btn-primary btn-sm" onClick={() => setNewCallOpen(true)}><Plus size={15} /> Nowe połączenie</button>} />
        ) : (
          grouped.map((group) => (
            <div key={group.date} className="call-group">
              <div className="call-date"><CalendarDays size={14} /> {formatDateLabel(group.date)}</div>
              {group.calls.map((call) => (
                <CallRow
                  key={call.id}
                  call={call}
                  currentUser={currentUser}
                  users={users}
                  conversation={conversations.find((c) => c.id === call.conversationId)}
                  onStartCall={onStartCall}
                  onOpenChat={onOpenConversation}
                />
              ))}
            </div>
          ))
        )}
      </section>

      <Modal open={newCallOpen} onClose={() => setNewCallOpen(false)} title="Nowe połączenie" subtitle="Wybierz osobę i sposób rozmowy." size="md">
        <div className="modal-search">
          <Search size={17} />
          <input type="text" placeholder="Szukaj osoby…" value={peopleQuery} onChange={(e) => setPeopleQuery(e.target.value)} autoFocus />
        </div>
        <div className="people-list">
          {people.length === 0 && <p className="muted-center">Brak dostępnych osób.</p>}
          {people.map((u) => (
            <div key={u.id} className="person-row static">
              <Avatar user={displayUser(u)} size={44} />
              <span className="person-copy">
                <strong>{u.name}</strong>
                <small>{u.about || u.email || u.phone}</small>
              </span>
              <span className="person-row-actions">
                <button type="button" className="icon-btn soft" title="Połączenie głosowe" aria-label={`Zadzwoń do ${u.name}`} onClick={() => { setNewCallOpen(false); onStartCallWithUser(u.id, 'voice') }}><Phone size={17} /></button>
                <button type="button" className="icon-btn soft accent" title="Rozmowa wideo" aria-label={`Rozmowa wideo z ${u.name}`} onClick={() => { setNewCallOpen(false); onStartCallWithUser(u.id, 'video') }}><Video size={18} /></button>
              </span>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  )
}
