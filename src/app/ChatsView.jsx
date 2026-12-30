import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Archive,
  ArchiveRestore,
  ArrowLeft,
  Bell,
  BellOff,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  Copy,
  CornerUpLeft,
  Download,
  Edit3,
  FileText,
  Flag,
  Image as ImageIcon,
  Info,
  Mic,
  MoreHorizontal,
  Paperclip,
  PencilLine,
  Phone,
  Pin,
  PinOff,
  Play,
  Plus,
  Search,
  Send,
  Smile,
  SquarePen,
  Trash2,
  Users,
  Video,
  X,
} from 'lucide-react'
import { Avatar, EmptyState, Modal } from '../components/ui'
import {
  cx,
  formatBytes,
  formatChatTime,
  formatDateLabel,
  formatDuration,
  formatLastSeen,
  formatTime,
  matchesMessage,
  messagePreview,
  readFileAsDataUrl,
  truncate,
  uid,
} from '../lib/utils'

const EMOJI_GROUPS = [
  { label: 'Emocje', emojis: ['😀', '😄', '😁', '😂', '🤣', '😊', '😍', '🥰', '😘', '😎', '🤩', '🥳', '😇', '🙂', '😉', '😌', '😔', '😢', '😭', '😤', '😱', '🤔', '🤗', '🤭'] },
  { label: 'Gesty', emojis: ['👍', '👎', '👌', '🙌', '👏', '🤝', '🙏', '💪', '✌️', '🤞', '👋', '💛', '💚', '💙', '💜', '🧡', '❤️', '🔥', '✨', '🎉', '💯', '⭐', '💡', '✅'] },
  { label: 'Codziennie', emojis: ['☕', '🍕', '🍰', '🥐', '🍎', '🌮', '🍿', '🍫', '🚀', '🎯', '📌', '📎', '💻', '📱', '🎧', '📷', '🎬', '🏆', '🌈', '🌸', '🌙', '☀️', '⚡', '🎁'] },
]

const FILTERS = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'unread', label: 'Nieprzeczytane' },
  { id: 'groups', label: 'Grupy' },
  { id: 'archived', label: 'Archiwum' },
]

function conversationAvatar(conv, users, currentUser) {
  if (conv.type === 'saved') {
    return { name: 'Wiadomości zapisane', kind: 'saved', avatarTheme: 'linear-gradient(135deg,#a6e85c,#27b36a)' }
  }
  if (conv.type === 'group') {
    return { name: conv.name, avatarTheme: conv.avatarTheme || 'linear-gradient(135deg,#7c8cff,#a05cff)' }
  }
  const otherId = conv.participantIds.find((id) => id !== currentUser.id)
  const other = users.find((u) => u.id === otherId)
  return other || { name: 'Rozmowa', avatarTheme: 'linear-gradient(135deg,#7c8cff,#a05cff)' }
}

function conversationTitle(conv, users, currentUser) {
  if (conv.type === 'saved') return 'Wiadomości zapisane'
  if (conv.type === 'group') return conv.name
  const otherId = conv.participantIds.find((id) => id !== currentUser.id)
  return users.find((u) => u.id === otherId)?.name || 'Rozmowa'
}

function otherParticipant(conv, users, currentUser) {
  if (!conv || conv.type !== 'dm') return null
  const otherId = conv.participantIds.find((id) => id !== currentUser.id)
  return users.find((u) => u.id === otherId) || null
}

function renderLinkedText(text) {
  const parts = String(text || '').split(/(https?:\/\/[^\s]+|www\.[^\s]+)/g)
  return parts.map((part, i) => {
    if (/^(https?:\/\/|www\.)/.test(part)) {
      const href = part.startsWith('http') ? part : `https://${part}`
      return (
        <a key={i} href={href} target="_blank" rel="noreferrer noopener" onClick={(e) => e.stopPropagation()}>
          {part}
        </a>
      )
    }
    return <span key={i}>{part}</span>
  })
}

function VoiceBubble({ message, isOwn }) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef(null)
  const timerRef = useRef(null)
  const duration = Math.max(1, message.attachment?.duration || Math.round((message.attachment?.size || 40000) / 6000) || 8)
  const bars = useMemo(() => {
    const seed = String(message.id).split('').reduce((a, c) => a + c.charCodeAt(0), 0)
    return Array.from({ length: 28 }, (_, i) => 26 + ((seed * (i + 7) * 13) % 68))
  }, [message.id])

  const stop = useCallback(() => {
    setPlaying(false)
    setProgress(0)
    if (timerRef.current) clearInterval(timerRef.current)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
  }, [])

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (audioRef.current) audioRef.current.pause()
  }, [])

  const toggle = () => {
    if (playing) {
      stop()
      return
    }
    setPlaying(true)
    setProgress(0)
    const started = Date.now()
    if (message.attachment?.dataUrl) {
      try {
        const audio = new Audio(message.attachment.dataUrl)
        audioRef.current = audio
        audio.play().catch(() => {})
        audio.onended = stop
      } catch {
        /* odtwarzanie awaryjne poniżej */
      }
    }
    timerRef.current = setInterval(() => {
      const p = Math.min(1, (Date.now() - started) / (duration * 1000))
      setProgress(p)
      if (p >= 1) stop()
    }, 100)
  }

  return (
    <div className={cx('voice-bubble', isOwn && 'own')}>
      <button type="button" className="voice-play" onClick={toggle} aria-label={playing ? 'Zatrzymaj wiadomość głosową' : 'Odtwórz wiadomość głosową'}>
        {playing ? <span className="pause-icon"><i /><i /></span> : <Play size={16} fill="currentColor" />}
      </button>
      <div className="voice-body">
        <div className="voice-bars" aria-hidden="true">
          {bars.map((h, i) => (
            <i key={i} style={{ height: `${h}%`, opacity: i / bars.length <= progress ? 1 : 0.32 }} />
          ))}
        </div>
        <div className="voice-meta">
          <span>{formatDuration(playing ? progress * duration : duration)}</span>
          <span className="voice-label">Wiadomość głosowa</span>
        </div>
      </div>
    </div>
  )
}

function MessageBubble({
  message,
  isOwn,
  isGroup,
  currentUser,
  sender,
  users,
  activeConversation,
  menuOpen,
  onToggleMenu,
  onReply,
  onEdit,
  onDelete,
  onToggleReaction,
  onOpenImage,
  onReport,
  onCopy,
  highlighted,
}) {
  const quickReactions = ['❤️', '😂', '👍']
  const time = formatTime(message.createdAt)

  if (message.type === 'call') {
    const info = message.call || {}
    const Icon = info.type === 'video' ? Video : Phone
    return (
      <div className="system-row" data-msg-id={message.id}>
        <span className={cx('system-pill', info.status === 'missed' && 'missed')}>
          <Icon size={14} />
          <span>{message.text}</span>
          <em>{time}</em>
        </span>
      </div>
    )
  }

  return (
    <div
      className={cx('msg-row', isOwn ? 'own' : 'in', message.deleted && 'deleted', highlighted && 'search-hit')}
      data-msg-id={message.id}
    >
      {!isOwn && isGroup && (
        <Avatar user={sender || { name: '?' }} size={28} className="msg-avatar" />
      )}
      <div className="msg-stack">
        {!isOwn && isGroup && <span className="msg-sender">{sender?.name || 'Użytkownik'}</span>}
        <div className={cx('bubble', message.type === 'image' && 'bubble-image', message.type === 'file' && 'bubble-file')}>
          {message.replyTo && (
            <div className="reply-quote">
              <strong><CornerUpLeft size={12} /> {message.replyTo.senderName}</strong>
              <span>{truncate(message.replyTo.text, 110)}</span>
            </div>
          )}

          {message.deleted ? (
            <span className="deleted-text"><Trash2 size={14} /> Wiadomość została usunięta</span>
          ) : (
            <>
              {message.type === 'image' && message.attachment?.dataUrl && (
                <button type="button" className="msg-image-btn" onClick={() => onOpenImage(message.attachment)}>
                  <img src={message.attachment.dataUrl} alt={message.attachment.name || 'Zdjęcie'} loading="lazy" />
                </button>
              )}
              {message.type === 'file' && message.attachment && (
                <div className="file-card">
                  <span className="file-icon"><FileText size={20} /></span>
                  <span className="file-copy">
                    <strong>{message.attachment.name}</strong>
                    <small>{formatBytes(message.attachment.size)} · {message.attachment.mime?.includes('pdf') ? 'PDF' : 'Plik'}</small>
                  </span>
                  {message.attachment.dataUrl && (
                    <a className="file-dl" href={message.attachment.dataUrl} download={message.attachment.name} aria-label="Pobierz plik">
                      <Download size={16} />
                    </a>
                  )}
                </div>
              )}
              {message.type === 'voice' && <VoiceBubble message={message} isOwn={isOwn} />}
              {message.text && (
                <p className="bubble-text">{renderLinkedText(message.text)}</p>
              )}
              {!message.text && message.type === 'image' && message.attachment?.name && (
                <p className="bubble-caption">{message.attachment.name}</p>
              )}
            </>
          )}

          <div className="bubble-meta">
            {message.editedAt && !message.deleted && <span className="edited-label">edytowano</span>}
            <span>{time}</span>
            {isOwn && activeConversation.type !== 'saved' && (
              <span className={cx('msg-status', message.status === 'read' && 'is-read')} aria-label={message.status === 'read' ? 'Odczytano' : message.status === 'delivered' ? 'Dostarczono' : 'Wysłano'}>
                {message.status === 'sent' ? <Check size={14} /> : <CheckCheck size={14} />}
              </span>
            )}
          </div>
        </div>

        {!message.deleted && !!message.reactions?.length && (
          <div className={cx('reaction-row', isOwn && 'own')}>
            {message.reactions.map((r) => (
              <button
                key={r.emoji}
                type="button"
                className={cx('reaction-pill', r.users.includes(currentUser.id) && 'mine')}
                onClick={() => onToggleReaction(message.id, r.emoji)}
                title={r.users.map((id) => users.find((u) => u.id === id)?.name || 'Użytkownik').join(', ')}
              >
                <span>{r.emoji}</span>
                {r.users.length > 1 && <small>{r.users.length}</small>}
              </button>
            ))}
          </div>
        )}

        {!message.deleted && (
          <div className={cx('msg-actions', isOwn && 'own')}>
            {quickReactions.map((emoji) => (
              <button key={emoji} type="button" onClick={() => onToggleReaction(message.id, emoji)} title={`Zareaguj ${emoji}`}>
                {emoji}
              </button>
            ))}
            <button type="button" className="msg-more-btn" onClick={(e) => { e.stopPropagation(); onToggleMenu(message.id) }} title="Więcej" aria-label="Więcej opcji wiadomości">
              <MoreHorizontal size={15} />
            </button>
          </div>
        )}

        {menuOpen && !message.deleted && (
          <div className={cx('msg-menu', isOwn && 'own')} onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => onReply(message)}><CornerUpLeft size={15} /> Odpowiedz</button>
            <button type="button" onClick={() => onCopy(message)}><Copy size={15} /> Kopiuj tekst</button>
            {isOwn && message.type === 'text' && (
              <button type="button" onClick={() => onEdit(message)}><PencilLine size={15} /> Edytuj</button>
            )}
            {!isOwn && (
              <button type="button" onClick={() => onReport(message)}><Flag size={15} /> Zgłoś wiadomość</button>
            )}
            {isOwn && (
              <button type="button" className="danger" onClick={() => onDelete(message.id)}><Trash2 size={15} /> Usuń wiadomość</button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ChatInfoPanel({
  conversation,
  currentUser,
  users,
  messages,
  convState,
  onClose,
  onToggleFlag,
  onStartCall,
  onOpenImage,
  onReport,
  onSearchInChat,
}) {
  const avatar = conversationAvatar(conversation, users, currentUser)
  const title = conversationTitle(conversation, users, currentUser)
  const other = otherParticipant(conversation, users, currentUser)
  const participants = conversation.participantIds.map((id) => users.find((u) => u.id === id)).filter(Boolean)
  const media = messages.filter((m) => m.type === 'image' && m.attachment?.dataUrl && !m.deleted).reverse()
  const files = messages.filter((m) => m.type === 'file' && m.attachment && !m.deleted).reverse()
  const isSaved = conversation.type === 'saved'

  return (
    <aside className="chat-info">
      <div className="chat-info-head">
        <h2>Informacje</h2>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Zamknij informacje"><X size={19} /></button>
      </div>
      <div className="chat-info-scroll">
        <div className="info-profile">
          <Avatar user={avatar} size={84} showStatus={conversation.type === 'dm'} presence={formatLastSeen(other) === 'online' ? 'online' : 'offline'} ring />
          <h3>{title}</h3>
          <p>{conversation.type === 'group' ? `${participants.length} uczestników` : isSaved ? 'Twoja prywatna przestrzeń' : other ? formatLastSeen(other) : ''}</p>
        </div>

        {!isSaved && (
          <div className="info-quick">
            <button type="button" onClick={() => onStartCall(conversation.id, 'voice')}><span><Phone size={17} /></span>Zadzwoń</button>
            <button type="button" onClick={() => onStartCall(conversation.id, 'video')}><span><Video size={17} /></span>Wideo</button>
            <button type="button" onClick={() => onToggleFlag('muted')}><span>{convState.muted ? <Bell size={17} /> : <BellOff size={17} />}</span>{convState.muted ? 'Włącz' : 'Wycisz'}</button>
            <button type="button" onClick={onSearchInChat}><span><Search size={17} /></span>Szukaj</button>
          </div>
        )}

        <section className="info-section">
          <h4>{conversation.type === 'group' ? 'O tej grupie' : isSaved ? 'Notatnik' : 'Kontakt'}</h4>
          {conversation.type === 'group' && (
            <p className="info-about">{conversation.about || 'Brak opisu grupy.'}</p>
          )}
          {isSaved && (
            <p className="info-about">Wiadomości zapisane widzisz tylko Ty. To wygodne miejsce na notatki, linki i przypomnienia.</p>
          )}
          {other && (
            <div className="info-rows">
              <div><span>O sobie</span><strong>{other.about || '—'}</strong></div>
              {other.phone && <div><span>Telefon</span><strong>{other.phone}</strong></div>}
              {other.email && <div><span>E-mail</span><strong>{other.email}</strong></div>}
            </div>
          )}
        </section>

        {media.length > 0 && (
          <section className="info-section">
            <h4>Multimedia <span>{media.length}</span></h4>
            <div className="media-grid">
              {media.slice(0, 6).map((m) => (
                <button key={m.id} type="button" onClick={() => onOpenImage(m.attachment)}>
                  <img src={m.attachment.dataUrl} alt={m.attachment.name || 'Multimedia'} />
                </button>
              ))}
            </div>
          </section>
        )}

        {files.length > 0 && (
          <section className="info-section">
            <h4>Pliki <span>{files.length}</span></h4>
            <div className="info-files">
              {files.slice(0, 4).map((m) => (
                <div key={m.id} className="info-file">
                  <span className="file-icon small"><FileText size={16} /></span>
                  <span>
                    <strong>{m.attachment.name}</strong>
                    <small>{formatBytes(m.attachment.size)}</small>
                  </span>
                  {m.attachment.dataUrl && (
                    <a href={m.attachment.dataUrl} download={m.attachment.name} className="file-dl"><Download size={15} /></a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {conversation.type === 'group' && (
          <section className="info-section">
            <h4>Uczestnicy <span>{participants.length}</span></h4>
            <div className="member-list">
              {participants.map((p) => (
                <div key={p.id} className="member-row">
                  <Avatar user={p} size={36} />
                  <span>
                    <strong>{p.name} {p.id === currentUser.id && <em>Ty</em>}</strong>
                    <small>{p.role === 'admin' ? 'Administrator' : p.about || 'Członek grupy'}</small>
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="info-section">
          <h4>Ustawienia rozmowy</h4>
          <div className="info-toggles">
            <button type="button" className="info-toggle" onClick={() => onToggleFlag('muted')}>
              <span>{convState.muted ? <BellOff size={17} /> : <Bell size={17} />}</span>
              <div><strong>Wycisz powiadomienia</strong><small>{convState.muted ? 'Powiadomienia są wyłączone' : 'Otrzymuj powiadomienia o nowych wiadomościach'}</small></div>
              <i className={cx('mini-switch', convState.muted && 'on')} />
            </button>
            <button type="button" className="info-toggle" onClick={() => onToggleFlag('pinned')}>
              <span>{convState.pinned ? <Pin size={17} /> : <PinOff size={17} />}</span>
              <div><strong>Przypnij rozmowę</strong><small>{convState.pinned ? 'Rozmowa jest na górze listy' : 'Trzymaj rozmowę zawsze pod ręką'}</small></div>
              <i className={cx('mini-switch', convState.pinned && 'on')} />
            </button>
            <button type="button" className="info-toggle" onClick={() => onToggleFlag('archived')}>
              <span>{convState.archived ? <ArchiveRestore size={17} /> : <Archive size={17} />}</span>
              <div><strong>{convState.archived ? 'Przywróć z archiwum' : 'Archiwizuj rozmowę'}</strong><small>{convState.archived ? 'Wróć do głównej listy czatów' : 'Ukryj rozmowę bez jej usuwania'}</small></div>
              <i className={cx('mini-switch', convState.archived && 'on')} />
            </button>
          </div>
        </section>

        {other && (
          <section className="info-section">
            <button type="button" className="report-link" onClick={() => onReport(null)}>
              <Flag size={16} /> Zgłoś użytkownika
            </button>
          </section>
        )}
      </div>
    </aside>
  )
}

export default function ChatsView({
  currentUser,
  users,
  conversations,
  messages,
  conversationStates,
  typing,
  activeConversationId,
  onSelectConversation,
  infoOpen,
  onToggleInfo,
  onSendMessage,
  onEditMessage,
  onDeleteMessage,
  onToggleReaction,
  onToggleFlag,
  onCreateConversation,
  onStartCall,
  onReportUser,
  onTyping,
  onToast,
  soundEnabled,
}) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [chatSearchOpen, setChatSearchOpen] = useState(false)
  const [chatSearch, setChatSearch] = useState('')
  const [searchIndex, setSearchIndex] = useState(0)
  const [drafts, setDrafts] = useState({})
  const [replyTo, setReplyTo] = useState(null)
  const [editing, setEditing] = useState(null)
  const [emojiOpen, setEmojiOpen] = useState(false)
  const [attachOpen, setAttachOpen] = useState(false)
  const [messageMenuId, setMessageMenuId] = useState(null)
  const [previewImage, setPreviewImage] = useState(null)
  const [newChatOpen, setNewChatOpen] = useState(false)
  const [newChatMode, setNewChatMode] = useState('dm')
  const [newChatQuery, setNewChatQuery] = useState('')
  const [groupName, setGroupName] = useState('')
  const [groupMembers, setGroupMembers] = useState([])
  const [reportTarget, setReportTarget] = useState(null)
  const [reportReason, setReportReason] = useState('Spam')
  const [reportDetails, setReportDetails] = useState('')
  const [recording, setRecording] = useState(null)
  const [mobileList, setMobileList] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 900)

  const scrollRef = useRef(null)
  const textareaRef = useRef(null)
  const emojiRef = useRef(null)
  const attachRef = useRef(null)
  const imageInputRef = useRef(null)
  const fileInputRef = useRef(null)
  const recorderRef = useRef(null)
  const recordTimerRef = useRef(null)
  const recordCancelRef = useRef(false)
  const prevConvRef = useRef(activeConversationId)
  const prevActiveIdRef = useRef(activeConversationId)
  const prevMessageCountRef = useRef(0)
  const searchInputRef = useRef(null)

  const msgByConv = useMemo(() => {
    const map = new Map()
    for (const m of messages) {
      if (!map.has(m.conversationId)) map.set(m.conversationId, [])
      map.get(m.conversationId).push(m)
    }
    for (const list of map.values()) list.sort((a, b) => a.createdAt - b.createdAt)
    return map
  }, [messages])

  const stateByConv = useMemo(() => {
    const map = new Map()
    for (const s of conversationStates) {
      if (s.userId === currentUser.id) map.set(s.conversationId, s)
    }
    return map
  }, [conversationStates, currentUser.id])

  const myConversations = useMemo(
    () => conversations.filter((c) => c.participantIds.includes(currentUser.id)),
    [conversations, currentUser.id],
  )

  const decorated = useMemo(() => {
    return myConversations
      .map((conv) => {
        const state = stateByConv.get(conv.id) || { pinned: false, muted: false, archived: false, lastReadAt: 0 }
        const list = msgByConv.get(conv.id) || []
        const last = list[list.length - 1] || null
        const unread = list.filter((m) => m.senderId !== currentUser.id && m.createdAt > (state.lastReadAt || 0) && !m.deleted).length
        return { conv, state, last, unread, messages: list }
      })
      .sort((a, b) => {
        if (a.state.pinned !== b.state.pinned) return a.state.pinned ? -1 : 1
        return (b.last?.createdAt || b.conv.updatedAt) - (a.last?.createdAt || a.conv.updatedAt)
      })
  }, [myConversations, stateByConv, msgByConv, currentUser.id])

  const activeItem = decorated.find((d) => d.conv.id === activeConversationId) || null
  const activeConversation = activeItem?.conv || null
  const activeState = activeItem?.state || { pinned: false, muted: false, archived: false, lastReadAt: 0 }
  const activeMessages = activeItem?.messages || []
  const activeOther = otherParticipant(activeConversation, users, currentUser)
  const activeTypingUser = activeConversation ? users.find((u) => u.id === typing?.[activeConversation.id]) : null

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const onChange = (event) => { if (!event.matches) setMobileList(false) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Powrót do listy po zewnętrznym otwarciu rozmowy (np. z powiadomienia)
  useEffect(() => {
    if (prevActiveIdRef.current === activeConversationId) return
    prevActiveIdRef.current = activeConversationId
    if (activeConversationId) setMobileList(false)
  }, [activeConversationId])

  // Wybór pierwszej rozmowy, jeśli nic nie jest otwarte (tylko desktop)
  useEffect(() => {
    if (activeConversation || mobileList) return
    const first = decorated.find((d) => !d.state.archived) || decorated[0]
    if (first) onSelectConversation(first.conv.id)
  }, [activeConversation, decorated, onSelectConversation, mobileList])

  // Sortowanie wg filtru
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return decorated.filter((d) => {
      if (filter === 'archived') {
        if (!d.state.archived) return false
      } else {
        if (d.state.archived) return false
        if (filter === 'unread' && d.unread === 0) return false
        if (filter === 'groups' && d.conv.type !== 'group') return false
      }
      if (!q) return true
      const title = conversationTitle(d.conv, users, currentUser).toLowerCase()
      const other = otherParticipant(d.conv, users, currentUser)
      return (
        title.includes(q) ||
        (other?.about || '').toLowerCase().includes(q) ||
        (other?.email || '').toLowerCase().includes(q) ||
        (d.last?.text || '').toLowerCase().includes(q)
      )
    })
  }, [decorated, filter, query, users, currentUser])

  const counts = useMemo(() => ({
    all: decorated.filter((d) => !d.state.archived).length,
    unread: decorated.filter((d) => !d.state.archived && d.unread > 0).length,
    groups: decorated.filter((d) => !d.state.archived && d.conv.type === 'group').length,
    archived: decorated.filter((d) => d.state.archived).length,
  }), [decorated])

  const chatMatches = useMemo(() => {
    if (!chatSearch.trim()) return []
    return activeMessages.filter((m) => !m.deleted && matchesMessage(m, chatSearch)).map((m) => m.id)
  }, [activeMessages, chatSearch])

  // Zmiana aktywnej rozmowy: czyścimy stany tymczasowe
  useEffect(() => {
    setReplyTo(null)
    setEditing(null)
    setEmojiOpen(false)
    setAttachOpen(false)
    setMessageMenuId(null)
    setChatSearch('')
    setChatSearchOpen(false)
    setSearchIndex(0)
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }, [activeConversationId])

  // Przewijanie na dół przy nowych wiadomościach
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const convChanged = prevConvRef.current !== activeConversationId
    const countChanged = prevMessageCountRef.current !== activeMessages.length
    prevConvRef.current = activeConversationId
    prevMessageCountRef.current = activeMessages.length
    if (convChanged) {
      el.scrollTop = el.scrollHeight
    } else if (countChanged) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    }
  }, [activeConversationId, activeMessages.length])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [activeTypingUser?.id])

  // Zamykanie popoverów po kliknięciu poza nimi
  useEffect(() => {
    const onDown = (e) => {
      if (emojiOpen && emojiRef.current && !emojiRef.current.contains(e.target) && !e.target.closest('.emoji-trigger')) setEmojiOpen(false)
      if (attachOpen && attachRef.current && !attachRef.current.contains(e.target) && !e.target.closest('.attach-trigger')) setAttachOpen(false)
      if (messageMenuId && !e.target.closest('.msg-menu') && !e.target.closest('.msg-more-btn')) setMessageMenuId(null)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [emojiOpen, attachOpen, messageMenuId])

  // Sprzątanie nagrywania przy zmianie rozmowy / odmontowaniu
  useEffect(() => {
    return () => {
      if (typingIdleRef.current) clearTimeout(typingIdleRef.current)
      if (recordTimerRef.current) clearInterval(recordTimerRef.current)
      if (recorderRef.current?.state === 'recording') {
        recordCancelRef.current = true
        try { recorderRef.current.stop() } catch { /* ignore */ }
      }
    }
  }, [])

  // Wyszukiwanie w czacie – przewijanie do trafienia
  useEffect(() => {
    if (!chatSearch.trim() || !chatMatches.length) return
    const id = chatMatches[Math.min(searchIndex, chatMatches.length - 1)]
    const el = scrollRef.current?.querySelector(`[data-msg-id="${id}"]`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [chatSearch, searchIndex, chatMatches])

  useEffect(() => {
    if (chatSearchOpen) setTimeout(() => searchInputRef.current?.focus(), 40)
  }, [chatSearchOpen])

  const draft = activeConversationId ? drafts[activeConversationId] || '' : ''
  const setDraft = (value) => setDrafts((prev) => ({ ...prev, [activeConversationId]: value }))

  const resizeTextarea = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`
  }

  const selectConversation = (id) => {
    setMobileList(false)
    onSelectConversation(id)
  }

  const handleSend = async () => {
    if (!activeConversation) return
    const text = draft.trim()
    if (!text) return
    if (editing) {
      const ok = await onEditMessage(editing.id, text)
      if (ok === false) return
      setEditing(null)
      setDraft('')
      if (textareaRef.current) textareaRef.current.style.height = 'auto'
      return
    }
    if (typingIdleRef.current) clearTimeout(typingIdleRef.current)
    onTyping?.(activeConversation.id, false)
    const sent = await onSendMessage(activeConversation.id, {
      type: 'text',
      text,
      replyTo: replyTo ? { id: replyTo.id, senderName: replyTo.senderId === currentUser.id ? 'Ty' : users.find((u) => u.id === replyTo.senderId)?.name || 'Użytkownik', text: replyTo.deleted ? 'Wiadomość usunięta' : messagePreview(replyTo, users), } : null,
    })
    if (!sent) return
    setDraft('')
    setReplyTo(null)
    setEmojiOpen(false)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.focus()
    }
  }

  const typingIdleRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
    if (e.key === 'Escape') {
      setReplyTo(null)
      setEditing(null)
      setEmojiOpen(false)
      setAttachOpen(false)
    }
  }

  const handleDraftChange = (e) => {
    setDraft(e.target.value)
    resizeTextarea()
    if (onTyping && activeConversationId) {
      onTyping(activeConversationId, Boolean(e.target.value.trim()))
      if (typingIdleRef.current) clearTimeout(typingIdleRef.current)
      typingIdleRef.current = setTimeout(() => onTyping(activeConversationId, false), 2200)
    }
  }

  const handlePickEmoji = (emoji) => {
    setDraft(`${draft}${emoji}`)
    setTimeout(() => {
      resizeTextarea()
      textareaRef.current?.focus()
    }, 0)
  }

  const handleFile = async (file, kind) => {
    if (!file || !activeConversation) return
    const limit = kind === 'image' ? 1.5 * 1024 * 1024 : 1.2 * 1024 * 1024
    if (file.size > limit) {
      onToast({ type: 'error', title: 'Plik jest za duży', body: `Maksymalny rozmiar załącznika to ${kind === 'image' ? '1,5 MB' : '1,2 MB'}.` })
      return
    }
    try {
      const dataUrl = await readFileAsDataUrl(file)
      const caption = draft.trim()
      onSendMessage(activeConversation.id, {
        type: kind === 'image' ? 'image' : 'file',
        text: caption,
        attachment: { name: file.name, size: file.size, mime: file.type || 'application/octet-stream', dataUrl },
        replyTo: replyTo ? { id: replyTo.id, senderName: replyTo.senderId === currentUser.id ? 'Ty' : users.find((u) => u.id === replyTo.senderId)?.name || 'Użytkownik', text: replyTo.deleted ? 'Wiadomość usunięta' : messagePreview(replyTo, users) } : null,
      })
      setDraft('')
      setReplyTo(null)
      setAttachOpen(false)
      if (textareaRef.current) textareaRef.current.style.height = 'auto'
    } catch {
      onToast({ type: 'error', title: 'Nie udało się wysłać pliku', body: 'Spróbuj ponownie z innym plikiem.' })
    }
  }

  const startRecording = async () => {
    if (!activeConversation || recording) return
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      onToast({ type: 'error', title: 'Nagrywanie niedostępne', body: 'Twoja przeglądarka nie udostępnia mikrofonu do nagrywania.' })
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      const chunks = []
      recordCancelRef.current = false
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data) }
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop())
        if (recordTimerRef.current) clearInterval(recordTimerRef.current)
        const startedAt = recordingStartRef.current
        const seconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000))
        setRecording(null)
        recorderRef.current = null
        if (recordCancelRef.current) return
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })
        if (blob.size > 1.2 * 1024 * 1024) {
          onToast({ type: 'error', title: 'Nagranie jest za długie', body: 'Maksymalny rozmiar wiadomości głosowej to około 1 MB.' })
          return
        }
        const dataUrl = await readFileAsDataUrl(blob)
        onSendMessage(activeConversation.id, {
          type: 'voice',
          text: '',
          attachment: { name: `wiadomosc-glosowa-${seconds}s.webm`, size: blob.size, mime: blob.type || 'audio/webm', duration: seconds, dataUrl },
        })
      }
      recordingStartRef.current = Date.now()
      recorderRef.current = recorder
      recorder.start()
      setRecording({ seconds: 0 })
      recordTimerRef.current = setInterval(() => {
        const s = Math.floor((Date.now() - recordingStartRef.current) / 1000)
        setRecording({ seconds: s })
        if (s >= 90) {
          try { recorder.stop() } catch { /* ignore */ }
        }
      }, 250)
    } catch {
      onToast({ type: 'error', title: 'Brak dostępu do mikrofonu', body: 'Zezwól na dostęp do mikrofonu, aby nagrać wiadomość głosową.' })
    }
  }
  const recordingStartRef = useRef(0)

  const stopRecording = (cancel = false) => {
    recordCancelRef.current = cancel
    if (recorderRef.current?.state === 'recording') {
      try { recorderRef.current.stop() } catch { /* ignore */ }
    }
  }

  const openReport = (message) => {
    const targetUser = message ? users.find((u) => u.id === message.senderId) : activeOther
    setReportTarget({ message, user: targetUser })
    setReportReason('Spam')
    setReportDetails('')
    setMessageMenuId(null)
  }

  const submitReport = () => {
    if (!reportTarget) return
    onReportUser({
      targetUserId: reportTarget.user?.id || reportTarget.message?.senderId || null,
      conversationId: activeConversation?.id || null,
      messageId: reportTarget.message?.id || null,
      reason: reportReason,
      details: reportDetails.trim(),
    })
    setReportTarget(null)
  }

  const handleToggleFlag = (flag) => {
    if (!activeConversation) return
    const willArchive = flag === 'archived' && !activeState.archived
    onToggleFlag(activeConversation.id, flag)
    if (willArchive) {
      if (window.innerWidth <= 900) {
        setMobileList(true)
        onSelectConversation(null)
        return
      }
      const next = decorated.find((d) => d.conv.id !== activeConversation.id && !d.state.archived)
      onSelectConversation(next ? next.conv.id : null)
    }
  }

  const closeChatOnMobile = () => {
    setMobileList(true)
    onSelectConversation(null)
  }

  const openNewChat = (mode = 'dm') => {
    setNewChatMode(mode)
    setNewChatQuery('')
    setGroupName('')
    setGroupMembers([])
    setNewChatOpen(true)
  }

  const dmCandidates = useMemo(() => {
    const q = newChatQuery.trim().toLowerCase()
    return users
      .filter((u) => u.id !== currentUser.id && u.status === 'active')
      .filter((u) => !q || u.name.toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q) || (u.phone || '').includes(q))
  }, [users, currentUser.id, newChatQuery])

  const findExistingDm = (userId) =>
    conversations.find(
      (c) => c.type === 'dm' && c.participantIds.length === 2 && c.participantIds.includes(currentUser.id) && c.participantIds.includes(userId),
    )

  const startDm = async (userId) => {
    const existing = findExistingDm(userId)
    setNewChatOpen(false)
    if (existing) {
      onSelectConversation(existing.id)
      return
    }
    const id = await onCreateConversation('dm', { participantIds: [userId] })
    if (id) onSelectConversation(id)
  }

  const createGroup = async () => {
    if (groupName.trim().length < 3) {
      onToast({ type: 'error', title: 'Podaj nazwę grupy', body: 'Nazwa grupy musi mieć co najmniej 3 znaki.' })
      return
    }
    if (!groupMembers.length) {
      onToast({ type: 'error', title: 'Dodaj uczestników', body: 'Wybierz co najmniej jedną osobę do nowej grupy.' })
      return
    }
    setNewChatOpen(false)
    const id = await onCreateConversation('group', { participantIds: groupMembers, name: groupName.trim() })
    if (id) {
      setGroupName('')
      setGroupMembers([])
      onSelectConversation(id)
    }
  }

  const toggleGroupMember = (id) => {
    setGroupMembers((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const activeAvatar = activeConversation ? conversationAvatar(activeConversation, users, currentUser) : null
  const activeTitle = activeConversation ? conversationTitle(activeConversation, users, currentUser) : ''
  const firstMatchId = chatMatches[0]

  return (
    <div className={cx('chats-layout', activeConversation && !mobileList && 'has-active')}>
      <section className="chat-list-pane">
        <header className="list-head">
          <div>
            <span className="side-kicker">Twoja skrzynka</span>
            <h1>Czaty <span className="head-count">{counts.all}</span></h1>
          </div>
          <button type="button" className="btn btn-primary btn-sm new-chat-btn" onClick={() => openNewChat('dm')}>
            <SquarePen size={16} /> <span>Nowy czat</span>
          </button>
        </header>

        <div className="list-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Szukaj osób, rozmów, wiadomości…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Szukaj rozmów"
          />
          {query && <button type="button" className="clear-btn" onClick={() => setQuery('')} aria-label="Wyczyść"><X size={15} /></button>}
        </div>

        <div className="filter-tabs" role="tablist">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={cx('filter-tab', filter === f.id && 'is-active')}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              {f.id === 'unread' && counts.unread > 0 && <span className="filter-count accent">{counts.unread}</span>}
              {f.id === 'archived' && counts.archived > 0 && <span className="filter-count">{counts.archived}</span>}
            </button>
          ))}
        </div>

        <div className="conv-list" role="list">
          {filtered.length === 0 ? (
            <EmptyState
              icon={filter === 'archived' ? Archive : filter === 'unread' ? CheckCheck : Search}
              title={query ? 'Brak wyników' : filter === 'archived' ? 'Archiwum jest puste' : filter === 'unread' ? 'Wszystko przeczytane' : 'Brak rozmów'}
              text={query ? 'Spróbuj wpisać inną frazę.' : filter === 'archived' ? 'Zarchiwizowane czaty pojawią się tutaj.' : filter === 'unread' ? 'Nie masz teraz żadnych nieprzeczytanych wiadomości.' : 'Rozpocznij nową rozmowę z osobą z Orbit.'}
              action={!query && filter === 'all' && (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => openNewChat('dm')}><Plus size={15} /> Nowy czat</button>
              )}
            />
          ) : (
            filtered.map(({ conv, state, last, unread }) => {
              const avatar = conversationAvatar(conv, users, currentUser)
              const title = conversationTitle(conv, users, currentUser)
              const other = otherParticipant(conv, users, currentUser)
              const isTyping = Boolean(typing?.[conv.id])
              const sender = last ? users.find((u) => u.id === last.senderId) : null
              let preview = ''
              if (isTyping) preview = 'pisze…'
              else if (!last) preview = 'Brak wiadomości — napisz pierwszy!'
              else {
                const raw = messagePreview(last, users, currentUser.id)
                preview = conv.type === 'group' && last.senderId !== currentUser.id && !last.deleted ? `${sender?.name?.split(' ')[0] || 'Użytkownik'}: ${messagePreview(last, users)}` : raw
              }
              return (
                <button
                  key={conv.id}
                  type="button"
                  role="listitem"
                  className={cx('conv-item', conv.id === activeConversationId && 'is-active', unread > 0 && 'has-unread')}
                  onClick={() => selectConversation(conv.id)}
                >
                  <Avatar
                    user={avatar}
                    size={52}
                    showStatus={conv.type === 'dm' && Boolean(other)}
                    presence={other && formatLastSeen(other) === 'online' ? 'online' : 'offline'}
                  />
                  <span className="conv-main">
                    <span className="conv-top">
                      <strong className="conv-name">{title}</strong>
                      <span className="conv-time">{last ? formatChatTime(last.createdAt) : ''}</span>
                    </span>
                    <span className="conv-bottom">
                      <span className={cx('conv-preview', isTyping && 'is-typing', unread > 0 && 'is-unread')}>
                        {last?.type === 'call' && <Phone size={12} />}
                        {last?.type === 'image' && <ImageIcon size={12} />}
                        {last?.type === 'file' && <FileText size={12} />}
                        {last?.type === 'voice' && <Mic size={12} />}
                        <span className="conv-preview-text">{preview}</span>
                      </span>
                      <span className="conv-meta">
                        {state.pinned && <Pin size={13} aria-label="Przypięty" />}
                        {state.muted && <BellOff size={13} aria-label="Wyciszony" />}
                        {unread > 0 && <b className="unread-badge">{unread > 99 ? '99+' : unread}</b>}
                      </span>
                    </span>
                  </span>
                </button>
              )
            })
          )}
        </div>

        <footer className="list-foot">
          <span><span className="live-dot" /> Połączono bezpiecznie</span>
          <span>{counts.unread} nieprzeczytanych</span>
        </footer>
      </section>

      <section className={cx('chat-pane', !activeConversation && 'is-empty')}>
        {!activeConversation ? (
          <div className="chat-empty">
            <div className="chat-empty-art">
              <span className="empty-orbit o1" /><span className="empty-orbit o2" />
              <span className="empty-logo"><Send size={34} /></span>
            </div>
            <h2>Wybierz rozmowę</h2>
            <p>Otwórz czat z listy po lewej lub zacznij nową rozmowę. Twoje wiadomości, połączenia i pliki są zawsze pod ręką.</p>
            <button type="button" className="btn btn-primary" onClick={() => openNewChat('dm')}><Plus size={17} /> Rozpocznij nową rozmowę</button>
          </div>
        ) : (
          <>
            <div className="chat-main">
              <header className="chat-head">
                <button type="button" className="icon-btn mobile-back" onClick={closeChatOnMobile} aria-label="Wróć do listy czatów"><ArrowLeft size={20} /></button>
                <button type="button" className="chat-peer" onClick={onToggleInfo}>
                  <Avatar
                    user={activeAvatar}
                    size={44}
                    showStatus={activeConversation.type === 'dm' && Boolean(activeOther)}
                    presence={activeOther && formatLastSeen(activeOther) === 'online' ? 'online' : 'offline'}
                  />
                  <span className="chat-peer-copy">
                    <strong>{activeTitle}</strong>
                    <small className={cx(activeTypingUser && 'typing-text', activeOther?.status === 'blocked' && 'blocked-text')}>
                      {activeTypingUser
                        ? `${activeConversation.type === 'group' ? `${activeTypingUser.name.split(' ')[0]} pisze…` : 'pisze…'}`
                        : activeOther?.status === 'blocked'
                          ? 'Konto zablokowane'
                          : activeConversation.type === 'group'
                            ? `${activeConversation.participantIds.length} uczestników • ${activeConversation.about || 'Czat grupowy'}`
                            : activeConversation.type === 'saved'
                              ? 'Twoja prywatna notatka'
                              : formatLastSeen(activeOther)}
                    </small>
                  </span>
                </button>
                <div className="chat-head-actions">
                  {activeConversation.type !== 'saved' && (
                    <>
                      <button type="button" className="icon-btn soft" onClick={() => onStartCall(activeConversation.id, 'voice')} title="Połączenie głosowe" aria-label="Połączenie głosowe"><Phone size={18} /></button>
                      <button type="button" className="icon-btn soft" onClick={() => onStartCall(activeConversation.id, 'video')} title="Rozmowa wideo" aria-label="Rozmowa wideo"><Video size={19} /></button>
                    </>
                  )}
                  <button type="button" className={cx('icon-btn soft', chatSearchOpen && 'is-active')} onClick={() => setChatSearchOpen((v) => !v)} title="Szukaj w rozmowie" aria-label="Szukaj w rozmowie"><Search size={18} /></button>
                  <button type="button" className={cx('icon-btn soft', infoOpen && 'is-active')} onClick={onToggleInfo} title="Informacje o rozmowie" aria-label="Informacje o rozmowie"><Info size={19} /></button>
                </div>
              </header>

              {chatSearchOpen && (
                <div className="chat-searchbar">
                  <Search size={16} />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Szukaj w tej rozmowie…"
                    value={chatSearch}
                    onChange={(e) => { setChatSearch(e.target.value); setSearchIndex(0) }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && chatMatches.length) {
                        e.preventDefault()
                        setSearchIndex((i) => (i + (e.shiftKey ? -1 : 1) + chatMatches.length) % chatMatches.length)
                      }
                    }}
                  />
                  {chatSearch && (
                    <span className="search-count">{chatMatches.length ? `${Math.min(searchIndex + 1, chatMatches.length)} z ${chatMatches.length}` : '0 wyników'}</span>
                  )}
                  <button type="button" className="icon-btn tiny" disabled={!chatMatches.length} onClick={() => setSearchIndex((i) => (i - 1 + chatMatches.length) % chatMatches.length)} aria-label="Poprzednie trafienie"><ChevronUp size={17} /></button>
                  <button type="button" className="icon-btn tiny" disabled={!chatMatches.length} onClick={() => setSearchIndex((i) => (i + 1) % chatMatches.length)} aria-label="Następne trafienie"><ChevronDown size={17} /></button>
                  <button type="button" className="icon-btn tiny" onClick={() => { setChatSearchOpen(false); setChatSearch('') }} aria-label="Zamknij wyszukiwanie"><X size={16} /></button>
                </div>
              )}

              <div className="messages-scroll" ref={scrollRef}>
                {activeMessages.length === 0 ? (
                  <div className="chat-start">
                    <Avatar user={activeAvatar} size={68} ring />
                    <h3>{activeTitle}</h3>
                    <p>{activeConversation.type === 'group' ? 'To początek tej grupowej rozmowy. Napisz pierwszą wiadomość i zaproś uczestników do dyskusji.' : activeConversation.type === 'saved' ? 'Zapisuj tutaj notatki, linki i rzeczy, do których chcesz wrócić.' : `To początek Waszej rozmowy z ${activeTitle}. Napisz „cześć” i rozpocznij czat.`}</p>
                    <span className="chat-start-badge"><Bell size={13} /> Wiadomości są dostarczane natychmiast</span>
                  </div>
                ) : (
                  activeMessages.map((m, idx) => {
                    const prev = activeMessages[idx - 1]
                    const showDate = !prev || !sameDay(prev.createdAt, m.createdAt)
                    const sender = users.find((u) => u.id === m.senderId)
                    const isOwn = m.senderId === currentUser.id
                    const highlighted = Boolean(chatSearch.trim()) && chatMatches.includes(m.id)
                    return (
                      <div key={m.id}>
                        {showDate && <div className="date-sep"><span>{formatDateLabel(m.createdAt)}</span></div>}
                        <MessageBubble
                          message={m}
                          isOwn={isOwn}
                          isGroup={activeConversation.type === 'group'}
                          currentUser={currentUser}
                          sender={sender}
                          users={users}
                          activeConversation={activeConversation}
                          menuOpen={messageMenuId === m.id}
                          onToggleMenu={(id) => setMessageMenuId((cur) => (cur === id ? null : id))}
                          onReply={(msg) => {
                            setReplyTo(msg)
                            setEditing(null)
                            setMessageMenuId(null)
                            textareaRef.current?.focus()
                          }}
                          onEdit={(msg) => {
                            setEditing(msg)
                            setReplyTo(null)
                            setDraft(msg.text)
                            setMessageMenuId(null)
                            setTimeout(() => { resizeTextarea(); textareaRef.current?.focus() }, 0)
                          }}
                          onDelete={(id) => { onDeleteMessage(id); setMessageMenuId(null) }}
                          onToggleReaction={(id, emoji) => onToggleReaction(id, emoji)}
                          onOpenImage={setPreviewImage}
                          onReport={openReport}
                          onCopy={async (msg) => {
                            try { await navigator.clipboard.writeText(msg.text || msg.attachment?.name || '') } catch { /* ignore */ }
                            onToast({ type: 'success', title: 'Skopiowano do schowka', body: truncate(msg.text || msg.attachment?.name || '', 60) })
                            setMessageMenuId(null)
                          }}
                          highlighted={highlighted && firstMatchId && chatMatches[Math.min(searchIndex, chatMatches.length - 1)] === m.id}
                        />
                      </div>
                    )
                  })
                )}
                {activeTypingUser && (
                  <div className="msg-row in typing-row">
                    {activeConversation.type === 'group' && <Avatar user={activeTypingUser} size={28} className="msg-avatar" />}
                    <div className="typing-bubble" aria-label={`${activeTypingUser.name} pisze`}>
                      <span /><span /><span />
                    </div>
                  </div>
                )}
              </div>

              <footer className="composer-wrap">
                {replyTo && (
                  <div className="composer-context reply">
                    <span className="ctx-icon"><CornerUpLeft size={16} /></span>
                    <div>
                      <strong>Odpowiadasz {replyTo.senderId === currentUser.id ? 'sobie' : (users.find((u) => u.id === replyTo.senderId)?.name || 'użytkownikowi')}</strong>
                      <small>{truncate(replyTo.deleted ? 'Wiadomość usunięta' : messagePreview(replyTo, users), 90)}</small>
                    </div>
                    <button type="button" className="icon-btn tiny" onClick={() => setReplyTo(null)} aria-label="Anuluj odpowiedź"><X size={16} /></button>
                  </div>
                )}
                {editing && (
                  <div className="composer-context edit">
                    <span className="ctx-icon"><PencilLine size={16} /></span>
                    <div>
                      <strong>Edytujesz wiadomość</strong>
                      <small>{truncate(editing.text, 90)}</small>
                    </div>
                    <button type="button" className="icon-btn tiny" onClick={() => { setEditing(null); setDraft(''); if (textareaRef.current) textareaRef.current.style.height = 'auto' }} aria-label="Anuluj edycję"><X size={16} /></button>
                  </div>
                )}

                {recording ? (
                  <div className="recording-bar">
                    <button type="button" className="icon-btn" onClick={() => stopRecording(true)} aria-label="Anuluj nagrywanie"><Trash2 size={18} /></button>
                    <span className="rec-dot" />
                    <strong>Nagrywanie… {formatDuration(recording.seconds)}</strong>
                    <div className="rec-wave" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.06}s` }} />)}</div>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => stopRecording(false)}><Send size={15} /> Wyślij</button>
                  </div>
                ) : (
                  <div className="composer">
                    <div className="composer-pop-anchor">
                      <button type="button" className={cx('icon-btn composer-icon attach-trigger', attachOpen && 'is-active')} onClick={() => { setAttachOpen((v) => !v); setEmojiOpen(false) }} aria-label="Dodaj załącznik" title="Załącz plik lub zdjęcie">
                        <Paperclip size={19} />
                      </button>
                      {attachOpen && (
                        <div className="popover attach-menu" ref={attachRef}>
                          <button type="button" onClick={() => { setAttachOpen(false); imageInputRef.current?.click() }}>
                            <span className="attach-ic photo"><ImageIcon size={18} /></span>
                            <span><strong>Zdjęcie</strong><small>JPG, PNG, GIF, SVG · do 1,5 MB</small></span>
                          </button>
                          <button type="button" onClick={() => { setAttachOpen(false); fileInputRef.current?.click() }}>
                            <span className="attach-ic doc"><FileText size={18} /></span>
                            <span><strong>Dokument</strong><small>PDF, DOC, ZIP i inne · do 1,2 MB</small></span>
                          </button>
                        </div>
                      )}
                    </div>

                    <button type="button" className={cx('icon-btn composer-icon emoji-trigger', emojiOpen && 'is-active')} onClick={() => { setEmojiOpen((v) => !v); setAttachOpen(false) }} aria-label="Wybierz emoji" title="Emoji">
                      <Smile size={19} />
                    </button>

                    <textarea
                      ref={textareaRef}
                      className="composer-input"
                      rows={1}
                      placeholder={activeConversation.type === 'saved' ? 'Zapisz notatkę…' : `Napisz wiadomość do ${activeConversation.type === 'group' ? 'grupy' : activeTitle.split(' ')[0]}…`}
                      value={draft}
                      onChange={handleDraftChange}
                      onKeyDown={handleKeyDown}
                      aria-label="Treść wiadomości"
                    />

                    {draft.trim() ? (
                      <button type="button" className="send-btn" onClick={handleSend} aria-label={editing ? 'Zapisz zmiany' : 'Wyślij wiadomość'} title={editing ? 'Zapisz zmiany' : 'Wyślij'}>
                        {editing ? <Check size={19} /> : <Send size={18} />}
                      </button>
                    ) : (
                      <button type="button" className="icon-btn composer-icon mic-trigger" onClick={startRecording} aria-label="Nagraj wiadomość głosową" title="Wiadomość głosowa">
                        <Mic size={19} />
                      </button>
                    )}

                    {emojiOpen && (
                      <div className="popover emoji-panel" ref={emojiRef}>
                        <div className="emoji-head"><strong>Emoji</strong><span>Wybierz i dodaj do wiadomości</span></div>
                        <div className="emoji-scroll">
                          {EMOJI_GROUPS.map((group) => (
                            <div key={group.label} className="emoji-group">
                              <span className="emoji-label">{group.label}</span>
                              <div className="emoji-grid">
                                {group.emojis.map((emoji) => (
                                  <button key={emoji} type="button" onClick={() => handlePickEmoji(emoji)}>{emoji}</button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="composer-foot">
                  <span><kbd>Enter</kbd> wyślij · <kbd>Shift</kbd> + <kbd>Enter</kbd> nowa linia</span>
                  <span className="encrypted-note"><span className="lock-dot" /> {soundEnabled ? 'Szyfrowane w Orbit' : 'Szyfrowane w Orbit'}</span>
                </div>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => { const f = e.target.files?.[0]; handleFile(f, 'image'); e.target.value = '' }}
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  hidden
                  onChange={(e) => { const f = e.target.files?.[0]; handleFile(f, 'file'); e.target.value = '' }}
                />
              </footer>
            </div>

            {infoOpen && (
              <ChatInfoPanel
                conversation={activeConversation}
                currentUser={currentUser}
                users={users}
                messages={activeMessages}
                convState={activeState}
                onClose={onToggleInfo}
                onToggleFlag={handleToggleFlag}
                onStartCall={onStartCall}
                onOpenImage={setPreviewImage}
                onReport={openReport}
                onSearchInChat={() => {
                  setChatSearchOpen(true)
                  if (window.innerWidth <= 900) onToggleInfo()
                }}
              />
            )}
          </>
        )}
      </section>

      <Modal
        open={newChatOpen}
        onClose={() => setNewChatOpen(false)}
        title="Nowa rozmowa"
        subtitle="Napisz do osoby z Orbit lub załóż nową grupę."
        size="md"
        footer={newChatMode === 'group' ? (
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setNewChatOpen(false)}>Anuluj</button>
            <button type="button" className="btn btn-primary" onClick={createGroup}><Users size={17} /> Utwórz grupę ({groupMembers.length})</button>
          </>
        ) : null}
      >
        <div className="newchat-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={newChatMode === 'dm'} className={cx(newChatMode === 'dm' && 'is-active')} onClick={() => setNewChatMode('dm')}><SquarePen size={16} /> Czat prywatny</button>
          <button type="button" role="tab" aria-selected={newChatMode === 'group'} className={cx(newChatMode === 'group' && 'is-active')} onClick={() => setNewChatMode('group')}><Users size={16} /> Nowa grupa</button>
        </div>

        {newChatMode === 'dm' ? (
          <>
            <div className="modal-search">
              <Search size={17} />
              <input type="text" placeholder="Szukaj osoby po imieniu, e-mailu lub telefonie…" value={newChatQuery} onChange={(e) => setNewChatQuery(e.target.value)} autoFocus />
            </div>
            <div className="people-list">
              {dmCandidates.length === 0 && <p className="muted-center">Nie znaleziono osób spełniających kryteria.</p>}
              {dmCandidates.map((u) => {
                const existing = findExistingDm(u.id)
                return (
                  <button key={u.id} type="button" className="person-row" onClick={() => startDm(u.id)}>
                    <Avatar user={u} size={44} showStatus presence={formatLastSeen(u) === 'online' ? 'online' : 'offline'} />
                    <span className="person-copy">
                      <strong>{u.name} {u.role === 'admin' && <em className="role-chip">Admin</em>}{u.role === 'official' && <em className="role-chip verified">Oficjalny</em>}</strong>
                      <small>{u.about || u.email || u.phone}</small>
                    </span>
                    <span className="person-action">{existing ? 'Otwórz czat' : 'Napisz'} <Plus size={15} /></span>
                  </button>
                )
              })}
            </div>
          </>
        ) : (
          <div className="group-form">
            <label className="field">
              <span className="field-label">Nazwa grupy</span>
              <span className="field-control">
                <Users size={17} />
                <input type="text" placeholder="np. Ekipa z projektu" value={groupName} onChange={(e) => setGroupName(e.target.value)} maxLength={42} autoFocus />
              </span>
            </label>
            <div className="group-pick-head">
              <span className="field-label">Wybierz uczestników</span>
              <small>{groupMembers.length} wybranych</small>
            </div>
            <div className="people-list group-people">
              {users.filter((u) => u.id !== currentUser.id && u.status === 'active').map((u) => {
                const checked = groupMembers.includes(u.id)
                return (
                  <button key={u.id} type="button" className={cx('person-row selectable', checked && 'is-selected')} onClick={() => toggleGroupMember(u.id)}>
                    <span className={cx('pick-check', checked && 'on')}>{checked && <Check size={14} />}</span>
                    <Avatar user={u} size={40} />
                    <span className="person-copy">
                      <strong>{u.name}</strong>
                      <small>{u.about || u.email || u.phone}</small>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        title={previewImage?.name || 'Podgląd zdjęcia'}
        size="lg"
        className="lightbox-modal"
      >
        {previewImage && (
          <div className="lightbox">
            <img src={previewImage.dataUrl} alt={previewImage.name || 'Zdjęcie'} />
            <div className="lightbox-meta">
              <span>{previewImage.name} · {formatBytes(previewImage.size)}</span>
              <a className="btn btn-primary btn-sm" href={previewImage.dataUrl} download={previewImage.name}><Download size={15} /> Pobierz</a>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
        title="Zgłoś nadużycie"
        subtitle={reportTarget?.user ? `Zgłoszenie dotyczy: ${reportTarget.user.name}` : 'Twoje zgłoszenie trafi do administratora Orbit.'}
        size="sm"
        footer={(
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setReportTarget(null)}>Anuluj</button>
            <button type="button" className="btn btn-danger" onClick={submitReport}><Flag size={16} /> Wyślij zgłoszenie</button>
          </>
        )}
      >
        <div className="report-form">
          {reportTarget?.message && (
            <div className="report-quote">
              <strong>{reportTarget.user?.name}</strong>
              <span>{truncate(reportTarget.message.text || reportTarget.message.attachment?.name || 'Załącznik', 180)}</span>
            </div>
          )}
          <label className="field">
            <span className="field-label">Powód zgłoszenia</span>
            <span className="field-control select-control">
              <select value={reportReason} onChange={(e) => setReportReason(e.target.value)}>
                <option>Spam</option>
                <option>Nękanie lub obraźliwe treści</option>
                <option>Podejrzane źródło / próba oszustwa</option>
                <option>Niechciane zdjęcia lub wideo</option>
                <option>Inne naruszenie zasad</option>
              </select>
            </span>
          </label>
          <label className="field">
            <span className="field-label">Opis sytuacji (opcjonalnie)</span>
            <span className="field-control textarea-control">
              <textarea rows={4} placeholder="Opisz krótko, co się stało…" value={reportDetails} onChange={(e) => setReportDetails(e.target.value)} />
            </span>
          </label>
          <p className="report-note">Administrator zobaczy zgłoszenie, powiązaną wiadomość oraz historię rozmowy i podejmie decyzję.</p>
        </div>
      </Modal>
    </div>
  )
}

function sameDay(a, b) {
  const da = new Date(a)
  const db = new Date(b)
  return da.getFullYear() === db.getFullYear() && da.getMonth() === db.getMonth() && da.getDate() === db.getDate()
}
