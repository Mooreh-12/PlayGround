import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
  Video,
} from 'lucide-react'
import { Avatar, Logo, Modal } from '../components/ui'
import { cx, maskEmail, maskPhone, phoneDigits, playTone } from '../lib/utils'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function passwordScore(pw = '') {
  let score = 0
  if (pw.length >= 8) score += 1
  if (/[a-ząćęłńóśźż]/i.test(pw) && /[A-ZĄĆĘŁŃÓŚŹŻ]/.test(pw)) score += 1
  if (/\d/.test(pw)) score += 1
  if (/[^A-Za-z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(pw) || pw.length >= 12) score += 1
  return score
}

function passwordProblem(pw = '') {
  if (pw.length < 8) return 'Hasło musi mieć co najmniej 8 znaków.'
  if (!/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(pw) || !/\d/.test(pw)) return 'Hasło musi zawierać literę i cyfrę.'
  return ''
}

function CodeInput({ digits, setDigits, inputRefs, onComplete, error, disabled }) {
  return (
    <div
      className={cx('code-row', error && 'has-error')}
      onPaste={(e) => {
        const text = e.clipboardData?.getData('text') || ''
        const clean = text.replace(/\D/g, '').slice(0, 6)
        if (!clean) return
        e.preventDefault()
        const next = Array.from({ length: 6 }, (_, i) => clean[i] || '')
        setDigits(next)
        const focusIdx = Math.min(clean.length, 5)
        inputRefs.current[focusIdx]?.focus()
      }}
    >
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputRefs.current[i] = el
          }}
          className="code-box"
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={`Cyfra ${i + 1} kodu`}
          maxLength={1}
          value={digit}
          disabled={disabled}
          autoFocus={i === 0}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, '')
            if (!raw) {
              const next = [...digits]
              next[i] = ''
              setDigits(next)
              return
            }
            const next = [...digits]
            if (raw.length > 1) {
              const chars = raw.slice(0, 6 - i).split('')
              chars.forEach((c, k) => {
                if (i + k < 6) next[i + k] = c
              })
              setDigits(next)
              inputRefs.current[Math.min(5, i + chars.length)]?.focus()
              return
            }
            next[i] = raw
            setDigits(next)
            if (i < 5) inputRefs.current[i + 1]?.focus()
            if (next.every(Boolean)) onComplete?.(next.join(''))
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !digits[i] && i > 0) {
              inputRefs.current[i - 1]?.focus()
            }
            if (e.key === 'ArrowLeft' && i > 0) inputRefs.current[i - 1]?.focus()
            if (e.key === 'ArrowRight' && i < 5) inputRefs.current[i + 1]?.focus()
          }}
        />
      ))}
    </div>
  )
}

function HeroStage() {
  return (
    <div className="hero-stage" aria-hidden="true">
      <div className="hero-glow" />
      <div className="hero-ring ring-a" />
      <div className="hero-ring ring-b" />
      <div className="mock-chat-card">
        <div className="mock-head">
          <Avatar
            user={{
              name: 'Anna Kowalska',
              avatarTheme: 'linear-gradient(135deg,#ff9a6c,#ff5f7e)',
              presence: 'online',
            }}
            size={38}
            showStatus
          />
          <div>
            <strong>Anna Kowalska</strong>
            <span>online</span>
          </div>
          <div className="mock-head-actions">
            <span>
              <Phone size={15} />
            </span>
            <span>
              <Video size={15} />
            </span>
          </div>
        </div>
        <div className="mock-chat-body">
          <div className="mock-bubble in">Hej! Widziałeś już nowy ekran połączeń wideo? 🎥</div>
          <div className="mock-bubble out">
            Właśnie testuję. Wygląda świetnie!
            <span className="mock-read">
              <Check size={11} />
              <Check size={11} />
            </span>
          </div>
          <div className="mock-bubble in">To zrobimy dziś szybką rozmowę?</div>
          <div className="mock-typing">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="mock-composer">
          <span>Napisz wiadomość…</span>
          <span className="mock-send">
            <ArrowRight size={15} />
          </span>
        </div>
      </div>

      <div className="mock-call-card">
        <div className="mock-call-top">
          <span className="live-pill">
            <span className="live-dot" /> Połączenie wideo
          </span>
          <span className="mock-call-time">02:14</span>
        </div>
        <div className="mock-call-avatar">
          <span className="pulse p1" />
          <span className="pulse p2" />
          <Avatar
            user={{
              name: 'Jakub Wyl',
              avatarTheme: 'linear-gradient(135deg,#4db8ff,#3b5bff)',
            }}
            size={72}
          />
        </div>
        <div className="mock-call-name">Jakub Wyl</div>
        <div className="mock-call-controls">
          <span className="mock-ctrl">
            <Phone size={16} />
          </span>
          <span className="mock-ctrl">
            <Video size={16} />
          </span>
          <span className="mock-ctrl danger">
            <Phone size={16} />
          </span>
        </div>
      </div>

      <div className="floating-chip chip-notif">
        <span className="chip-icon">
          <Bell size={16} />
        </span>
        <span>
          <strong>Nowa wiadomość</strong>
          <small>Zespół Projektowy · teraz</small>
        </span>
      </div>
      <div className="floating-chip chip-verified">
        <span className="chip-icon green">
          <ShieldCheck size={16} />
        </span>
        <span>
          <strong>Konto zweryfikowane</strong>
          <small>E-mail lub telefon · potwierdzone</small>
        </span>
      </div>
    </div>
  )
}

export default function AuthScreen({
  onLogin,
  onRegisterStart,
  onVerifyRegistration,
  onResendCode,
  onResetRequest,
  onResetConfirm,
}) {
  const [mode, setMode] = useState('login')
  const [loginId, setLoginId] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [loginBusy, setLoginBusy] = useState(false)

  const [regMethod, setRegMethod] = useState('email')
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirm, setRegConfirm] = useState('')
  const [showRegPassword, setShowRegPassword] = useState(false)
  const [regConsent, setRegConsent] = useState(false)
  const [regErrors, setRegErrors] = useState({})
  const [regBusy, setRegBusy] = useState(false)

  const [pending, setPending] = useState(null)
  const [codeDigits, setCodeDigits] = useState(['', '', '', '', '', ''])
  const [codeError, setCodeError] = useState('')
  const [resendLeft, setResendLeft] = useState(30)
  const [resendBusy, setResendBusy] = useState(false)
  const [verifyBusy, setVerifyBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activatedUser, setActivatedUser] = useState(null)
  const inputRefs = useRef([])

  const [resetOpen, setResetOpen] = useState(false)
  const [resetStep, setResetStep] = useState('identify')
  const [resetIdentifier, setResetIdentifier] = useState('')
  const [resetAccount, setResetAccount] = useState(null)
  const [resetCodeInput, setResetCodeInput] = useState('')
  const [resetPassword, setResetPassword] = useState('')
  const [resetConfirm, setResetConfirm] = useState('')
  const [resetError, setResetError] = useState('')
  const [resetBusy, setResetBusy] = useState(false)

  const strength = useMemo(() => passwordScore(regPassword), [regPassword])

  useEffect(() => {
    if (mode !== 'verify' || resendLeft <= 0) return undefined
    const timer = setTimeout(() => setResendLeft((s) => Math.max(0, s - 1)), 1000)
    return () => clearTimeout(timer)
  }, [mode, resendLeft])

  const switchMode = (next) => {
    setMode(next)
    setLoginError('')
    setRegErrors({})
    setCodeError('')
  }

  const submitLogin = async (e) => {
    e?.preventDefault()
    const identifier = loginId
    const password = loginPassword
    if (!identifier.trim()) return setLoginError('Podaj adres e-mail lub numer telefonu.')
    if (!password) return setLoginError('Podaj hasło.')
    setLoginError('')
    setLoginBusy(true)
    const res = await onLogin(identifier, password)
    setLoginBusy(false)
    if (!res.ok) setLoginError(res.error)
  }

  const submitRegister = async (e) => {
    e.preventDefault()
    const errors = {}
    if (regName.trim().length < 3) errors.name = 'Podaj imię i nazwisko (min. 3 znaki).'
    if (regMethod === 'email') {
      const email = regEmail.trim().toLowerCase()
      if (!EMAIL_RE.test(email)) errors.email = 'Podaj poprawny adres e-mail.'
    } else {
      const digits = phoneDigits(regPhone)
      if (digits.length < 9) errors.phone = 'Podaj poprawny numer telefonu (min. 9 cyfr).'
    }
    const pwProblem = passwordProblem(regPassword)
    if (pwProblem) errors.password = pwProblem
    if (regConfirm !== regPassword) errors.confirm = 'Hasła nie są identyczne.'
    if (!regConsent) errors.consent = 'Zaakceptuj regulamin i politykę prywatności.'
    setRegErrors(errors)
    if (Object.keys(errors).length) return

    setRegBusy(true)
    const res = await onRegisterStart({
      name: regName.trim(),
      method: regMethod,
      email: regMethod === 'email' ? regEmail.trim().toLowerCase() : '',
      phone: regMethod === 'phone' ? regPhone.trim() : '',
      password: regPassword,
    })
    setRegBusy(false)
    if (!res.ok) {
      setRegErrors({ form: res.error })
      return
    }
    setPending({
      ...res.pending,
      name: regName.trim(),
      method: regMethod,
      email: regMethod === 'email' ? regEmail.trim().toLowerCase() : '',
      phone: regMethod === 'phone' ? regPhone.trim() : '',
      password: regPassword,
    })
    setCodeDigits(['', '', '', '', '', ''])
    setCodeError('')
    setResendLeft(30)
    setMode('verify')
    playTone('message')
  }

  const verifyCode = async (value) => {
    const entered = value ?? codeDigits.join('')
    if (!pending || verifyBusy) return
    if (entered.length !== 6) {
      setCodeError('Wpisz wszystkie 6 cyfr kodu.')
      return
    }
    setCodeError('')
    setVerifyBusy(true)
    const res = await onVerifyRegistration(pending.identifier, entered)
    setVerifyBusy(false)
    if (!res.ok) {
      setCodeError(res.error)
      setCodeDigits(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
      return
    }
    setActivatedUser(res.user)
    setMode('activated')
    playTone('connect')
  }

  const resendCode = async () => {
    if (!pending || resendLeft > 0 || resendBusy) return
    setResendBusy(true)
    const res = await onResendCode(pending.identifier)
    setResendBusy(false)
    if (!res.ok) {
      setCodeError(res.error)
      return
    }
    setPending((prev) => ({
      ...prev,
      ...res.pending,
      name: prev.name,
      password: prev.password,
      email: prev.email,
      phone: prev.phone,
    }))
    setCodeDigits(['', '', '', '', '', ''])
    setCodeError('')
    setResendLeft(30)
    inputRefs.current[0]?.focus()
  }

  const copyCode = async () => {
    if (!pending?.devCode) return
    try {
      await navigator.clipboard.writeText(pending.devCode)
    } catch {
      /* clipboard może być niedostępny */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const fillCode = () => {
    if (!pending?.devCode) return
    setCodeDigits(pending.devCode.split(''))
    setCodeError('')
    inputRefs.current[5]?.focus()
  }

  const openReset = () => {
    setResetOpen(true)
    setResetStep('identify')
    setResetIdentifier(loginId)
    setResetError('')
    setResetCodeInput('')
    setResetPassword('')
    setResetConfirm('')
    setResetAccount(null)
  }

  const submitResetIdentify = async (e) => {
    e.preventDefault()
    if (!resetIdentifier.trim()) {
      setResetError('Podaj adres e-mail lub numer telefonu.')
      return
    }
    setResetError('')
    setResetBusy(true)
    const res = await onResetRequest(resetIdentifier.trim())
    setResetBusy(false)
    if (!res.ok) {
      setResetError(res.error)
      return
    }
    setResetAccount(res)
    setResetStep('reset')
  }

  const submitResetPassword = async (e) => {
    e.preventDefault()
    if (!resetAccount) return
    if (resetCodeInput.trim().length !== 6) {
      setResetError('Wpisz 6-cyfrowy kod resetujący.')
      return
    }
    const problem = passwordProblem(resetPassword)
    if (problem) {
      setResetError(problem)
      return
    }
    if (resetPassword !== resetConfirm) {
      setResetError('Hasła nie są identyczne.')
      return
    }
    setResetError('')
    setResetBusy(true)
    const res = await onResetConfirm(resetAccount.resetId, resetCodeInput.trim(), resetPassword)
    setResetBusy(false)
    if (!res.ok) {
      setResetError(res.error)
      return
    }
    setResetStep('done')
    setLoginId(resetIdentifier.trim())
    setLoginPassword('')
  }

  const verifyTarget = pending?.targetMasked || (pending?.method === 'email' ? maskEmail(pending?.email) : maskPhone(pending?.phone))

  return (
    <div className="auth-shell">
      <aside className="auth-hero">
        <div className="auth-hero-top">
          <Logo size={38} subtitle />
          <span className="auth-secure-pill">
            <ShieldCheck size={14} /> Prywatność w standardzie
          </span>
        </div>
        <div className="auth-hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> Nowy wymiar komunikacji
          </span>
          <h1>
            Rozmowy, które są
            <br />
            <em>bliżej</em> ludzi.
          </h1>
          <p>
            Czat, połączenia głosowe i wideo w jednym miejscu. Bez zbędnych kroków, z pełną kontrolą nad tym, kto może Cię
            odwiedzić.
          </p>
          <ul className="hero-features">
            <li>
              <span>
                <MessageCircle size={16} />
              </span>{' '}
              Czaty prywatne i grupowe
            </li>
            <li>
              <span>
                <Video size={16} />
              </span>{' '}
              Rozmowy wideo HD
            </li>
            <li>
              <span>
                <PhoneCall size={16} />
              </span>{' '}
              Połączenia głosowe i powiadomienia
            </li>
          </ul>
        </div>
        <HeroStage />
        <div className="auth-hero-foot">
          <span>
            <ShieldCheck size={14} /> Potwierdzenie konta e-mail lub SMS
          </span>
          <span>© {new Date().getFullYear()} Orbit</span>
        </div>
      </aside>

      <main className="auth-panel">
        <div className="auth-mobile-brand">
          <Logo size={34} />
          <span className="auth-secure-pill">
            <ShieldCheck size={13} /> Bezpiecznie
          </span>
        </div>

        <div className="auth-card">
          {mode === 'login' && (
            <>
              <div className="auth-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="true" className="is-active" onClick={() => switchMode('login')}>
                  Zaloguj się
                </button>
                <button type="button" role="tab" aria-selected="false" onClick={() => switchMode('register')}>
                  Utwórz konto
                </button>
              </div>
              <header className="auth-head">
                <span className="auth-kicker">Witaj z powrotem</span>
                <h2>Zaloguj się do Orbit</h2>
                <p>Wróć do swoich rozmów, kontaktów i połączeń.</p>
              </header>

              {loginError && (
                <div className="form-alert error" role="alert">
                  <span>!</span> {loginError}
                </div>
              )}

              <form className="auth-form" onSubmit={submitLogin} noValidate>
                <label className="field">
                  <span className="field-label">E-mail lub numer telefonu</span>
                  <span className="field-control">
                    <AtSign size={17} />
                    <input
                      type="text"
                      autoComplete="username"
                      placeholder="np. twoj@email.pl"
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                    />
                  </span>
                </label>
                <label className="field">
                  <span className="field-label-row">
                    <span className="field-label">Hasło</span>
                    <button type="button" className="link-btn" onClick={openReset}>
                      Nie pamiętasz hasła?
                    </button>
                  </span>
                  <span className="field-control">
                    <Lock size={17} />
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Wpisz swoje hasło"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="field-action"
                      aria-label={showLoginPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
                      onClick={() => setShowLoginPassword((v) => !v)}
                    >
                      {showLoginPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </span>
                </label>
                <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loginBusy}>
                  {loginBusy ? 'Logowanie…' : 'Zaloguj się'}
                  <ArrowRight size={18} />
                </button>
              </form>

              <p className="demo-note">
                <ShieldCheck size={14} /> Nie masz jeszcze konta? Utwórz je w zakładce „Utwórz konto”. Potwierdzisz je kodem
                e-mail lub SMS.
              </p>
            </>
          )}

          {mode === 'register' && (
            <>
              <div className="auth-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="false" onClick={() => switchMode('login')}>
                  Zaloguj się
                </button>
                <button type="button" role="tab" aria-selected="true" className="is-active" onClick={() => switchMode('register')}>
                  Utwórz konto
                </button>
              </div>
              <header className="auth-head">
                <span className="auth-kicker">Dołącz do Orbit</span>
                <h2>Załóż swoje konto</h2>
                <p>Wybierz sposób potwierdzenia konta. Kod aktywacyjny wyślemy od razu.</p>
              </header>

              <div className="method-switch" role="tablist" aria-label="Metoda rejestracji">
                <button
                  type="button"
                  role="tab"
                  aria-selected={regMethod === 'email'}
                  className={cx(regMethod === 'email' && 'is-active')}
                  onClick={() => {
                    setRegMethod('email')
                    setRegErrors({})
                  }}
                >
                  <span className="method-icon">
                    <Mail size={18} />
                  </span>
                  <span>
                    <strong>E-mail</strong>
                    <small>Kod na skrzynkę</small>
                  </span>
                  {regMethod === 'email' && <Check size={16} className="method-check" />}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={regMethod === 'phone'}
                  className={cx(regMethod === 'phone' && 'is-active')}
                  onClick={() => {
                    setRegMethod('phone')
                    setRegErrors({})
                  }}
                >
                  <span className="method-icon">
                    <Smartphone size={18} />
                  </span>
                  <span>
                    <strong>Telefon</strong>
                    <small>Kod SMS</small>
                  </span>
                  {regMethod === 'phone' && <Check size={16} className="method-check" />}
                </button>
              </div>

              {regErrors.form && (
                <div className="form-alert error" role="alert">
                  <span>!</span> {regErrors.form}
                </div>
              )}

              <form className="auth-form compact" onSubmit={submitRegister} noValidate>
                <label className={cx('field', regErrors.name && 'has-error')}>
                  <span className="field-label">Imię i nazwisko</span>
                  <span className="field-control">
                    <User size={17} />
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="np. Ola Wiśniewska"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                    />
                  </span>
                  {regErrors.name && <span className="field-error">{regErrors.name}</span>}
                </label>

                {regMethod === 'email' ? (
                  <label className={cx('field', regErrors.email && 'has-error')}>
                    <span className="field-label">Adres e-mail</span>
                    <span className="field-control">
                      <Mail size={17} />
                      <input
                        type="email"
                        autoComplete="email"
                        placeholder="twoj@email.pl"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                      />
                    </span>
                    {regErrors.email && <span className="field-error">{regErrors.email}</span>}
                  </label>
                ) : (
                  <label className={cx('field', regErrors.phone && 'has-error')}>
                    <span className="field-label">Numer telefonu</span>
                    <span className="field-control">
                      <Phone size={17} />
                      <input
                        type="tel"
                        autoComplete="tel"
                        placeholder="+48 601 234 567"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                      />
                    </span>
                    {regErrors.phone && <span className="field-error">{regErrors.phone}</span>}
                  </label>
                )}

                <label className={cx('field', regErrors.password && 'has-error')}>
                  <span className="field-label">Hasło</span>
                  <span className="field-control">
                    <Lock size={17} />
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Min. 8 znaków, litera i cyfra"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="field-action"
                      aria-label={showRegPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
                      onClick={() => setShowRegPassword((v) => !v)}
                    >
                      {showRegPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </span>
                  {regPassword && (
                    <span className="strength">
                      <span className="strength-bars">
                        {[1, 2, 3, 4].map((n) => (
                          <i key={n} className={cx(n <= strength && 'on', n <= strength && `s${strength}`)} />
                        ))}
                      </span>
                      <small>{['Bardzo słabe', 'Słabe', 'Dobre', 'Mocne', 'Bardzo mocne'][strength]}</small>
                    </span>
                  )}
                  {regErrors.password && <span className="field-error">{regErrors.password}</span>}
                </label>

                <label className={cx('field', regErrors.confirm && 'has-error')}>
                  <span className="field-label">Powtórz hasło</span>
                  <span className="field-control">
                    <KeyRound size={17} />
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Wpisz hasło ponownie"
                      value={regConfirm}
                      onChange={(e) => setRegConfirm(e.target.value)}
                    />
                  </span>
                  {regErrors.confirm && <span className="field-error">{regErrors.confirm}</span>}
                </label>

                <label className={cx('check-field', regErrors.consent && 'has-error')}>
                  <input type="checkbox" checked={regConsent} onChange={(e) => setRegConsent(e.target.checked)} />
                  <span className="custom-check">
                    <Check size={12} />
                  </span>
                  <span>
                    Akceptuję <u>regulamin</u> oraz <u>politykę prywatności</u> Orbit.
                  </span>
                </label>
                {regErrors.consent && <span className="field-error standalone">{regErrors.consent}</span>}

                <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={regBusy}>
                  {regBusy ? 'Wysyłanie kodu…' : 'Wyślij kod i utwórz konto'}
                  <ArrowRight size={18} />
                </button>
              </form>
              <p className="form-footnote">
                <ShieldCheck size={14} /> Konto pozostanie nieaktywne do momentu potwierdzenia kodem e-mail lub SMS.
              </p>
            </>
          )}

          {mode === 'verify' && pending && (
            <>
              <button
                type="button"
                className="text-back"
                onClick={() => {
                  setMode('register')
                  setCodeError('')
                }}
              >
                <ArrowLeft size={16} /> Zmień dane rejestracji
              </button>
              <header className="auth-head verify-head">
                <span className="verify-icon">{pending.method === 'email' ? <Mail size={26} /> : <Smartphone size={26} />}</span>
                <span className="auth-kicker">Weryfikacja konta</span>
                <h2>Potwierdź swoją tożsamość</h2>
                <p>
                  {pending.devCode
                    ? 'Wpisz 6-cyfrowy kod weryfikacyjny dla '
                    : `Wysłaliśmy 6-cyfrowy kod ${pending.method === 'email' ? 'na adres' : 'SMS na numer'} `}
                  <strong>{verifyTarget}</strong>.
                </p>
              </header>

              {pending.devCode && (
                <div className="demo-code-panel">
                  <div>
                    <span className="demo-code-label">
                      <KeyRound size={14} /> Kod weryfikacyjny
                    </span>
                    <strong className="demo-code">
                      {pending.devCode.slice(0, 3)} {pending.devCode.slice(3)}
                    </strong>
                    <small>
                      {pending.method === 'email'
                        ? 'Wysyłka e-mail nie jest skonfigurowana w tym środowisku, dlatego kod jest dostępny tutaj. Po podłączeniu bramki trafi na Twoją skrzynkę.'
                        : 'Wysyłka SMS nie jest skonfigurowana w tym środowisku, dlatego kod jest dostępny tutaj. Po podłączeniu bramki trafi na Twój telefon.'}
                    </small>
                  </div>
                  <div className="demo-code-actions">
                    <button type="button" className="btn btn-ghost btn-sm" onClick={copyCode}>
                      {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Skopiowano' : 'Kopiuj'}
                    </button>
                    <button type="button" className="btn btn-dark btn-sm" onClick={fillCode}>
                      Użyj kodu
                    </button>
                  </div>
                </div>
              )}

              <CodeInput
                digits={codeDigits}
                setDigits={(next) => {
                  setCodeDigits(next)
                  setCodeError('')
                }}
                inputRefs={inputRefs}
                onComplete={(full) => verifyCode(full)}
                error={codeError}
                disabled={verifyBusy}
              />
              {codeError && (
                <div className="form-alert error" role="alert">
                  <span>!</span> {codeError}
                </div>
              )}

              <button
                type="button"
                className="btn btn-primary btn-lg auth-submit"
                onClick={() => verifyCode()}
                disabled={verifyBusy || codeDigits.join('').length !== 6}
              >
                {verifyBusy ? 'Aktywowanie konta…' : 'Potwierdź i aktywuj konto'}
                <ShieldCheck size={18} />
              </button>

              <div className="resend-row">
                <span>Nie otrzymałeś kodu?</span>
                <button type="button" className="link-btn" onClick={resendCode} disabled={resendLeft > 0 || resendBusy}>
                  <RefreshCw size={14} /> {resendLeft > 0 ? `Wyślij ponownie za ${resendLeft} s` : resendBusy ? 'Wysyłanie…' : 'Wyślij kod ponownie'}
                </button>
              </div>
              <p className="form-footnote centered">Konto pozostanie nieaktywne do momentu poprawnego wpisania kodu.</p>
            </>
          )}

          {mode === 'activated' && activatedUser && (
            <div className="activated-panel">
              <div className="activated-visual">
                <span className="activated-ring r1" />
                <span className="activated-ring r2" />
                <span className="activated-check">
                  <CheckCircle2 size={42} />
                </span>
                <i className="confetti c1" />
                <i className="confetti c2" />
                <i className="confetti c3" />
                <i className="confetti c4" />
                <i className="confetti c5" />
                <i className="confetti c6" />
              </div>
              <span className="auth-kicker">Wszystko gotowe</span>
              <h2>Konto zostało aktywowane!</h2>
              <p className="activated-copy">
                Witaj w Orbit, <strong>{activatedUser.name.split(' ')[0]}</strong>!{' '}
                {pending?.method === 'phone' ? 'Twój numer telefonu został potwierdzony' : 'Twój adres e-mail został potwierdzony'},
                a konto jest w pełni aktywne.
              </p>
              <div className="activated-summary">
                <div>
                  <span>Konto</span>
                  <strong>{activatedUser.name}</strong>
                </div>
                <div>
                  <span>Metoda</span>
                  <strong>{pending?.method === 'phone' ? 'Telefon (SMS)' : 'E-mail'}</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong className="status-ok">
                    <Check size={14} /> Aktywne
                  </strong>
                </div>
              </div>
              <div className="activated-features">
                <span>
                  <MessageCircle size={15} /> Czaty i grupy
                </span>
                <span>
                  <Video size={15} /> Wideo i połączenia
                </span>
                <span>
                  <Bell size={15} /> Powiadomienia
                </span>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-lg auth-submit"
                onClick={() => onLogin(activatedUser.email || activatedUser.phone, pending?.password || '')}
              >
                Otwórz Orbit <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>

        <footer className="auth-panel-foot">
          <span>
            <ShieldCheck size={13} /> Twoje dane są bezpieczne
          </span>
          <span>·</span>
          <span>Pomoc</span>
          <span>·</span>
          <span>Regulamin</span>
        </footer>
      </main>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Odzyskiwanie hasła"
        subtitle="Potwierdź konto kodem i ustaw nowe hasło."
        size="sm"
      >
        {resetStep === 'identify' && (
          <form className="auth-form compact" onSubmit={submitResetIdentify}>
            <label className="field">
              <span className="field-label">E-mail lub numer telefonu</span>
              <span className="field-control">
                <AtSign size={17} />
                <input
                  type="text"
                  placeholder="np. twoj@email.pl"
                  value={resetIdentifier}
                  onChange={(e) => setResetIdentifier(e.target.value)}
                  autoFocus
                />
              </span>
            </label>
            {resetError && (
              <div className="form-alert error">
                <span>!</span> {resetError}
              </div>
            )}
            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={resetBusy}>
              {resetBusy ? 'Wysyłanie kodu…' : 'Wyślij kod resetujący'} <ArrowRight size={17} />
            </button>
          </form>
        )}
        {resetStep === 'reset' && resetAccount && (
          <form className="auth-form compact" onSubmit={submitResetPassword}>
            {resetAccount.devCode && (
              <div className="demo-code-panel inline">
                <div>
                  <span className="demo-code-label">
                    <KeyRound size={14} /> Kod resetujący
                  </span>
                  <strong className="demo-code">
                    {resetAccount.devCode.slice(0, 3)} {resetAccount.devCode.slice(3)}
                  </strong>
                  <small>Wysyłka e-mail/SMS nie jest skonfigurowana w tym środowisku — kod jest dostępny tutaj.</small>
                </div>
              </div>
            )}
            <p className="form-footnote">
              Kod wysłano dla <strong>{resetAccount.targetMasked}</strong>.
            </p>
            <label className="field">
              <span className="field-label">Kod z wiadomości</span>
              <span className="field-control">
                <KeyRound size={17} />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="6 cyfr"
                  value={resetCodeInput}
                  onChange={(e) => setResetCodeInput(e.target.value.replace(/\D/g, ''))}
                  autoFocus
                />
              </span>
            </label>
            <label className="field">
              <span className="field-label">Nowe hasło</span>
              <span className="field-control">
                <Lock size={17} />
                <input
                  type="password"
                  placeholder="Min. 8 znaków, litera i cyfra"
                  value={resetPassword}
                  onChange={(e) => setResetPassword(e.target.value)}
                />
              </span>
            </label>
            <label className="field">
              <span className="field-label">Powtórz nowe hasło</span>
              <span className="field-control">
                <Lock size={17} />
                <input
                  type="password"
                  placeholder="Wpisz hasło ponownie"
                  value={resetConfirm}
                  onChange={(e) => setResetConfirm(e.target.value)}
                />
              </span>
            </label>
            {resetError && (
              <div className="form-alert error">
                <span>!</span> {resetError}
              </div>
            )}
            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={resetBusy}>
              {resetBusy ? 'Zapisywanie…' : 'Zmień hasło'} <Check size={17} />
            </button>
          </form>
        )}
        {resetStep === 'done' && (
          <div className="reset-done">
            <span className="verify-icon success">
              <CheckCircle2 size={28} />
            </span>
            <h3>Hasło zostało zmienione</h3>
            <p>Możesz teraz zalogować się do swojego konta nowym hasłem.</p>
            <button type="button" className="btn btn-primary btn-lg auth-submit" onClick={() => setResetOpen(false)}>
              Wróć do logowania
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}
