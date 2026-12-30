import { useEffect, useRef, useState } from 'react'
import {
  Bell,
  Camera,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Monitor,
  Moon,
  Palette,
  Phone,
  Save,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Trash2,
  User,
  UserCog,
} from 'lucide-react'
import { Avatar, Toggle } from '../components/ui'
import {
  AVATAR_GRADIENTS,
  cx,
  formatFullDate,
  readFileAsDataUrl,
} from '../lib/utils'

const SECTIONS = [
  { id: 'profile', label: 'Profil', icon: User, hint: 'Zdjęcie, nazwa, opis' },
  { id: 'account', label: 'Konto i hasło', icon: Shield, hint: 'Bezpieczeństwo' },
  { id: 'notifications', label: 'Powiadomienia', icon: Bell, hint: 'Dźwięki i alerty' },
  { id: 'appearance', label: 'Wygląd i prywatność', icon: Palette, hint: 'Motyw, status' },
]

export default function SettingsView({
  currentUser,
  prefs,
  onUpdatePrefs,
  onUpdateProfile,
  onChangePassword,
  onSetBrowserNotifications,
  onLogout,
  onOpenAdmin,
  onToast,
}) {
  const [section, setSection] = useState('profile')
  const [name, setName] = useState(currentUser.name)
  const [about, setAbout] = useState(currentUser.about || '')
  const [phone, setPhone] = useState(currentUser.phone || '')
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl || null)
  const [avatarTheme, setAvatarTheme] = useState(currentUser.avatarTheme || AVATAR_GRADIENTS[5])
  const [avatarBusy, setAvatarBusy] = useState(false)
  const avatarInputRef = useRef(null)
  const [profileError, setProfileError] = useState('')

  const [curPass, setCurPass] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [passError, setPassError] = useState('')
  const [passBusy, setPassBusy] = useState(false)

  const isAdmin = currentUser.role === 'admin'
  const permission = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'

  useEffect(() => {
    setName(currentUser.name)
    setAbout(currentUser.about || '')
    setPhone(currentUser.phone || '')
    setAvatarUrl(currentUser.avatarUrl || null)
    setAvatarTheme(currentUser.avatarTheme || AVATAR_GRADIENTS[5])
  }, [currentUser.id])

  const pickAvatar = async (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      onToast({ type: 'error', title: 'To nie jest zdjęcie', body: 'Wybierz plik graficzny (JPG, PNG lub WebP).' })
      return
    }
    if (file.size > 850 * 1024) {
      onToast({ type: 'error', title: 'Zdjęcie jest za duże', body: 'Maksymalny rozmiar zdjęcia profilowego to 850 KB.' })
      return
    }
    setAvatarBusy(true)
    try {
      const dataUrl = await readFileAsDataUrl(file)
      setAvatarUrl(dataUrl)
    } catch {
      onToast({ type: 'error', title: 'Nie udało się wczytać zdjęcia', body: 'Spróbuj ponownie.' })
    }
    setAvatarBusy(false)
  }

  const saveProfile = async (e) => {
    e.preventDefault()
    if (name.trim().length < 3) {
      setProfileError('Imię i nazwisko musi mieć co najmniej 3 znaki.')
      return
    }
    setProfileError('')
    const res = await onUpdateProfile({
      name: name.trim(),
      about: about.trim(),
      phone: phone.trim(),
      avatarUrl,
      avatarTheme,
    })
    if (res && res.ok === false) {
      setProfileError(res.error || 'Nie udało się zapisać profilu.')
      return
    }
    onToast({ type: 'success', title: 'Profil zaktualizowany', body: 'Zmiany są już widoczne dla Twoich kontaktów.' })
  }

  const submitPassword = async (e) => {
    e.preventDefault()
    setPassError('')
    if (!curPass) return setPassError('Podaj aktualne hasło.')
    if (newPass.length < 8 || !/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(newPass) || !/\d/.test(newPass)) {
      return setPassError('Nowe hasło musi mieć min. 8 znaków oraz zawierać literę i cyfrę.')
    }
    if (newPass !== confirmPass) return setPassError('Nowe hasła nie są identyczne.')
    if (newPass === curPass) return setPassError('Nowe hasło musi różnić się od aktualnego.')
    setPassBusy(true)
    const res = await onChangePassword(curPass, newPass)
    setPassBusy(false)
    if (!res.ok) {
      setPassError(res.error)
      return
    }
    setCurPass('')
    setNewPass('')
    setConfirmPass('')
    onToast({ type: 'success', title: 'Hasło zmienione', body: 'Przy następnym logowaniu użyj nowego hasła.' })
  }

  const toggleBrowserNotifications = async (next) => {
    const res = await onSetBrowserNotifications(next)
    if (!res.ok) {
      onToast({ type: 'error', title: 'Powiadomienia niedostępne', body: res.error })
    } else if (next) {
      onToast({ type: 'success', title: 'Powiadomienia w przeglądarce włączone', body: 'Otrzymasz alert o nowej wiadomości i połączeniu, nawet gdy karta jest w tle.' })
    }
  }

  return (
    <div className="view-scroll settings-view">
      <header className="page-head">
        <div>
          <span className="side-kicker">Ustawienia</span>
          <h1>Twój Orbit, <em>po swojemu</em></h1>
          <p>Zarządzaj profilem, bezpieczeństwem konta, powiadomieniami i wyglądem aplikacji.</p>
        </div>
        <button type="button" className="btn btn-ghost logout-top" onClick={onLogout}><LogOut size={17} /> Wyloguj się</button>
      </header>

      <div className="settings-layout">
        <aside className="settings-nav">
          <div className="settings-me">
            <Avatar user={{ ...currentUser, avatarUrl, avatarTheme }} size={52} showStatus presence="online" />
            <div>
              <strong>{currentUser.name}</strong>
              <span>{currentUser.email || currentUser.phone}</span>
            </div>
          </div>
          {SECTIONS.map((s) => {
            const Icon = s.icon
            return (
              <button key={s.id} type="button" className={cx('settings-nav-item', section === s.id && 'is-active')} onClick={() => setSection(s.id)}>
                <span className="snav-icon"><Icon size={18} /></span>
                <span><strong>{s.label}</strong><small>{s.hint}</small></span>
                <ChevronRight size={16} />
              </button>
            )
          })}
          {isAdmin && (
            <button type="button" className="settings-admin-link" onClick={onOpenAdmin}>
              <ShieldCheck size={18} />
              <span><strong>Panel administratora</strong><small>Zarządzanie społecznością Orbit</small></span>
              <ChevronRight size={16} />
            </button>
          )}
        </aside>

        <div className="settings-content">
          {section === 'profile' && (
            <section className="settings-card">
              <div className="settings-card-head">
                <div>
                  <h2>Profil publiczny</h2>
                  <p>Te informacje widzą osoby, z którymi rozmawiasz.</p>
                </div>
                <span className="verified-chip"><ShieldCheck size={14} /> Konto zweryfikowane</span>
              </div>
              <form onSubmit={saveProfile} className="profile-form">
                <div className="avatar-editor">
                  <div className="avatar-preview-wrap">
                    <Avatar user={{ ...currentUser, name: name || currentUser.name, avatarUrl, avatarTheme }} size={108} />
                    <button type="button" className="avatar-cam" onClick={() => avatarInputRef.current?.click()} aria-label="Zmień zdjęcie profilowe">
                      <Camera size={17} />
                    </button>
                  </div>
                  <div className="avatar-editor-copy">
                    <strong>Zdjęcie profilowe</strong>
                    <p>JPG, PNG lub WebP do 850 KB. Bez zdjęcia użyjemy Twoich inicjałów.</p>
                    <div className="avatar-editor-actions">
                      <button type="button" className="btn btn-dark btn-sm" onClick={() => avatarInputRef.current?.click()} disabled={avatarBusy}>
                        <Camera size={15} /> {avatarBusy ? 'Wczytywanie…' : 'Wgraj zdjęcie'}
                      </button>
                      {avatarUrl && (
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAvatarUrl(null)}><Trash2 size={15} /> Usuń zdjęcie</button>
                      )}
                    </div>
                    <input ref={avatarInputRef} type="file" accept="image/*" hidden onChange={(e) => { pickAvatar(e.target.files?.[0]); e.target.value = '' }} />
                  </div>
                </div>

                <div className="gradient-picker">
                  <span className="field-label">Kolor awatara</span>
                  <div className="gradient-row">
                    {AVATAR_GRADIENTS.map((g, i) => (
                      <button
                        key={i}
                        type="button"
                        className={cx('gradient-dot', avatarTheme === g && 'is-active')}
                        style={{ background: g }}
                        onClick={() => setAvatarTheme(g)}
                        aria-label={`Wybierz gradient ${i + 1}`}
                      >
                        {avatarTheme === g && <Check size={15} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-grid-2">
                  <label className="field">
                    <span className="field-label">Imię i nazwisko</span>
                    <span className="field-control"><User size={17} /><input type="text" value={name} onChange={(e) => setName(e.target.value)} /></span>
                  </label>
                  <label className="field">
                    <span className="field-label">Numer telefonu</span>
                    <span className="field-control"><Phone size={17} /><input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Dodaj numer telefonu" /></span>
                  </label>
                </div>
                <label className="field">
                  <span className="field-label">O sobie</span>
                  <span className="field-control textarea-control"><textarea rows={3} maxLength={140} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Napisz coś o sobie…" /></span>
                  <span className="field-counter">{about.length}/140</span>
                </label>
                <label className="field">
                  <span className="field-label">Adres e-mail</span>
                  <span className="field-control is-disabled"><Mail size={17} /><input type="email" value={currentUser.email || 'Nie przypisano e-maila'} disabled /></span>
                  <span className="field-hint">Adres e-mail służy do logowania i potwierdzenia konta.</span>
                </label>
                {profileError && <div className="form-alert error"><span>!</span> {profileError}</div>}
                <div className="settings-actions">
                  <button type="submit" className="btn btn-primary"><Save size={17} /> Zapisz zmiany</button>
                </div>
              </form>
            </section>
          )}

          {section === 'account' && (
            <>
              <section className="settings-card">
                <div className="settings-card-head">
                  <div>
                    <h2>Konto i weryfikacja</h2>
                    <p>Szczegóły Twojego konta Orbit.</p>
                  </div>
                  {isAdmin && <span className="verified-chip admin"><ShieldCheck size={14} /> Administrator</span>}
                </div>
                <div className="account-grid">
                  <div className="account-item"><span>Imię i nazwisko</span><strong>{currentUser.name}</strong></div>
                  <div className="account-item"><span>E-mail</span><strong>{currentUser.email || '—'}</strong></div>
                  <div className="account-item"><span>Telefon</span><strong>{currentUser.phone || '—'}</strong></div>
                  <div className="account-item"><span>Metoda potwierdzenia</span><strong>{currentUser.verifyMethod === 'phone' ? 'Kod SMS' : 'Link / kod e-mail'}</strong></div>
                  <div className="account-item"><span>Status konta</span><strong className="ok"><Check size={14} /> Aktywne i zweryfikowane</strong></div>
                  <div className="account-item"><span>W Orbit od</span><strong>{formatFullDate(currentUser.createdAt)}</strong></div>
                </div>
                {isAdmin && (
                  <div className="admin-access-note">
                    <ShieldCheck size={20} />
                    <div>
                      <strong>Uprawnienia administratora</strong>
                      <p>Masz uprawnienia administratora. Możesz przeglądać wiadomości, historię czatów, kontakty, połączenia i zgłoszenia.</p>
                    </div>
                    <button type="button" className="btn btn-dark btn-sm" onClick={onOpenAdmin}>Otwórz panel <ChevronRight size={15} /></button>
                  </div>
                )}
              </section>

              <section className="settings-card">
                <div className="settings-card-head">
                  <div>
                    <h2>Zmień hasło</h2>
                    <p>Użyj co najmniej 8 znaków, w tym litery i cyfry.</p>
                  </div>
                  <span className="card-icon"><KeyRound size={20} /></span>
                </div>
                <form onSubmit={submitPassword} className="password-form">
                  <label className="field">
                    <span className="field-label">Aktualne hasło</span>
                    <span className="field-control">
                      <Lock size={17} />
                      <input type={showPass ? 'text' : 'password'} value={curPass} onChange={(e) => setCurPass(e.target.value)} autoComplete="current-password" placeholder="Wpisz aktualne hasło" />
                      <button type="button" className="field-action" onClick={() => setShowPass((v) => !v)} aria-label={showPass ? 'Ukryj hasła' : 'Pokaż hasła'}>{showPass ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                    </span>
                  </label>
                  <div className="form-grid-2">
                    <label className="field">
                      <span className="field-label">Nowe hasło</span>
                      <span className="field-control"><Lock size={17} /><input type={showPass ? 'text' : 'password'} value={newPass} onChange={(e) => setNewPass(e.target.value)} autoComplete="new-password" placeholder="Min. 8 znaków" /></span>
                    </label>
                    <label className="field">
                      <span className="field-label">Powtórz nowe hasło</span>
                      <span className="field-control"><Lock size={17} /><input type={showPass ? 'text' : 'password'} value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} autoComplete="new-password" placeholder="Wpisz ponownie" /></span>
                    </label>
                  </div>
                  {passError && <div className="form-alert error"><span>!</span> {passError}</div>}
                  <div className="settings-actions">
                    <button type="submit" className="btn btn-primary" disabled={passBusy}><KeyRound size={17} /> {passBusy ? 'Zmieniam…' : 'Zmień hasło'}</button>
                  </div>
                </form>
              </section>

              <section className="settings-card danger-zone">
                <div>
                  <h2>Sesja na tym urządzeniu</h2>
                  <p>Wylogowanie zakończy dostęp do Orbit na tej przeglądarce. Twoje dane pozostaną zapisane.</p>
                </div>
                <button type="button" className="btn btn-danger-soft" onClick={onLogout}><LogOut size={17} /> Wyloguj się</button>
              </section>
            </>
          )}

          {section === 'notifications' && (
            <>
              <section className="settings-card">
                <div className="settings-card-head">
                  <div>
                    <h2>Powiadomienia</h2>
                    <p>Wybierz, w jaki sposób Orbit ma Ci przypominać o nowych wiadomościach i połączeniach.</p>
                  </div>
                  <span className="card-icon"><Bell size={20} /></span>
                </div>
                <div className="setting-rows">
                  <Toggle
                    label="Dźwięki w aplikacji"
                    hint="Krótki dźwięk przy nowej wiadomości, połączeniu przychodzącym i zakończeniu rozmowy."
                    checked={prefs.soundEnabled}
                    onChange={(v) => { onUpdatePrefs({ soundEnabled: v }); if (v) onToast({ type: 'info', title: 'Dźwięki włączone', body: 'Usłyszysz delikatny sygnał przy nowych zdarzeniach.' }) }}
                  />
                  <Toggle
                    label="Powiadomienia w przeglądarce"
                    hint={permission === 'denied' ? 'Zostały zablokowane w ustawieniach przeglądarki. Odblokuj je w ustawieniach witryny.' : 'Alert systemowy o nowej wiadomości i połączeniu przychodzącym, gdy karta jest w tle.'}
                    checked={prefs.desktopNotifications && permission === 'granted'}
                    onChange={toggleBrowserNotifications}
                    disabled={permission === 'denied' || permission === 'unsupported'}
                  />
                </div>
                <div className="notif-info-grid">
                  <div><span className="notif-ic lime"><Bell size={18} /></span><strong>Dzwonek w aplikacji</strong><p>Każda nowa wiadomość, nieodebrane połączenie i zgłoszenie trafia do centrum powiadomień.</p></div>
                  <div><span className="notif-ic teal"><Smartphone size={18} /></span><strong>Połączenia przychodzące</strong><p>Przy aktywnym połączeniu zobaczysz pełnoekranowe powiadomienie z opcjami odebrania i odrzucenia.</p></div>
                  <div><span className="notif-ic violet"><Monitor size={18} /></span><strong>Status uprawnień</strong><p>Przeglądarka: <b>{permission === 'granted' ? 'powiadomienia dozwolone' : permission === 'denied' ? 'zablokowane' : permission === 'default' ? 'jeszcze nie pytano' : 'nieobsługiwane'}</b>.</p></div>
                </div>
              </section>
            </>
          )}

          {section === 'appearance' && (
            <>
              <section className="settings-card">
                <div className="settings-card-head">
                  <div>
                    <h2>Wygląd</h2>
                    <p>Dopasuj nastrój aplikacji. Motyw zapisuje się na tym urządzeniu.</p>
                  </div>
                  <span className="card-icon"><Palette size={20} /></span>
                </div>
                <div className="theme-picker">
                  <button type="button" className={cx('theme-option dark', prefs.theme === 'dark' && 'is-active')} onClick={() => onUpdatePrefs({ theme: 'dark' })}>
                    <span className="theme-preview dark-preview">
                      <i className="tp-rail" /><i className="tp-list" /><i className="tp-chat"><b /><b /></i>
                    </span>
                    <span className="theme-copy"><span><Moon size={16} /><strong>Ciemny</strong></span><small>Głęboka grafitowa przestrzeń i limonkowy akcent</small></span>
                    <span className="theme-check">{prefs.theme === 'dark' && <Check size={14} />}</span>
                  </button>
                  <button type="button" className={cx('theme-option light', prefs.theme === 'light' && 'is-active')} onClick={() => onUpdatePrefs({ theme: 'light' })}>
                    <span className="theme-preview light-preview">
                      <i className="tp-rail" /><i className="tp-list" /><i className="tp-chat"><b /><b /></i>
                    </span>
                    <span className="theme-copy"><span><Sun size={16} /><strong>Jasny</strong></span><small>Jasny, ciepły widok do pracy w ciągu dnia</small></span>
                    <span className="theme-check">{prefs.theme === 'light' && <Check size={14} />}</span>
                  </button>
                </div>
              </section>

              <section className="settings-card">
                <div className="settings-card-head">
                  <div>
                    <h2>Prywatność</h2>
                    <p>Kontroluj, co widzą inne osoby i jak chronione są Twoje rozmowy.</p>
                  </div>
                  <span className="card-icon"><ShieldCheck size={20} /></span>
                </div>
                <div className="setting-rows">
                  <Toggle
                    label="Pokazuj mój status online"
                    hint="Gdy wyłączysz, kontakty zobaczą „offline” zamiast Twojego ostatniego czasu aktywności."
                    checked={currentUser.showOnline !== false}
                    onChange={(v) => { onUpdateProfile({ showOnline: v }); onToast({ type: 'success', title: v ? 'Status online widoczny' : 'Status online ukryty', body: v ? 'Kontakty widzą, kiedy jesteś dostępny.' : 'Inni widzą Cię teraz jako offline.' }) }}
                  />
                </div>
                <div className="privacy-notes">
                  <div><span><Lock size={16} /></span><div><strong>Rozmowy chronione</strong><p>Wiadomości w Orbit są przypisane do Twojego konta i widoczne tylko dla uczestników rozmowy oraz administratora systemu.</p></div></div>
                  <div><span><ShieldCheck size={16} /></span><div><strong>Weryfikacja konta</strong><p>Nowe konta wymagają potwierdzenia adresu e-mail lub numeru telefonu kodem jednorazowym.</p></div></div>
                  <div><span><UserCog size={16} /></span><div><strong>Administrator</strong><p>Panel administracyjny jest dostępny wyłącznie dla uprawnionych kont. Pozostali użytkownicy nie widzą tej funkcji ani danych innych osób.</p></div></div>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
