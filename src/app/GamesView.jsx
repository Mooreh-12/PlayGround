import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  Check,
  Clock3,
  Gamepad2,
  LayoutGrid,
  RotateCcw,
  Send,
  Swords,
  Target,
  Trash2,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { Avatar, EmptyState } from '../components/ui'
import { cx, formatChatTime, formatCount } from '../lib/utils'

const GAME_META = {
  tictactoe: {
    label: 'Kółko i krzyżyk',
    short: '3×3',
    icon: LayoutGrid,
    color: 'lime',
    desc: 'Klasyczna plansza 3×3. Ustaw trzy swoje znaki w rzędzie — poziomo, pionowo lub po przekątnej.',
    rules: ['Zapraszasz kontakt i grasz jako X (pierwszy ruch).', 'Ruchy wykonujecie naprzemiennie na żywo.', 'Wygrywa pierwsza osoba z trzema znakami w linii, inaczej remis.'],
  },
  rps: {
    label: 'Kamień, papier, nożyce',
    short: 'RPS',
    icon: Swords,
    color: 'violet',
    desc: 'Obaj gracze ukrywają wybór do ostatniej chwili. Kamień łamie nożyce, nożyce tną papier, papier owija kamień.',
    rules: ['Wybierz figurę po cichu — przeciwnik nie widzi wyboru.', 'Gdy oboje wybierzecie, wynik rozstrzyga się automatycznie.', 'Remis oznacza brak punktu — zagrajcie rewanż!'],
  },
  guess: {
    label: 'Zgadnij liczbę',
    short: '1–100',
    icon: Target,
    color: 'teal',
    desc: 'Na zmianę zgadujecie ukrytą liczbę od 1 do 100. Każdy strzał zawęża zakres i daje podpowiedź.',
    rules: [
      'Zaproszony gracz zaczyna — wpisuje liczbę od 1 do 100.',
      'Po strzale dostajecie podpowiedź „za mało” lub „za dużo” i zawężony zakres.',
      'Kto trafi, wygrywa. Po 30 nieudanych próbach gra kończy się remisem.',
    ],
  },
}

const GUESS_MAX_ATTEMPTS = 30

const RPS_OPTIONS = [
  { id: 'rock', emoji: '✊', label: 'Kamień' },
  { id: 'paper', emoji: '✋', label: 'Papier' },
  { id: 'scissors', emoji: '✌️', label: 'Nożyce' },
]
const RPS_EMOJI = { rock: '🪨', paper: '📄', scissors: '✂️' }

function plural(n, one, few, many) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

function otherPlayerOf(game, meId, userById) {
  const id = game.challengerId === meId ? game.opponentId : game.challengerId
  return userById.get(id) || { id, name: 'Kontakt', avatarTheme: 'linear-gradient(135deg, #7c8cff 0%, #a05cff 100%)' }
}

function outcomeOf(game, meId) {
  if (game.status === 'finished') {
    if (!game.winnerId) return { key: 'draw', label: 'Remis' }
    return game.winnerId === meId ? { key: 'win', label: 'Wygrana' } : { key: 'loss', label: 'Porażka' }
  }
  if (game.status === 'declined') return { key: 'cancelled', label: 'Odrzucona' }
  if (game.status === 'cancelled') return { key: 'cancelled', label: 'Anulowana' }
  return { key: 'pending', label: 'W trakcie' }
}

function TicTacToeBoard({ game, meId, busy, onMove }) {
  const myMark = game.challengerId === meId ? 'X' : 'O'
  const myTurn = game.status === 'active' && game.turnId === meId
  return (
    <div className="ttt-wrap">
      <div className={cx('ttt-board', !myTurn && game.status === 'active' && 'is-waiting')}>
        {game.board.map((cell, index) => (
          <button
            key={index}
            type="button"
            className={cx(
              'ttt-cell',
              cell === 'X' && 'is-x',
              cell === 'O' && 'is-o',
              myTurn && !cell && 'is-playable',
            )}
            disabled={!myTurn || Boolean(cell) || busy}
            onClick={() => onMove(index)}
            aria-label={cell ? `Pole ${index + 1}: ${cell}` : `Pole ${index + 1}: puste`}
          >
            {cell || ''}
          </button>
        ))}
      </div>
      <div className="ttt-legend">
        <span className={cx('ttt-mark', 'x', myMark === 'X' && 'is-mine')}>X Ty</span>
        <span className={cx('ttt-mark', 'o', myMark === 'O' && 'is-mine')}>O Rywal</span>
      </div>
    </div>
  )
}

function RpsPicker({ game, meId, busy, onPick }) {
  const myPick = game.myPick || game.picks?.[meId] || null
  const locked = Boolean(myPick) || game.status !== 'active'
  return (
    <div className="rps-picker">
      <div className="rps-options">
        {RPS_OPTIONS.map((option) => {
          const selected = myPick === option.id
          return (
            <button
              key={option.id}
              type="button"
              className={cx('rps-option', selected && 'is-selected')}
              disabled={locked || busy}
              onClick={() => onPick(option.id)}
            >
              <span className="rps-emoji">{option.emoji}</span>
              <span>{option.label}</span>
            </button>
          )
        })}
      </div>
      {myPick ? (
        <p className="rps-note">
          <Check size={14} /> Twój wybór: <strong>{RPS_OPTIONS.find((o) => o.id === myPick)?.label}</strong>
          {game.status === 'active'
            ? game.opponentPicked
              ? ' — przeciwnik też już wybrał. Za chwilę wynik!'
              : ' — czekamy na wybór przeciwnika.'
            : ''}
        </p>
      ) : (
        <p className="rps-note">
          {game.opponentPicked
            ? 'Przeciwnik ma już zapisany wybór. Wybierz swoją figurę, aby rozstrzygnąć rundę.'
            : 'Wybierz dyskretnie swoją figurę — przeciwnik nie zobaczy jej do rozstrzygnięcia.'}
        </p>
      )}
    </div>
  )
}

function GuessGame({ game, meId, userById, busy, onGuess }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const myTurn = game.status === 'active' && game.turnId === meId
  const range = game.range || { min: 1, max: 100 }
  const guesses = game.guesses || []
  const recent = [...guesses].reverse()
  const opponentId = game.challengerId === meId ? game.opponentId : game.challengerId
  const opponentName = userById.get(opponentId)?.name || 'Rywal'

  const submit = async (event) => {
    event.preventDefault()
    const number = Number(value)
    if (!value || !Number.isInteger(number) || number < 1 || number > 100) {
      setError('Podaj liczbę całkowitą od 1 do 100.')
      return
    }
    if (number < range.min || number > range.max) {
      setError(`Liczba spoza aktualnego zakresu ${range.min}–${range.max}.`)
      return
    }
    if (guesses.some((g) => g.value === number)) {
      setError('Ta liczba została już sprawdzona w tej grze.')
      return
    }
    setError('')
    const result = await onGuess(number)
    if (result?.ok !== false) setValue('')
  }

  return (
    <div className="guess-game">
      <div className="guess-range">
        <div>
          <span>Szukany zakres</span>
          <strong>{range.min} – {range.max}</strong>
        </div>
        <small>{guesses.length} / {GUESS_MAX_ATTEMPTS} prób</small>
      </div>

      {myTurn ? (
        <form className="guess-form" onSubmit={submit}>
          <div className="guess-input-wrap">
            <input
              type="number"
              min="1"
              max="100"
              inputMode="numeric"
              value={value}
              onChange={(event) => {
                setValue(event.target.value)
                if (error) setError('')
              }}
              placeholder={`${range.min}–${range.max}`}
              aria-label="Twoja liczba"
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={busy || !value}>
              <Target size={14} /> {busy ? 'Sprawdzam…' : 'Zgadnij'}
            </button>
          </div>
          {error && <p className="guess-error">{error}</p>}
        </form>
      ) : (
        <p className="guess-wait">
          <Clock3 size={14} /> Ruch należy do <strong>{opponentName}</strong> — poczekaj na strzał.
        </p>
      )}

      {recent.length > 0 && (
        <div className="guess-history">
          {recent.slice(0, 5).map((item) => {
            const isMine = item.userId === meId
            return (
              <div key={`${item.value}-${item.at}`} className={cx('guess-row', `hint-${item.hint}`)}>
                <span className="guess-actor">{isMine ? 'Ty' : (userById.get(item.userId)?.name || 'Rywal')}</span>
                <strong>{item.value}</strong>
                <span className="guess-hint">
                  {item.hint === 'correct' ? (
                    <>🎯 Trafione!</>
                  ) : item.hint === 'higher' ? (
                    <><ArrowUp size={12} /> Za mało</>
                  ) : (
                    <><ArrowDown size={12} /> Za dużo</>
                  )}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {game.status === 'finished' && game.secret && (
        <p className="guess-secret">Szukana liczba to <strong>{game.secret}</strong>.</p>
      )}
    </div>
  )
}

export default function GamesView({
  currentUser,
  users,
  games,
  initialOpponentId,
  onCreateGame,
  onGameAction,
  onToast,
}) {
  const [gameType, setGameType] = useState('tictactoe')
  const [opponentId, setOpponentId] = useState(initialOpponentId || '')
  const [creating, setCreating] = useState(false)
  const [busy, setBusy] = useState('')
  const [historyLimit, setHistoryLimit] = useState(12)

  useEffect(() => {
    if (initialOpponentId) setOpponentId(initialOpponentId)
  }, [initialOpponentId])

  const userById = useMemo(() => new Map(users.map((u) => [u.id, u])), [users])
  const contacts = useMemo(
    () => users.filter((u) => u.id !== currentUser.id && u.status === 'active'),
    [users, currentUser.id],
  )

  useEffect(() => {
    if (opponentId && !contacts.some((u) => u.id === opponentId)) setOpponentId('')
  }, [contacts, opponentId])

  const incoming = useMemo(
    () => games.filter((g) => g.status === 'pending' && g.opponentId === currentUser.id).sort((a, b) => b.createdAt - a.createdAt),
    [games, currentUser.id],
  )
  const outgoing = useMemo(
    () => games.filter((g) => g.status === 'pending' && g.challengerId === currentUser.id).sort((a, b) => b.createdAt - a.createdAt),
    [games, currentUser.id],
  )
  const active = useMemo(
    () => games.filter((g) => g.status === 'active').sort((a, b) => b.updatedAt - a.updatedAt),
    [games],
  )
  const history = useMemo(
    () =>
      games
        .filter((g) => ['finished', 'declined', 'cancelled'].includes(g.status))
        .sort((a, b) => (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt)),
    [games],
  )

  const stats = useMemo(() => {
    const finished = games.filter((g) => g.status === 'finished')
    const wins = finished.filter((g) => g.winnerId === currentUser.id).length
    const losses = finished.filter((g) => g.winnerId && g.winnerId !== currentUser.id).length
    const draws = finished.filter((g) => !g.winnerId).length
    const myTurn = active.filter(
      (g) => (g.type === 'tictactoe' || g.type === 'guess') && g.turnId === currentUser.id,
    ).length
    return { wins, losses, draws, played: finished.length, active: active.length, myTurn }
  }, [games, currentUser.id])

  const headToHead = useMemo(() => {
    const map = new Map()
    for (const g of games) {
      if (g.status !== 'finished') continue
      const other = otherPlayerOf(g, currentUser.id, userById)
      if (!map.has(other.id)) map.set(other.id, { wins: 0, losses: 0, draws: 0 })
      const row = map.get(other.id)
      if (!g.winnerId) row.draws += 1
      else if (g.winnerId === currentUser.id) row.wins += 1
      else row.losses += 1
    }
    return map
  }, [games, currentUser.id, userById])

  const leaderboard = useMemo(
    () =>
      [...headToHead.entries()]
        .map(([id, record]) => ({ user: userById.get(id) || { id, name: 'Kontakt' }, ...record, total: record.wins + record.losses + record.draws }))
        .sort((a, b) => b.wins - a.wins || b.total - a.total)
        .slice(0, 5),
    [headToHead, userById],
  )

  const achievements = useMemo(
    () => [
      { id: 'first', icon: '🎮', label: 'Pierwszy krok', desc: 'Rozegraj pierwszą grę', done: stats.played >= 1 },
      { id: 'win', icon: '🏆', label: 'Zwycięzca', desc: 'Wygraj pierwszą grę', done: stats.wins >= 1 },
      { id: 'streak', icon: '🔥', label: 'Hat-trick', desc: 'Zalicz 3 zwycięstwa', done: stats.wins >= 3 },
      { id: 'draw', icon: '🤝', label: 'Fair play', desc: 'Zakończ grę remisem', done: stats.draws >= 1 },
      { id: 'social', icon: '🌟', label: 'Towarzyski', desc: 'Rozegraj 5 gier', done: stats.played >= 5 },
      { id: 'rps', icon: '✊', label: 'Mistrz RPS', desc: 'Wygraj w kamień, papier, nożyce', done: games.some((g) => g.type === 'rps' && g.winnerId === currentUser.id) },
      { id: 'guess', icon: '🎯', label: 'Snajper', desc: 'Wygraj w zgadywanie liczby', done: games.some((g) => g.type === 'guess' && g.winnerId === currentUser.id) },
    ],
    [stats, games, currentUser.id],
  )

  const randomOpponent = () => {
    if (contacts.length === 0) return
    const others = contacts.filter((c) => c.id !== opponentId)
    const pool = others.length ? others : contacts
    const pick = pool[Math.floor(Math.random() * pool.length)]
    setOpponentId(pick.id)
  }

  const runAction = async (key, fn) => {
    setBusy(key)
    try {
      return await fn()
    } finally {
      setBusy('')
    }
  }

  const submitChallenge = async (event) => {
    event.preventDefault()
    if (!opponentId) {
      onToast({ type: 'warning', title: 'Wybierz kontakt', body: 'Wskaż osobę, z którą chcesz zagrać.' })
      return
    }
    setCreating(true)
    const result = await onCreateGame(gameType, opponentId)
    setCreating(false)
    if (result?.ok !== false) {
      const target = contacts.find((u) => u.id === opponentId)
      onToast({
        type: 'success',
        title: 'Zaproszenie wysłane',
        body: `${target?.name || 'Kontakt'} otrzyma powiadomienie o grze „${GAME_META[gameType].label}”.`,
      })
    }
  }

  const meta = GAME_META[gameType]
  const MetaIcon = meta.icon
  const selectedContact = contacts.find((u) => u.id === opponentId)
  const pendingCount = incoming.length

  const renderActiveCard = (game) => {
    const typeMeta = GAME_META[game.type] || GAME_META.tictactoe
    const TypeIcon = typeMeta.icon
    const opponent = otherPlayerOf(game, currentUser.id, userById)
    const isTurnGame = game.type === 'tictactoe' || game.type === 'guess'
    const myTurn = game.status === 'active' && (isTurnGame ? game.turnId === currentUser.id : !game.myPick)
    const statusLabel = isTurnGame
      ? game.turnId === currentUser.id
        ? 'Twój ruch'
        : `Ruch: ${opponent.name.split(' ')[0]}`
      : game.myPick
        ? game.opponentPicked
          ? 'Rozstrzyganie…'
          : 'Czekasz na rywala'
        : 'Twój wybór'
    return (
      <article key={game.id} className={cx('game-card', `type-${game.type}`, myTurn && 'is-my-turn')}>
        <div className="game-card-head">
          <div className="game-players">
            <div className="game-player">
              <Avatar user={currentUser} size={34} />
              <span>Ty</span>
            </div>
            <span className="game-vs"><Swords size={15} /></span>
            <div className="game-player">
              <Avatar user={opponent} size={34} />
              <span>{opponent.name}</span>
            </div>
          </div>
          <span className={cx('game-turn-chip', myTurn && 'is-active')}>
            <span className={`game-type-ic ${typeMeta.color}`}><TypeIcon size={14} /></span>
            {statusLabel}
          </span>
        </div>

        <div className="game-card-title">
          <strong>{typeMeta.label}</strong>
          <small>{typeMeta.short} · rozpoczęta {formatChatTime(game.createdAt)}</small>
        </div>

        {game.type === 'tictactoe' ? (
          <TicTacToeBoard
            game={game}
            meId={currentUser.id}
            busy={busy === `${game.id}:move`}
            onMove={(index) =>
              runAction(`${game.id}:move`, () => onGameAction(game.id, 'move', { index }))
            }
          />
        ) : game.type === 'guess' ? (
          <GuessGame
            game={game}
            meId={currentUser.id}
            userById={userById}
            busy={busy === `${game.id}:guess`}
            onGuess={(number) =>
              runAction(`${game.id}:guess`, () => onGameAction(game.id, 'guess', { number }))
            }
          />
        ) : (
          <RpsPicker
            game={game}
            meId={currentUser.id}
            busy={busy === `${game.id}:rps`}
            onPick={(pick) =>
              runAction(`${game.id}:rps`, () => onGameAction(game.id, 'rps', { pick }))
            }
          />
        )}

        <div className="game-card-foot">
          <span className="game-card-hint">
            {game.type === 'tictactoe'
              ? myTurn
                ? 'Kliknij wolne pole, aby wykonać ruch.'
                : 'Poczekaj na ruch przeciwnika — plansza zaktualizuje się sama.'
              : game.type === 'guess'
                ? myTurn
                  ? 'Wpisz liczbę z aktualnego zakresu i sprawdź podpowiedź.'
                  : 'Poczekaj, aż przeciwnik odda strzał — podpowiedź pojawi się tutaj.'
                : 'Wybory są ukryte do momentu, gdy oboje zagracie.'}
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-xs"
            disabled={busy === `${game.id}:cancel`}
            onClick={() =>
              runAction(`${game.id}:cancel`, () => onGameAction(game.id, 'cancel'))
            }
          >
            <X size={14} /> Anuluj grę
          </button>
        </div>
      </article>
    )
  }

  return (
    <div className="view-scroll games-view">
      <header className="page-head games-head">
        <div>
          <span className="side-kicker">Gry między kontaktami</span>
          <h1>Zagraj ze <em>znajomymi</em></h1>
          <p>Krótkie gry na żywo w Orbit. Zaproś kontakt, grajcie naprzemiennie i śledźcie wyniki bez opuszczania aplikacji.</p>
        </div>
        <div className="games-head-badge">
          <Gamepad2 size={18} />
          <span>{pendingCount > 0 ? `${pendingCount} nowe zaproszenia` : 'Strefa rozrywki'}</span>
        </div>
      </header>

      <section className="games-overview">
        <div className="games-stat">
          <span className="games-stat-ic lime"><Gamepad2 size={20} /></span>
          <div><strong>{formatCount(stats.active)}</strong><small>Trwające gry</small></div>
        </div>
        <div className="games-stat">
          <span className="games-stat-ic violet"><Send size={20} /></span>
          <div><strong>{formatCount(pendingCount)}</strong><small>Zaproszenia do Ciebie</small></div>
        </div>
        <div className="games-stat">
          <span className="games-stat-ic teal"><Trophy size={20} /></span>
          <div><strong>{formatCount(stats.wins)}</strong><small>Twoje zwycięstwa</small></div>
        </div>
        <div className="games-stat">
          <span className="games-stat-ic coral"><Zap size={20} /></span>
          <div><strong>{formatCount(stats.myTurn)}</strong><small>Twoje ruchy teraz</small></div>
        </div>
      </section>

      {incoming.length > 0 && (
        <section className="games-block incoming-block">
          <div className="games-block-head">
            <div>
              <h2><span className="incoming-pulse" /> Zaproszenia do gier <span className="games-count">{incoming.length}</span></h2>
              <p>Przyjmij zaproszenie albo odrzuć — kontakt otrzyma powiadomienie.</p>
            </div>
          </div>
          <div className="invite-grid">
            {incoming.map((game) => {
              const typeMeta = GAME_META[game.type] || GAME_META.tictactoe
              const TypeIcon = typeMeta.icon
              const challenger = userById.get(game.challengerId) || { id: game.challengerId, name: 'Kontakt' }
              const h2h = headToHead.get(challenger.id)
              return (
                <article key={game.id} className="invite-card">
                  <div className="invite-card-top">
                    <Avatar user={challenger} size={46} showStatus presence="online" />
                    <div className="invite-copy">
                      <strong>{challenger.name}</strong>
                      <span>zaprasza do gry <em>{typeMeta.label}</em></span>
                    </div>
                    <span className={`game-type-pill ${typeMeta.color}`}><TypeIcon size={14} /> {typeMeta.short}</span>
                  </div>
                  <div className="invite-meta">
                    <span><Clock3 size={13} /> {formatChatTime(game.createdAt)}</span>
                    {h2h && (
                      <span><Trophy size={13} /> Bilans: {h2h.wins}W · {h2h.losses}P · {h2h.draws}R</span>
                    )}
                  </div>
                  <div className="invite-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={busy === `${game.id}:accept`}
                      onClick={() => runAction(`${game.id}:accept`, () => onGameAction(game.id, 'accept'))}
                    >
                      <Check size={15} /> Przyjmij
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      disabled={busy === `${game.id}:decline`}
                      onClick={() => runAction(`${game.id}:decline`, () => onGameAction(game.id, 'decline'))}
                    >
                      <X size={15} /> Odrzuć
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      <div className="games-layout">
        <div className="games-main">
          <section className="games-block">
            <div className="games-block-head">
              <div>
                <h2>Trwające gry <span className="games-count">{active.length}</span></h2>
                <p>Plansze aktualizują się automatycznie, gdy przeciwnik wykona ruch.</p>
              </div>
            </div>
            {active.length === 0 ? (
              <div className="games-empty-card">
                <EmptyState
                  icon={Gamepad2}
                  title="Brak trwających gier"
                  text="Wybierz grę i kontakt w panelu obok, aby rozesłać zaproszenie. Gdy ktoś przyjmie, plansza pojawi się tutaj."
                />
              </div>
            ) : (
              <div className="active-games-grid">{active.map(renderActiveCard)}</div>
            )}
          </section>

          {outgoing.length > 0 && (
            <section className="games-block">
              <div className="games-block-head">
                <div>
                  <h2>Wysłane zaproszenia <span className="games-count">{outgoing.length}</span></h2>
                  <p>Czekają na odpowiedź kontaktu.</p>
                </div>
              </div>
              <div className="outgoing-list">
                {outgoing.map((game) => {
                  const typeMeta = GAME_META[game.type] || GAME_META.tictactoe
                  const TypeIcon = typeMeta.icon
                  const opponent = otherPlayerOf(game, currentUser.id, userById)
                  return (
                    <div key={game.id} className="outgoing-row">
                      <span className={`game-type-ic ${typeMeta.color}`}><TypeIcon size={16} /></span>
                      <Avatar user={opponent} size={34} />
                      <div className="outgoing-copy">
                        <strong>{typeMeta.label}</strong>
                        <span>dla {opponent.name} · {formatChatTime(game.createdAt)}</span>
                      </div>
                      <span className="outgoing-wait"><Clock3 size={13} /> Oczekuje</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-xs"
                        disabled={busy === `${game.id}:cancel`}
                        onClick={() => runAction(`${game.id}:cancel`, () => onGameAction(game.id, 'cancel'))}
                      >
                        <X size={13} /> Anuluj
                      </button>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          <section className="games-block">
            <div className="games-block-head">
              <div>
                <h2>Historia gier <span className="games-count">{history.length}</span></h2>
                <p>Twoje wyniki, rewanże i rozegrane pojedynki z kontaktami.</p>
              </div>
              {history.length > 0 && (
                <div className="games-record">
                  <span className="record-win">{stats.wins}W</span>
                  <span className="record-loss">{stats.losses}P</span>
                  <span className="record-draw">{stats.draws}R</span>
                </div>
              )}
            </div>
            {history.length === 0 ? (
              <div className="games-empty-card small">
                <EmptyState icon={Trophy} title="Jeszcze nic tu nie ma" text="Rozegraj pierwszą grę, aby zobaczyć tu wynik i statystyki." />
              </div>
            ) : (
              <>
                <div className="history-list">
                  {history.slice(0, historyLimit).map((game) => {
                    const typeMeta = GAME_META[game.type] || GAME_META.tictactoe
                    const TypeIcon = typeMeta.icon
                    const opponent = otherPlayerOf(game, currentUser.id, userById)
                    const outcome = outcomeOf(game, currentUser.id)
                    const h2h = headToHead.get(opponent.id)
                    const myPick = game.myPick || game.picks?.[currentUser.id]
                    const oppPick = game.picks?.[opponent.id]
                    return (
                      <article key={game.id} className={cx('history-row', `outcome-${outcome.key}`)}>
                        <span className={`game-type-ic ${typeMeta.color}`}><TypeIcon size={17} /></span>
                        <Avatar user={opponent} size={36} />
                        <div className="history-copy">
                          <strong>{typeMeta.label} <span className={cx('outcome-badge', outcome.key)}>{outcome.label}</span></strong>
                          <span>
                            z {opponent.name} · {formatChatTime(game.updatedAt || game.createdAt)}
                            {game.type === 'rps' && game.status === 'finished' && myPick && oppPick && (
                              <> · Ty {RPS_EMOJI[myPick]} vs {RPS_EMOJI[oppPick]}</>
                            )}
                            {game.type === 'tictactoe' && game.status === 'finished' && (
                              <> · {game.board.filter(Boolean).length} {plural(game.board.filter(Boolean).length, 'ruch', 'ruchy', 'ruchów')}</>
                            )}
                            {game.type === 'guess' && game.status === 'finished' && (
                              <> · {game.guesses?.length || 0} {plural(game.guesses?.length || 0, 'strzał', 'strzały', 'strzałów')}{game.secret ? ` · liczba ${game.secret}` : ''}</>
                            )}
                            {h2h && ` · bilans ${h2h.wins}:${h2h.losses}:${h2h.draws}`}
                          </span>
                        </div>
                        <div className="history-actions">
                          <button
                            type="button"
                            className="btn btn-dark btn-xs"
                            disabled={busy === `${game.id}:rematch`}
                            onClick={() => runAction(`${game.id}:rematch`, () => onGameAction(game.id, 'rematch'))}
                          >
                            <RotateCcw size={13} /> Rewanż
                          </button>
                          <button
                            type="button"
                            className="icon-btn soft"
                            title="Usuń z historii"
                            aria-label="Usuń grę z historii"
                            disabled={busy === `${game.id}:delete`}
                            onClick={() =>
                              runAction(`${game.id}:delete`, async () => {
                                const result = await onGameAction(game.id, 'delete')
                                if (result?.ok !== false) onToast({ type: 'success', title: 'Usunięto grę', body: 'Wpis zniknął z historii.' })
                              })
                            }
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
                {history.length > historyLimit && (
                  <button type="button" className="btn btn-ghost btn-sm history-more" onClick={() => setHistoryLimit((n) => n + 12)}>
                    Pokaż więcej ({history.length - historyLimit})
                  </button>
                )}
              </>
            )}
          </section>
        </div>

        <aside className="games-side">
          <section className="game-launch-card">
            <div className="launch-head">
              <span className="launch-icon"><Gamepad2 size={20} /></span>
              <div>
                <h2>Nowa gra</h2>
                <p>Wybierz dyscyplinę i zaproś kontakt.</p>
              </div>
            </div>

            <div className="launch-types">
              {Object.entries(GAME_META).map(([id, item]) => {
                const Icon = item.icon
                return (
                  <button
                    key={id}
                    type="button"
                    className={cx('launch-type', `type-${id}`, gameType === id && 'is-selected')}
                    onClick={() => setGameType(id)}
                  >
                    <span className={`game-type-ic ${item.color}`}><Icon size={17} /></span>
                    <span>
                      <strong>{item.label}</strong>
                      <small>{item.desc}</small>
                    </span>
                  </button>
                )
              })}
            </div>

            <form className="launch-form" onSubmit={submitChallenge}>
              <label className="field">
                <span className="field-label-row">
                  <span className="field-label">Kontakt</span>
                  {contacts.length > 1 && (
                    <button type="button" className="launch-random" onClick={randomOpponent}>
                      <Zap size={12} /> Losuj kontakt
                    </button>
                  )}
                </span>
                <span className="field-control select-control">
                  <select value={opponentId} onChange={(event) => setOpponentId(event.target.value)} aria-label="Wybierz kontakt do gry">
                    <option value="">— wybierz osobę —</option>
                    {contacts.map((contact) => (
                      <option key={contact.id} value={contact.id}>{contact.name}</option>
                    ))}
                  </select>
                </span>
              </label>

              {contacts.length === 0 && (
                <p className="launch-hint">
                  <Users size={14} /> Brak innych aktywnych kont. Gdy znajomi dołączą do Orbit, pojawią się tutaj.
                </p>
              )}

              {selectedContact && (
                <div className="launch-selected">
                  <Avatar user={selectedContact} size={34} showStatus presence="online" />
                  <div>
                    <strong>{selectedContact.name}</strong>
                    <span>{selectedContact.about || 'Gotowy(a) do gry'}</span>
                  </div>
                  <span className={`game-type-pill ${meta.color}`}><MetaIcon size={13} /> {meta.short}</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={creating || !opponentId}>
                <Send size={16} /> {creating ? 'Wysyłanie…' : 'Wyślij zaproszenie'}
              </button>
            </form>

            <div className="launch-rules">
              <strong><MetaIcon size={14} /> Zasady: {meta.label}</strong>
              <ul>
                {meta.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </section>

          {leaderboard.length > 0 && (
            <section className="games-side-card">
              <h3><Users size={16} /> Bilans z kontaktami</h3>
              <div className="leaderboard-list">
                {leaderboard.map((row) => (
                  <div key={row.user.id} className="leaderboard-row">
                    <Avatar user={row.user} size={30} />
                    <span className="leaderboard-name">{row.user.name}</span>
                    <span className="leaderboard-record">
                      <b className="win">{row.wins}W</b>
                      <b className="loss">{row.losses}P</b>
                      <b className="draw">{row.draws}R</b>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="games-side-card">
            <h3><Trophy size={16} /> Osiągnięcia <span className="games-count">{achievements.filter((a) => a.done).length}/{achievements.length}</span></h3>
            <div className="achievements-grid">
              {achievements.map((item) => (
                <div key={item.id} className={cx('achievement', item.done && 'is-done')} title={item.desc}>
                  <span className="achievement-ic">{item.icon}</span>
                  <span className="achievement-copy">
                    <strong>{item.label}</strong>
                    <small>{item.desc}</small>
                  </span>
                  {item.done && <Check size={13} />}
                </div>
              ))}
            </div>
          </section>

          <section className="games-tip-card">
            <span className="tip-icon"><Trophy size={20} /></span>
            <div>
              <strong>Turniej wśród znajomych</strong>
              <p>Zagrajcie kilka rund — bilans zwycięstw z każdym kontaktem zapisuje się automatycznie przy historii gier.</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}
