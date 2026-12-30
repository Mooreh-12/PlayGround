import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  Copy,
  Gamepad2,
  MessageCircle,
  Phone,
  Search,
  Star,
  UserPlus,
  Users,
  Video,
  Wifi,
} from 'lucide-react'
import { Avatar, EmptyState, Modal } from '../components/ui'
import { cx, formatCount, formatLastSeen } from '../lib/utils'

function displayUser(user) {
  if (!user) return null
  return user
}

export default function ContactsView({
  currentUser,
  users,
  conversations,
  onStartConversationWith,
  onStartCallWithUser,
  onChallengeGame,
  onToast,
}) {
  const [query, setQuery] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [addQuery, setAddQuery] = useState('')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [copied, setCopied] = useState(false)
  const favKey = `orbit_favorites_${currentUser.id}`
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(favKey) || '[]')
      return Array.isArray(raw) ? raw : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try { localStorage.setItem(favKey, JSON.stringify(favorites)) } catch { /* ignore */ }
  }, [favorites, favKey])

  const contacts = useMemo(() => users.filter((u) => u.id !== currentUser.id && u.status === 'active'), [users, currentUser.id])

  const withPresence = useMemo(() => {
    return contacts
      .map((u) => ({ ...u, online: formatLastSeen(u) === 'online' }))
      .sort((a, b) => {
        const fa = favorites.includes(a.id) ? 1 : 0
        const fb = favorites.includes(b.id) ? 1 : 0
        if (fa !== fb) return fb - fa
        if (a.online !== b.online) return a.online ? -1 : 1
        return a.name.localeCompare(b.name, 'pl')
      })
  }, [contacts, favorites])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return withPresence.filter((u) => {
      if (onlyFavorites && !favorites.includes(u.id)) return false
      if (!q) return true
      return (
        u.name.toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q) ||
        (u.about || '').toLowerCase().includes(q)
      )
    })
  }, [withPresence, query, onlyFavorites, favorites])

  const onlineCount = withPresence.filter((u) => u.online).length
  const groupCount = conversations.filter((c) => c.participantIds.includes(currentUser.id) && c.type === 'group').length

  const addResults = useMemo(() => {
    const q = addQuery.trim().toLowerCase()
    if (!q) return contacts
    return contacts.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.phone || '').replace(/\s/g, '').includes(q.replace(/\s/g, '')) ||
        (u.phone || '').toLowerCase().includes(q),
    )
  }, [contacts, addQuery])

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const copyInvite = async () => {
    const link = typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : ''
    try { await navigator.clipboard.writeText(link) } catch { /* ignore */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
    onToast({ type: 'success', title: 'Link do Orbit skopiowany', body: 'Wyślij go znajomemu — gdy założy konto, pojawi się na liście kontaktów.' })
  }

  const startChat = (userId) => {
    setAddOpen(false)
    onStartConversationWith(userId)
  }

  const onlineContacts = filtered.filter((u) => u.online)
  const offlineContacts = filtered.filter((u) => !u.online)

  const renderCard = (u) => {
    const fav = favorites.includes(u.id)
    return (
      <article key={u.id} className="contact-card">
        <button
          type="button"
          className={cx('contact-star', fav && 'is-fav')}
          onClick={() => toggleFavorite(u.id)}
          aria-label={fav ? `Usuń ${u.name} z ulubionych` : `Dodaj ${u.name} do ulubionych`}
          title={fav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        >
          <Star size={16} fill={fav ? 'currentColor' : 'none'} />
        </button>
        <div className="contact-top">
          <Avatar user={displayUser(u)} size={62} showStatus presence={u.online ? 'online' : 'offline'} />
          <div className="contact-name-wrap">
            <h3>{u.name}</h3>
            <span className={cx('contact-presence', u.online && 'online')}>
              {u.online ? 'Online' : formatLastSeen(u)}
            </span>
          </div>
        </div>
        <p className="contact-about">{u.about || 'Członek Orbit'}</p>
        <div className="contact-meta">
          {u.phone && <span><Phone size={13} /> {u.phone}</span>}
          {u.email && <span><MessageCircle size={13} /> {u.email}</span>}
        </div>
        <div className="contact-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => startChat(u.id)}><MessageCircle size={15} /> Napisz</button>
          <button type="button" className="icon-btn soft" title="Połączenie głosowe" aria-label={`Zadzwoń do ${u.name}`} onClick={() => onStartCallWithUser(u.id, 'voice')}><Phone size={16} /></button>
          <button type="button" className="icon-btn soft" title="Rozmowa wideo" aria-label={`Rozmowa wideo z ${u.name}`} onClick={() => onStartCallWithUser(u.id, 'video')}><Video size={17} /></button>
          {onChallengeGame && (
            <button type="button" className="icon-btn soft" title="Zaproś do gry" aria-label={`Zaproś ${u.name} do gry`} onClick={() => onChallengeGame(u.id)}><Gamepad2 size={17} /></button>
          )}
        </div>
      </article>
    )
  }

  return (
    <div className="view-scroll contacts-view">
      <header className="page-head">
        <div>
          <span className="side-kicker">Kontakty</span>
          <h1>Twoi <em>ludzie</em></h1>
          <p>Wszyscy, z którymi możesz porozmawiać w Orbit. Ulubione osoby są zawsze na górze.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => { setAddOpen(true); setAddQuery('') }}>
          <UserPlus size={18} /> Dodaj kontakt
        </button>
      </header>

      <section className="contacts-overview">
        <div className="overview-stat"><span className="ov-ic lime"><Users size={20} /></span><div><strong>{formatCount(contacts.length)}</strong><small>Kontaktów w Orbit</small></div></div>
        <div className="overview-stat"><span className="ov-ic teal"><Wifi size={20} /></span><div><strong>{onlineCount}</strong><small>Online teraz</small></div></div>
        <div className="overview-stat"><span className="ov-ic violet"><MessageCircle size={20} /></span><div><strong>{groupCount}</strong><small>Twoich grup</small></div></div>
        <div className="invite-strip">
          <div>
            <strong>Zaproś znajomych do Orbit</strong>
            <small>Udostępnij link — kontakt pojawi się tutaj po rejestracji.</small>
          </div>
          <button type="button" className="btn btn-dark btn-sm" onClick={copyInvite}>
            {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Skopiowano' : 'Kopiuj link'}
          </button>
        </div>
      </section>

      <div className="contacts-toolbar">
        <div className="search-box wide">
          <Search size={17} />
          <input type="search" placeholder="Szukaj w kontaktach…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Szukaj w kontaktach" />
        </div>
        <div className="filter-tabs inline">
          <button type="button" className={cx('filter-tab', !onlyFavorites && 'is-active')} onClick={() => setOnlyFavorites(false)}>Wszyscy <span className="filter-count">{contacts.length}</span></button>
          <button type="button" className={cx('filter-tab', onlyFavorites && 'is-active')} onClick={() => setOnlyFavorites(true)}><Star size={13} /> Ulubione <span className="filter-count">{favorites.length}</span></button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={onlyFavorites ? Star : Users}
          title={onlyFavorites ? 'Brak ulubionych kontaktów' : 'Brak wyników'}
          text={onlyFavorites ? 'Kliknij gwiazdkę na wybranej osobie, aby dodać ją do ulubionych.' : 'Nie znaleziono kontaktów pasujących do wyszukiwania.'}
          action={onlyFavorites ? <button type="button" className="btn btn-primary btn-sm" onClick={() => setOnlyFavorites(false)}>Pokaż wszystkich</button> : null}
        />
      ) : (
        <>
          {onlineContacts.length > 0 && (
            <section className="contacts-section">
              <div className="section-title"><h2><span className="live-dot" /> Online teraz</h2><span>{onlineContacts.length}</span></div>
              <div className="contacts-grid">{onlineContacts.map(renderCard)}</div>
            </section>
          )}
          {offlineContacts.length > 0 && (
            <section className="contacts-section">
              <div className="section-title"><h2>{onlineContacts.length > 0 ? 'Pozostali kontaktowie' : 'Wszystkie kontakty'}</h2><span>{offlineContacts.length}</span></div>
              <div className="contacts-grid">{offlineContacts.map(renderCard)}</div>
            </section>
          )}
        </>
      )}

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Dodaj kontakt" subtitle="Znajdź osobę w Orbit po imieniu lub nazwisku." size="md">
        <div className="modal-search">
          <Search size={17} />
          <input type="text" placeholder="np. Anna Kowalska…" value={addQuery} onChange={(e) => setAddQuery(e.target.value)} autoFocus />
        </div>
        <div className="people-list">
          {addResults.length === 0 ? (
            <div className="invite-empty">
              <span className="empty-icon"><UserPlus size={24} /></span>
              <h4>Nie znaleziono nikogo takiego</h4>
              <p>Sprawdź pisownię lub zaproś tę osobę do Orbit. Gdy tylko założy konto, będziesz mógł zacząć z nią rozmowę.</p>
              <button type="button" className="btn btn-primary" onClick={copyInvite}>
                {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Link skopiowany' : 'Skopiuj link zaproszenia'}
              </button>
            </div>
          ) : (
            addResults.map((u) => (
              <button key={u.id} type="button" className="person-row" onClick={() => startChat(u.id)}>
                <Avatar user={displayUser(u)} size={44} showStatus presence={u.online ? 'online' : 'offline'} />
                <span className="person-copy">
                  <strong>{u.name}</strong>
                  <small>{u.about || u.email || u.phone}</small>
                </span>
                <span className="person-action"><MessageCircle size={14} /> Napisz</span>
              </button>
            ))
          )}
        </div>
      </Modal>
    </div>
  )
}
