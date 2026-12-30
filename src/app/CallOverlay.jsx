import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Lock,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Phone,
  PhoneOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { Avatar, Logo } from '../components/ui'
import { cx, formatDuration, playTone } from '../lib/utils'

export default function CallOverlay({ call, conversation, users, currentUser, soundEnabled, onFinish }) {
  const isIncoming = call.direction === 'incoming'
  const [phase, setPhase] = useState(isIncoming ? 'incoming' : 'outgoing')
  const [connectedAt, setConnectedAt] = useState(null)
  const [seconds, setSeconds] = useState(0)
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)
  const [speakerOn, setSpeakerOn] = useState(true)
  const [minimized, setMinimized] = useState(false)
  const [hasVideo, setHasVideo] = useState(false)
  const [mediaError, setMediaError] = useState('')

  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const finishingRef = useRef(false)
  const connectedRef = useRef(false)
  const connectedAtRef = useRef(null)

  const isVideo = call.type === 'video'

  const peer = (() => {
    if (conversation?.type === 'group') {
      return {
        name: conversation.name,
        avatarTheme: conversation.avatarTheme || 'linear-gradient(135deg,#7c8cff,#a05cff)',
      }
    }
    const peerId = isIncoming ? call.fromUserId : conversation?.participantIds?.find((id) => id !== currentUser.id)
    const user = users.find((u) => u.id === peerId)
    if (user?.id === 'u_orbit') return { ...user, kind: 'brand' }
    return user || { name: 'Rozmówca', avatarTheme: 'linear-gradient(135deg,#7c8cff,#a05cff)' }
  })()

  const stopMedia = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
  }, [])

  const finish = useCallback((status) => {
    if (finishingRef.current) return
    finishingRef.current = true
    const duration = connectedRef.current && connectedAtRef.current ? Math.max(0, Math.floor((Date.now() - connectedAtRef.current) / 1000)) : 0
    stopMedia()
    onFinish({ status, duration: status === 'answered' ? duration : 0 })
  }, [onFinish, stopMedia])

  const requestMedia = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMediaError('Brak dostępu do kamery w tej przeglądarce — tryb demo z awatarem.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: isVideo ? { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } : false,
      })
      if (finishingRef.current) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }
      streamRef.current = stream
      const videoTrack = stream.getVideoTracks()[0]
      stream.getAudioTracks().forEach((t) => { t.enabled = micOn })
      if (videoTrack) {
        videoTrack.enabled = camOn
        setHasVideo(true)
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play?.().catch(() => {})
        }
      }
    } catch {
      setMediaError('Brak dostępu do kamery i mikrofonu — używamy awatara.')
    }
  }, [isVideo, micOn, camOn])

  const connect = useCallback(() => {
    if (connectedRef.current || finishingRef.current) return
    connectedRef.current = true
    const now = Date.now()
    connectedAtRef.current = now
    setConnectedAt(now)
    setPhase('active')
    playTone('connect', soundEnabled)
    requestMedia()
  }, [requestMedia, soundEnabled])

  // Automatyczne połączenie dla połączeń wychodzących
  useEffect(() => {
    if (isIncoming) return undefined
    playTone('ring', soundEnabled)
    const timer = setTimeout(connect, 2300)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Dzwonek i automatyczne nieodebrane dla połączeń przychodzących
  useEffect(() => {
    if (!isIncoming) return undefined
    playTone('ring', soundEnabled)
    const ring = setInterval(() => playTone('ring', soundEnabled), 3600)
    const missedTimer = setTimeout(() => finish('missed'), 28000)
    return () => {
      clearInterval(ring)
      clearTimeout(missedTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Licznik czasu rozmowy
  useEffect(() => {
    if (phase !== 'active' || !connectedAt) return undefined
    setSeconds(0)
    const timer = setInterval(() => {
      setSeconds(Math.floor((Date.now() - connectedAt) / 1000))
    }, 500)
    return () => clearInterval(timer)
  }, [phase, connectedAt])

  // Sprzątanie tracków przy zamknięciu
  useEffect(() => () => stopMedia(), [stopMedia])

  // Przypięcie strumienia wideo po zmianie widoku (np. po rozwinięciu)
  useEffect(() => {
    if (videoRef.current && streamRef.current && isVideo) {
      if (videoRef.current.srcObject !== streamRef.current) videoRef.current.srcObject = streamRef.current
      videoRef.current.play?.().catch(() => {})
    }
  }, [hasVideo, minimized, isVideo, phase])

  const accept = () => {
    playTone('connect', soundEnabled)
    connectedRef.current = true
    const now = Date.now()
    connectedAtRef.current = now
    setConnectedAt(now)
    setPhase('active')
    requestMedia()
  }

  const decline = () => finish('declined')

  const toggleMic = () => {
    setMicOn((v) => {
      const next = !v
      streamRef.current?.getAudioTracks().forEach((t) => { t.enabled = next })
      return next
    })
  }

  const toggleCam = () => {
    setCamOn((v) => {
      const next = !v
      streamRef.current?.getVideoTracks().forEach((t) => { t.enabled = next })
      return next
    })
  }

  const statusLine =
    phase === 'incoming'
      ? 'Połączenie przychodzące'
      : phase === 'outgoing'
        ? 'Dzwonienie…'
        : isVideo
          ? 'Trwa rozmowa wideo'
          : 'Trwa połączenie głosowe'

  if (minimized) {
    return (
      <div className="call-mini-bar" role="status">
        <span className="mini-call-avatar">
          <Avatar user={peer} size={38} />
          {phase === 'active' && <i className="mini-live" />}
        </span>
        <div className="mini-call-copy">
          <strong>{peer.name}</strong>
          <small>{phase === 'active' ? formatDuration(seconds) : statusLine}</small>
        </div>
        {phase === 'incoming' ? (
          <>
            <button type="button" className="mini-call-btn decline" onClick={decline} aria-label="Odrzuć połączenie"><PhoneOff size={16} /></button>
            <button type="button" className="mini-call-btn accept" onClick={accept} aria-label="Odbierz połączenie"><Phone size={16} /></button>
          </>
        ) : (
          <button type="button" className="mini-call-btn end" onClick={() => finish(phase === 'outgoing' ? 'cancelled' : 'answered')} aria-label="Zakończ połączenie"><PhoneOff size={16} /></button>
        )}
        <button type="button" className="mini-call-btn ghost" onClick={() => setMinimized(false)} aria-label="Rozwiń połączenie"><Maximize2 size={16} /></button>
      </div>
    )
  }

  return (
    <div className={cx('call-overlay', `call-${phase}`, isVideo && 'call-video')} role="dialog" aria-modal="true" aria-label={`${statusLine} — ${peer.name}`}>
      <div className="call-backdrop">
        <span className="call-orb orb-a" />
        <span className="call-orb orb-b" />
        <span className="call-orb orb-c" />
      </div>

      <header className="call-top">
        <Logo size={32} />
        <span className="call-secure"><Lock size={13} /> Połączenie szyfrowane end-to-end</span>
        <button type="button" className="call-minimize" onClick={() => setMinimized(true)}><Minimize2 size={17} /> Zwiń</button>
      </header>

      <main className="call-stage">
        <div className="call-remote">
          {phase === 'active' && isVideo ? (
            <div className="remote-video-stage">
              <div className="remote-video-noise" />
              <span className="remote-video-tag"><span className="live-dot" /> Podgląd rozmówcy · demo</span>
              <Avatar user={peer} size={136} ring />
              <div className="remote-wave" aria-hidden="true">
                {Array.from({ length: 34 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 9) * 0.08}s` }} />)}
              </div>
            </div>
          ) : (
            <div className="call-avatar-stage">
              {(phase === 'incoming' || phase === 'outgoing') && (
                <>
                  <span className="call-pulse p1" />
                  <span className="call-pulse p2" />
                  <span className="call-pulse p3" />
                </>
              )}
              <Avatar user={peer} size={148} ring />
              <span className={cx('call-type-badge', isVideo ? 'video' : 'voice')}>
                {isVideo ? <Video size={18} /> : <Phone size={18} />}
              </span>
            </div>
          )}

          <h1>{peer.name}</h1>
          <p className="call-status-line">
            {phase === 'active' && <span className="call-live-dot" />}
            {phase === 'incoming' ? `${isVideo ? 'Rozmowa wideo' : 'Połączenie głosowe'} · dzwoni do Ciebie` : statusLine}
          </p>
          {phase === 'active' && <div className="call-timer">{formatDuration(seconds)}</div>}
          {phase === 'outgoing' && (
            <div className="call-ring-dots" aria-hidden="true"><span /><span /><span /></div>
          )}
          {phase === 'incoming' && (
            <p className="call-incoming-hint">Odbierz, aby rozpocząć rozmowę, lub odrzuć połączenie.</p>
          )}
        </div>
      </main>

      {phase === 'active' && isVideo && (
        <div className={cx('local-pip', !camOn && 'is-off')}>
          {hasVideo && camOn ? (
            <video ref={videoRef} autoPlay muted playsInline />
          ) : (
            <div className="pip-placeholder">
              <Avatar user={currentUser} size={54} />
              <span>{camOn ? 'Kamera niedostępna' : 'Kamera wyłączona'}</span>
            </div>
          )}
          <span className="pip-label">Ty</span>
        </div>
      )}

      {mediaError && phase === 'active' && (
        <div className="call-media-note"><span className="demo-dot" /> Tryb demo: {mediaError}</div>
      )}

      <footer className="call-controls-wrap">
        {phase === 'incoming' && (
          <div className="call-controls incoming">
            <div className="call-control-item">
              <button type="button" className="call-ctrl decline" onClick={decline} aria-label="Odrzuć połączenie"><PhoneOff size={24} /></button>
              <span>Odrzuć</span>
            </div>
            <div className="call-control-item">
              <button type="button" className="call-ctrl accept" onClick={accept} aria-label="Odbierz połączenie">
                {isVideo ? <Video size={25} /> : <Phone size={25} />}
              </button>
              <span>Odbierz</span>
            </div>
          </div>
        )}

        {phase === 'outgoing' && (
          <div className="call-controls outgoing">
            <div className="call-control-item">
              <button type="button" className="call-ctrl decline" onClick={() => finish('cancelled')} aria-label="Anuluj połączenie"><PhoneOff size={24} /></button>
              <span>Anuluj</span>
            </div>
          </div>
        )}

        {phase === 'active' && (
          <div className="call-controls active">
            <div className="call-control-item">
              <button type="button" className={cx('call-ctrl', !micOn && 'is-off')} onClick={toggleMic} aria-label={micOn ? 'Wycisz mikrofon' : 'Włącz mikrofon'}>
                {micOn ? <Mic size={22} /> : <MicOff size={22} />}
              </button>
              <span>{micOn ? 'Mikrofon' : 'Wyciszony'}</span>
            </div>
            {isVideo && (
              <div className="call-control-item">
                <button type="button" className={cx('call-ctrl', !camOn && 'is-off')} onClick={toggleCam} aria-label={camOn ? 'Wyłącz kamerę' : 'Włącz kamerę'}>
                  {camOn ? <Video size={23} /> : <VideoOff size={23} />}
                </button>
                <span>{camOn ? 'Kamera' : 'Kamera wył.'}</span>
              </div>
            )}
            <div className="call-control-item">
              <button type="button" className={cx('call-ctrl', !speakerOn && 'is-off')} onClick={() => setSpeakerOn((v) => !v)} aria-label={speakerOn ? 'Wycisz głośnik' : 'Włącz głośnik'}>
                {speakerOn ? <Volume2 size={23} /> : <VolumeX size={23} />}
              </button>
              <span>Głośnik</span>
            </div>
            <div className="call-control-item">
              <button type="button" className="call-ctrl decline" onClick={() => finish('answered')} aria-label="Zakończ połączenie"><PhoneOff size={24} /></button>
              <span>Zakończ</span>
            </div>
          </div>
        )}
        <p className="call-foot-note">Orbit Call · połączenie {isVideo ? 'wideo' : 'głosowe'} · jakość HD</p>
      </footer>
    </div>
  )
}
