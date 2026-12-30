import { useCallback, useEffect, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Mail,
  RefreshCw,
  Save,
  Send,
  ShieldCheck,
  Smartphone,
  Trash2,
} from 'lucide-react'

function sourceLabel(source) {
  if (source === 'panel') return 'Panel administratora'
  if (source === 'env') return 'Zmienne środowiskowe'
  return 'Brak konfiguracji'
}

function Feedback({ value }) {
  if (!value) return null
  return (
    <div className={`form-alert ${value.type}`} role={value.type === 'error' ? 'alert' : 'status'}>
      <span>{value.type === 'error' ? '!' : '✓'}</span>
      <div>{value.text}</div>
    </div>
  )
}

function ChannelStatus({ configured, source }) {
  return (
    <div className="integration-status">
      <span className={`integration-state ${configured ? 'is-on' : 'is-off'}`}>
        {configured ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
        {configured ? 'Kanał aktywny' : 'Kanał nieaktywny'}
      </span>
      <span className="integration-source">Źródło: {sourceLabel(source)}</span>
    </div>
  )
}

export default function AdminIntegrations({ onLoad, onSave, onTest, onToast }) {
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [info, setInfo] = useState(null)

  const [emailKey, setEmailKey] = useState('')
  const [emailFrom, setEmailFrom] = useState('')
  const [showEmailKey, setShowEmailKey] = useState(false)
  const [emailSaving, setEmailSaving] = useState(false)
  const [emailClearing, setEmailClearing] = useState(false)
  const [emailTestTo, setEmailTestTo] = useState('')
  const [emailTesting, setEmailTesting] = useState(false)
  const [emailFeedback, setEmailFeedback] = useState(null)

  const [smsSid, setSmsSid] = useState('')
  const [smsToken, setSmsToken] = useState('')
  const [smsFrom, setSmsFrom] = useState('')
  const [showSmsToken, setShowSmsToken] = useState(false)
  const [smsSaving, setSmsSaving] = useState(false)
  const [smsClearing, setSmsClearing] = useState(false)
  const [smsTestTo, setSmsTestTo] = useState('')
  const [smsTesting, setSmsTesting] = useState(false)
  const [smsFeedback, setSmsFeedback] = useState(null)

  const applyLoaded = useCallback((data) => {
    setInfo(data)
    setEmailFrom(data?.email?.fromStored ? data.email.from || '' : '')
    setSmsSid(data?.sms?.accountSidStored ? data.sms.accountSid || '' : '')
    setSmsFrom(data?.sms?.fromStored ? data.sms.from || '' : '')
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    const result = await onLoad()
    if (result.ok) {
      applyLoaded(result.integrations)
    } else {
      setLoadError(result.error || 'Nie udało się pobrać konfiguracji.')
    }
    setLoading(false)
  }, [onLoad, applyLoaded])

  useEffect(() => {
    load()
  }, [load])

  const saveEmail = async (event) => {
    event.preventDefault()
    const patch = {}
    if (emailKey.trim()) patch.apiKey = emailKey.trim()
    if (emailFrom.trim()) patch.from = emailFrom.trim()
    if (!Object.keys(patch).length) {
      setEmailFeedback({ type: 'error', text: 'Wpisz klucz API Resend lub adres nadawcy, aby zapisać zmiany.' })
      return
    }
    setEmailSaving(true)
    setEmailFeedback(null)
    const result = await onSave({ email: patch })
    setEmailSaving(false)
    if (!result.ok) {
      setEmailFeedback({ type: 'error', text: result.error || 'Nie udało się zapisać konfiguracji e-maila.' })
      return
    }
    applyLoaded(result.integrations)
    setEmailKey('')
    setEmailFeedback({ type: 'success', text: result.message || 'Zapisano konfigurację e-maila.' })
    onToast({ type: 'success', title: 'Konfiguracja e-maila zapisana', body: result.message })
  }

  const clearEmail = async () => {
    setEmailClearing(true)
    setEmailFeedback(null)
    const result = await onSave({ email: { apiKey: null, from: null } })
    setEmailClearing(false)
    if (!result.ok) {
      setEmailFeedback({ type: 'error', text: result.error || 'Nie udało się usunąć konfiguracji e-maila.' })
      return
    }
    applyLoaded(result.integrations)
    setEmailKey('')
    setEmailFrom('')
    setEmailFeedback({
      type: 'success',
      text: result.integrations?.email?.source === 'env'
        ? 'Usunięto konfigurację z panelu. Kanał korzysta teraz ze zmiennych środowiskowych.'
        : 'Usunięto konfigurację e-maila z panelu.',
    })
    onToast({ type: 'success', title: 'Usunięto konfigurację e-maila', body: 'Zmiany zostały zapisane.' })
  }

  const testEmail = async (event) => {
    event.preventDefault()
    if (!emailTestTo.trim()) {
      setEmailFeedback({ type: 'error', text: 'Podaj adres e-mail, na który wysłać wiadomość testową.' })
      return
    }
    setEmailTesting(true)
    setEmailFeedback(null)
    const result = await onTest('email', emailTestTo.trim())
    setEmailTesting(false)
    if (!result.ok) {
      setEmailFeedback({ type: 'error', text: result.error || 'Nie udało się wysłać testowego e-maila.' })
      return
    }
    if (result.integrations) setInfo(result.integrations)
    setEmailFeedback({ type: 'success', text: result.message || 'Testowy e-mail został wysłany.' })
    onToast({ type: 'success', title: 'Testowy e-mail wysłany', body: result.message })
  }

  const saveSms = async (event) => {
    event.preventDefault()
    const patch = {}
    if (smsSid.trim()) patch.accountSid = smsSid.trim()
    if (smsToken.trim()) patch.authToken = smsToken.trim()
    if (smsFrom.trim()) patch.from = smsFrom.trim()
    if (!Object.keys(patch).length) {
      setSmsFeedback({ type: 'error', text: 'Uzupełnij dane Twilio, aby zapisać zmiany.' })
      return
    }
    setSmsSaving(true)
    setSmsFeedback(null)
    const result = await onSave({ sms: patch })
    setSmsSaving(false)
    if (!result.ok) {
      setSmsFeedback({ type: 'error', text: result.error || 'Nie udało się zapisać konfiguracji SMS.' })
      return
    }
    applyLoaded(result.integrations)
    setSmsToken('')
    setSmsFeedback({ type: 'success', text: result.message || 'Zapisano konfigurację SMS.' })
    onToast({ type: 'success', title: 'Konfiguracja SMS zapisana', body: result.message })
  }

  const clearSms = async () => {
    setSmsClearing(true)
    setSmsFeedback(null)
    const result = await onSave({ sms: { accountSid: null, authToken: null, from: null } })
    setSmsClearing(false)
    if (!result.ok) {
      setSmsFeedback({ type: 'error', text: result.error || 'Nie udało się usunąć konfiguracji SMS.' })
      return
    }
    applyLoaded(result.integrations)
    setSmsSid('')
    setSmsToken('')
    setSmsFrom('')
    setSmsFeedback({
      type: 'success',
      text: result.integrations?.sms?.source === 'env'
        ? 'Usunięto konfigurację z panelu. Kanał korzysta teraz ze zmiennych środowiskowych.'
        : 'Usunięto konfigurację SMS z panelu.',
    })
    onToast({ type: 'success', title: 'Usunięto konfigurację SMS', body: 'Zmiany zostały zapisane.' })
  }

  const testSms = async (event) => {
    event.preventDefault()
    if (!smsTestTo.trim()) {
      setSmsFeedback({ type: 'error', text: 'Podaj numer telefonu, na który wysłać testowego SMS-a.' })
      return
    }
    setSmsTesting(true)
    setSmsFeedback(null)
    const result = await onTest('sms', smsTestTo.trim())
    setSmsTesting(false)
    if (!result.ok) {
      setSmsFeedback({ type: 'error', text: result.error || 'Nie udało się wysłać testowego SMS-a.' })
      return
    }
    if (result.integrations) setInfo(result.integrations)
    setSmsFeedback({ type: 'success', text: result.message || 'Testowy SMS został wysłany.' })
    onToast({ type: 'success', title: 'Testowy SMS wysłany', body: result.message })
  }

  if (loading) {
    return (
      <div className="admin-section">
        <div className="admin-card integration-loading">
          <RefreshCw size={20} className="spin" />
          <span>Ładowanie konfiguracji e-mail i SMS…</span>
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="admin-section">
        <div className="admin-card integration-loading">
          <AlertTriangle size={20} />
          <span>{loadError}</span>
          <button type="button" className="btn btn-dark btn-sm" onClick={load}><RefreshCw size={15} /> Spróbuj ponownie</button>
        </div>
      </div>
    )
  }

  const email = info?.email || {}
  const sms = info?.sms || {}

  return (
    <div className="admin-section integrations-section">
      <div className="integration-intro">
        <div>
          <h2>Dostawcy e-mail i SMS</h2>
          <p>
            Skonfiguruj wysyłkę kodów weryfikacyjnych przy rejestracji oraz odzyskiwaniu hasła. Wartości zapisane
            w tym panelu mają pierwszeństwo przed zmiennymi środowiskowymi serwera.
          </p>
        </div>
        <button type="button" className="btn btn-dark btn-sm" onClick={load}><RefreshCw size={15} /> Odśwież</button>
      </div>

      <div className="integration-note">
        <ShieldCheck size={18} />
        <span>
          Klucze i tokeny są przechowywane wyłącznie po stronie serwera i nigdy nie wracają do przeglądarki w pełnej
          postaci — panel pokazuje jedynie zamaskowany podgląd. Kody weryfikacyjne są ważne 15 minut.
        </span>
      </div>

      <div className="integrations-grid">
        {/* ── E-mail (Resend) ─────────────────────────────────────────── */}
        <section className="admin-card integration-card">
          <div className="integration-card-head">
            <span className="integration-icon email"><Mail size={22} /></span>
            <div>
              <h3>E-mail — Resend</h3>
              <p>Wysyłka kodów weryfikacyjnych i linków resetowania hasła na adres e-mail.</p>
            </div>
          </div>

          <ChannelStatus configured={email.configured} source={email.source} />

          <div className="integration-current">
            <div>
              <span>Klucz API</span>
              <strong>{email.apiKeyHint || '—'}</strong>
            </div>
            <div>
              <span>Nadawca</span>
              <strong>{email.from || '—'}</strong>
            </div>
            <div>
              <span>Zapis w panelu</span>
              <strong>{email.hasPanelConfig ? 'Tak' : 'Nie'}</strong>
            </div>
          </div>

          <form className="integration-form" onSubmit={saveEmail}>
            <label className="field">
              <span className="field-label-row">
                <span className="field-label">Klucz API Resend</span>
                {email.apiKeyStored && <span className="integration-stored">Zapisany: {email.apiKeyHint}</span>}
              </span>
              <span className="field-control">
                <KeyRound size={16} />
                <input
                  type={showEmailKey ? 'text' : 'password'}
                  value={emailKey}
                  onChange={(event) => setEmailKey(event.target.value)}
                  placeholder={email.apiKeyStored ? 'Pozostaw puste, aby nie zmieniać klucza' : 're_…'}
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  className="field-action"
                  onClick={() => setShowEmailKey((value) => !value)}
                  aria-label={showEmailKey ? 'Ukryj klucz API' : 'Pokaż klucz API'}
                >
                  {showEmailKey ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </span>
            </label>

            <label className="field">
              <span className="field-label-row">
                <span className="field-label">Adres nadawcy</span>
                {email.fromStored && <span className="integration-stored">Zapisany w panelu</span>}
              </span>
              <span className="field-control">
                <Mail size={16} />
                <input
                  type="text"
                  value={emailFrom}
                  onChange={(event) => setEmailFrom(event.target.value)}
                  placeholder={email.fromStored ? email.from : 'Orbit <no-reply@twojadomena.pl>'}
                  autoComplete="off"
                  spellCheck={false}
                />
              </span>
            </label>

            <Feedback value={emailFeedback} />

            <div className="integration-actions">
              <button type="submit" className="btn btn-primary btn-sm" disabled={emailSaving}>
                {emailSaving ? <RefreshCw size={15} className="spin" /> : <Save size={15} />}
                {emailSaving ? 'Zapisywanie…' : 'Zapisz e-mail'}
              </button>
              {email.hasPanelConfig && (
                <button type="button" className="btn btn-danger-soft btn-sm" onClick={clearEmail} disabled={emailClearing}>
                  {emailClearing ? <RefreshCw size={15} className="spin" /> : <Trash2 size={15} />}
                  Usuń z panelu
                </button>
              )}
            </div>
          </form>

          <form className="integration-test" onSubmit={testEmail}>
            <span className="integration-test-title"><Send size={15} /> Wyślij testowego e-maila</span>
            <div className="integration-test-row">
              <span className="field-control">
                <Mail size={16} />
                <input
                  type="email"
                  value={emailTestTo}
                  onChange={(event) => setEmailTestTo(event.target.value)}
                  placeholder="twoj@adres.pl"
                  autoComplete="off"
                />
              </span>
              <button type="submit" className="btn btn-dark btn-sm" disabled={emailTesting || !email.configured}>
                {emailTesting ? <RefreshCw size={15} className="spin" /> : <Send size={15} />}
                {emailTesting ? 'Wysyłanie…' : 'Wyślij test'}
              </button>
            </div>
            {!email.configured && (
              <p className="integration-hint">Zapisz klucz API Resend, aby móc wysłać wiadomość testową.</p>
            )}
          </form>

          <div className="integration-guide">
            <h4><Info size={16} /> Jak skonfigurować e-mail (Resend)</h4>
            <ol>
              <li>
                Załóż konto na{' '}
                <a href="https://resend.com" target="_blank" rel="noreferrer">resend.com <ExternalLink size={12} /></a>.
              </li>
              <li>
                Dodaj i zweryfikuj domenę w sekcji <strong>Domains</strong> (dodaj rekordy DNS SPF/DKIM wskazane przez
                Resend). Bez zweryfikowanej domeny możesz wysyłać tylko z adresu <code>onboarding@resend.dev</code> na
                adres e-mail właściciela konta Resend.
              </li>
              <li>
                W sekcji <strong>API Keys</strong> kliknij <strong>Create API Key</strong>, wybierz uprawnienie{' '}
                <strong>Sending access</strong> i skopiuj klucz (jest widoczny tylko raz).
              </li>
              <li>Wklej klucz w polu „Klucz API Resend” powyżej.</li>
              <li>
                W polu „Adres nadawcy” wpisz np. <code>Orbit &lt;no-reply@twojadomena.pl&gt;</code> — domena musi być
                zweryfikowana w Resend.
              </li>
              <li>Kliknij „Zapisz e-mail”, a następnie wyślij testowego e-maila i sprawdź skrzynkę (także spam).</li>
            </ol>
            <p className="integration-env">
              Alternatywnie ustaw na serwerze zmienne środowiskowe: <code>RESEND_API_KEY</code> i opcjonalnie{' '}
              <code>MAIL_FROM</code>. Konfiguracja z panelu nadpisuje zmienne środowiskowe.
            </p>
          </div>
        </section>

        {/* ── SMS (Twilio) ────────────────────────────────────────────── */}
        <section className="admin-card integration-card">
          <div className="integration-card-head">
            <span className="integration-icon sms"><Smartphone size={22} /></span>
            <div>
              <h3>SMS — Twilio</h3>
              <p>Wysyłka kodów weryfikacyjnych SMS przy rejestracji numerem telefonu i resecie hasła.</p>
            </div>
          </div>

          <ChannelStatus configured={sms.configured} source={sms.source} />

          <div className="integration-current">
            <div>
              <span>Account SID</span>
              <strong>{sms.accountSid || '—'}</strong>
            </div>
            <div>
              <span>Auth Token</span>
              <strong>{sms.authTokenHint || '—'}</strong>
            </div>
            <div>
              <span>Numer / nadawca</span>
              <strong>{sms.from || '—'}</strong>
            </div>
          </div>

          <form className="integration-form" onSubmit={saveSms}>
            <label className="field">
              <span className="field-label-row">
                <span className="field-label">Account SID</span>
                {sms.accountSidStored && <span className="integration-stored">Zapisany w panelu</span>}
              </span>
              <span className="field-control">
                <KeyRound size={16} />
                <input
                  type="text"
                  value={smsSid}
                  onChange={(event) => setSmsSid(event.target.value)}
                  placeholder={sms.accountSidStored ? sms.accountSid : 'AC…'}
                  autoComplete="off"
                  spellCheck={false}
                />
              </span>
            </label>

            <label className="field">
              <span className="field-label-row">
                <span className="field-label">Auth Token</span>
                {sms.authTokenStored && <span className="integration-stored">Zapisany: {sms.authTokenHint}</span>}
              </span>
              <span className="field-control">
                <KeyRound size={16} />
                <input
                  type={showSmsToken ? 'text' : 'password'}
                  value={smsToken}
                  onChange={(event) => setSmsToken(event.target.value)}
                  placeholder={sms.authTokenStored ? 'Pozostaw puste, aby nie zmieniać tokenu' : 'Auth Token z konsoli Twilio'}
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  className="field-action"
                  onClick={() => setShowSmsToken((value) => !value)}
                  aria-label={showSmsToken ? 'Ukryj token' : 'Pokaż token'}
                >
                  {showSmsToken ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </span>
            </label>

            <label className="field">
              <span className="field-label-row">
                <span className="field-label">Numer nadawcy (E.164) lub nazwa nadawcy</span>
                {sms.fromStored && <span className="integration-stored">Zapisany w panelu</span>}
              </span>
              <span className="field-control">
                <Smartphone size={16} />
                <input
                  type="text"
                  value={smsFrom}
                  onChange={(event) => setSmsFrom(event.target.value)}
                  placeholder={sms.fromStored ? sms.from : '+14155550123'}
                  autoComplete="off"
                  spellCheck={false}
                />
              </span>
            </label>

            <Feedback value={smsFeedback} />

            <div className="integration-actions">
              <button type="submit" className="btn btn-primary btn-sm" disabled={smsSaving}>
                {smsSaving ? <RefreshCw size={15} className="spin" /> : <Save size={15} />}
                {smsSaving ? 'Zapisywanie…' : 'Zapisz SMS'}
              </button>
              {sms.hasPanelConfig && (
                <button type="button" className="btn btn-danger-soft btn-sm" onClick={clearSms} disabled={smsClearing}>
                  {smsClearing ? <RefreshCw size={15} className="spin" /> : <Trash2 size={15} />}
                  Usuń z panelu
                </button>
              )}
            </div>
          </form>

          <form className="integration-test" onSubmit={testSms}>
            <span className="integration-test-title"><Send size={15} /> Wyślij testowego SMS-a</span>
            <div className="integration-test-row">
              <span className="field-control">
                <Smartphone size={16} />
                <input
                  type="tel"
                  value={smsTestTo}
                  onChange={(event) => setSmsTestTo(event.target.value)}
                  placeholder="+48 600 000 000"
                  autoComplete="off"
                />
              </span>
              <button type="submit" className="btn btn-dark btn-sm" disabled={smsTesting || !sms.configured}>
                {smsTesting ? <RefreshCw size={15} className="spin" /> : <Send size={15} />}
                {smsTesting ? 'Wysyłanie…' : 'Wyślij test'}
              </button>
            </div>
            {!sms.configured && (
              <p className="integration-hint">Uzupełnij Account SID, Auth Token i numer nadawcy, aby wysłać testowego SMS-a.</p>
            )}
          </form>

          <div className="integration-guide">
            <h4><Info size={16} /> Jak skonfigurować SMS (Twilio)</h4>
            <ol>
              <li>
                Zaloguj się do{' '}
                <a href="https://console.twilio.com" target="_blank" rel="noreferrer">console.twilio.com <ExternalLink size={12} /></a>{' '}
                i skopiuj <strong>Account SID</strong> oraz <strong>Auth Token</strong> z sekcji <em>Account Info</em> na
                pulpicie.
              </li>
              <li>
                W sekcji <strong>Phone Numbers → Manage → Buy a number</strong> kup lub wybierz numer z obsługą SMS i
                skopiuj go w formacie E.164 (np. <code>+14155550123</code>). Możesz też użyć identyfikatora nadawcy
                alfanumerycznego (max 11 znaków, tylko wybrane kraje).
              </li>
              <li>Wpisz Account SID, Auth Token i numer nadawcy w pola powyżej.</li>
              <li>Kliknij „Zapisz SMS”, a następnie wyślij testowego SMS-a na swój numer telefonu.</li>
              <li>
                <strong>Ważne:</strong> na koncie trial Twilio możesz wysyłać SMS-y wyłącznie na numery dodane w{' '}
                <strong>Phone Numbers → Verified Caller IDs</strong>; po doładowaniu konta limit znika.
              </li>
            </ol>
            <p className="integration-env">
              Alternatywnie ustaw na serwerze zmienne środowiskowe: <code>TWILIO_ACCOUNT_SID</code>,{' '}
              <code>TWILIO_AUTH_TOKEN</code> i <code>TWILIO_FROM</code>. Konfiguracja z panelu nadpisuje zmienne
              środowiskowe.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
