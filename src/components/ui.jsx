import { useEffect, useId } from 'react'
import { Bookmark, X } from 'lucide-react'
import { cx, initials } from '../lib/utils'

export function Logo({ size = 34, withText = true, subtitle = false }) {
  return (
    <span className="brand-lockup" style={{ '--logo-size': `${size}px` }}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect width="64" height="64" rx="19" fill="currentColor" className="brand-mark-bg" />
          <circle cx="32" cy="32" r="14.5" fill="none" stroke="var(--brand-lime)" strokeWidth="6" />
          <circle cx="47" cy="18" r="5.5" fill="var(--brand-coral)" />
        </svg>
      </span>
      {withText && (
        <span className="brand-text">
          <span className="brand-name">Orbit</span>
          {subtitle && <span className="brand-tagline">rozmowy bliżej ludzi</span>}
        </span>
      )}
    </span>
  )
}

export function Avatar({ user, size = 44, showStatus = false, className = '', ring = false }) {
  if (!user) return null
  const label = initials(user.name)
  const isSaved = user.kind === 'saved'
  const isBrand = user.kind === 'brand'
  const status = user.status === 'blocked' ? 'blocked' : showStatus ? (user.presence || 'offline') : null
  return (
    <span
      className={cx('avatar', ring && 'avatar-ring', className)}
      style={{
        '--avatar-size': `${size}px`,
        background: user.avatarTheme || 'linear-gradient(135deg,#7c8cff,#a05cff)',
        fontSize: `${Math.max(10, Math.round(size * (label.length > 1 ? 0.33 : 0.4)))}px`,
      }}
      title={user.name}
    >
      {user.avatarUrl ? (
        <img src={user.avatarUrl} alt="" className="avatar-img" />
      ) : isSaved ? (
        <Bookmark size={Math.round(size * 0.44)} strokeWidth={2.2} />
      ) : isBrand ? (
        <svg viewBox="0 0 64 64" width={Math.round(size * 0.7)} height={Math.round(size * 0.7)} aria-hidden="true">
          <circle cx="32" cy="32" r="16" fill="none" stroke="#0c0e13" strokeWidth="6" />
          <circle cx="47" cy="18" r="5.5" fill="#ff7a59" />
        </svg>
      ) : (
        <span aria-hidden="true">{label}</span>
      )}
      {status && <span className={cx('presence-dot', `presence-${status}`)} aria-hidden="true" />}
    </span>
  )
}

export function Toggle({ checked, onChange, label, hint, disabled = false }) {
  const id = useId()
  return (
    <div className={cx('toggle-row', disabled && 'is-disabled')}>
      <div className="toggle-copy">
        {label && (
          <label htmlFor={id} className="toggle-label">
            {label}
          </label>
        )}
        {hint && <span className="toggle-hint">{hint}</span>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={cx('switch', checked && 'is-on')}
        onClick={() => onChange(!checked)}
      >
        <span className="switch-thumb" />
      </button>
    </div>
  )
}

export function Modal({ open, onClose, title, subtitle, children, footer, size = 'md', className = '' }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <section className={cx('modal-card', `modal-${size}`, className)} role="dialog" aria-modal="true" aria-label={title}>
        <header className="modal-head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {onClose && (
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Zamknij">
              <X size={19} />
            </button>
          )}
        </header>
        <div className="modal-body">{children}</div>
        {footer && <footer className="modal-foot">{footer}</footer>}
      </section>
    </div>
  )
}

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <span className="empty-icon">
          <Icon size={26} />
        </span>
      )}
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action}
    </div>
  )
}

export function Badge({ children, tone = 'neutral', className = '' }) {
  return <span className={cx('badge', `badge-${tone}`, className)}>{children}</span>
}
