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

export default function CallOverlay({
  call,
  conversation,
  users,
  currentUser,
  soundEnabled,
  iceServers,
  subscribeCallEvents,
  onAccept,
  onDecline,
  onCancel,
  onEnd,
  onSignal,
}) {
  const isIncoming = call.direction === 'incoming'
  const isCaller = call.callerId === currentUser.id
  const isVideo = call.type === 'video'

  const [phase, setPhase] = useState(isIncoming ? 'incoming' : call.answeredAt ? 'active' : 'outgoing')
  const [connectedAt, setConnectedAt] = useState(call.answeredAt || null)
  const [seconds, setSeconds] = useState(0)
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)
  const [speakerOn, setSpeakerOn] = useState(true)
  const [minimized, setMinimized] = useState(false)
  const [hasVideo, setHasVideo] = useState(false)
  const [localReady, setLocalReady] = useState(false)
  const [mediaError, setMediaError] = useState('')
  const [remoteStream, setRemoteStream] = useState(null)
  const [remoteHasVideo, setRemoteHasVideo] = useState(false)
  const [acceptedPeers, setAcceptedPeers] = useState([])

  const videoRef = useRef(null)
  const remoteVideoRef = useRef(null)
  const remoteAudioRef = useRef(null)
  const streamRef = useRef(null)
  const finishingRef = useRef(false)
  const connectedRef = useRef(false)
  const connectedAtRef = useRef(null)
  const phaseRef = useRef(phase)
  phaseRef.current = phase
  const peersRef = useRef(new Map())
  const offeredRef = useRef(new Set())
  const acceptedRef = useRef(new Set())

  const peer = (() => {
    if (conversation?.type === 'group') {
      return {
        name: conversation.name,
        avatarTheme: conversation.avatarTheme || 'linear-gradient(135deg,#7c8cff,#a05cff)',
      }
    }
    const peerId = isIncoming ? call.callerId : conversation?.participantIds?.find((id) => id !== currentUser.id)
    const user = users.find((u) => u.id === peerId)
    return user || { name: 'Rozmówca', avatarTheme: 'linear-gradient(135deg,#7c8cff,#a05cff)' }
  })()

  const stopMedia = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
  }, [])

  const closePeers = useCallback(() => {
    for (const entry of peersRef.current.values()) {
      try {
        entry.pc.onicecandidate = null
        entry.pc.ontrack = null
        entry.pc.onconnectionstatechange = null
        entry.pc.close()
      } catch {
        /* ignore */
      }
    }
    peersRef.current.clear()
    offeredRef.current.clear()
  }, [])

  const requestMedia = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMediaError(
        isVideo
          ? 'Brak dostępu do kamery w tej przeglądarce — rozmówca zobaczy Twój awatar.'
          : 'Brak dostępu do mikrofonu w tej przeglądarce.',
      )
      setLocalReady(true)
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
      stream.getAudioTracks().forEach((t) => {
        t.enabled = micOn
      })
      if (videoTrack) {
        videoTrack.enabled = camOn
        setHasVideo(true)
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play?.().catch(() => {})
        }
      }
    } catch {
      setMediaError(
        isVideo
          ? 'Brak dostępu do kamery i mikrofonu — rozmówca zobaczy Twój awatar.'
          : 'Brak dostępu do mikrofonu — rozmowa bez dźwięku z Twojej strony.',
      )
    } finally {
      setLocalReady(true)
    }
  }, [isVideo, micOn, camOn])

  const activate = useCallback(() => {
    if (phaseRef.current === 'active') return
    finishingRef.current = false
    connectedRef.current = true
    const now = Date.now()
    connectedAtRef.current = now
    setConnectedAt(now)
    setPhase('active')
    playTone('connect', soundEnabled)
    requestMedia()
  }, [requestMedia, soundEnabled])

  // Dzwoniący przechodzi w aktywną rozmowę, gdy rozmówca odbierze.
  // Pozostali odbierający w rozmowie grupowej czekają na własne odebranie.
  useEffect(() => {
    if (call.answeredAt && !isIncoming && phaseRef.current !== 'active') activate()
  }, [call.answeredAt, isIncoming, activate])

  // Dzwonek dla połączeń oczekujących
  useEffect(() => {
    if (phase !== 'incoming' && phase !== 'outgoing') return undefined
    playTone('ring', soundEnabled)
    if (phase !== 'incoming') return undefined
    const ring = setInterval(() => playTone('ring', soundEnabled), 3600)
    return () => clearInterval(ring)
  }, [phase, soundEnabled])

  // Licznik czasu rozmowy
  useEffect(() => {
    if (phase !== 'active' || !connectedAt) return undefined
    setSeconds(0)
    const timer = setInterval(() => {
      setSeconds(Math.max(0, Math.floor((Date.now() - connectedAt) / 1000)))
    }, 500)
    return () => clearInterval(timer)
  }, [phase, connectedAt])

  // Przypięcie lokalnego strumienia wideo po zmianie widoku
  useEffect(() => {
    if (videoRef.current && streamRef.current && isVideo) {
      if (videoRef.current.srcObject !== streamRef.current) videoRef.current.srcObject = streamRef.current
      videoRef.current.play?.().catch(() => {})
    }
  }, [hasVideo, minimized, isVideo, phase])

  // Przypięcie zdalnego strumienia
  useEffect(() => {
    const el = isVideo && remoteHasVideo ? remoteVideoRef.current : remoteAudioRef.current
    if (!el) return
    if (!remoteStream) {
      el.srcObject = null
      return
    }
    if (el.srcObject !== remoteStream) el.srcObject = remoteStream
    el.muted = !speakerOn
    el.play?.().catch(() => {})
  }, [remoteStream, remoteHasVideo, phase, minimized, isVideo, speakerOn])

  const getPeer = useCallback(
    (remoteId) => {
      const existing = peersRef.current.get(remoteId)
      if (existing) return existing
      if (typeof RTCPeerConnection === 'undefined') {
        setMediaError('Twoja przeglądarka nie obsługuje rozmów WebRTC.')
        return null
      }
      let pc
      try {
        pc = new RTCPeerConnection({ iceServers })
      } catch {
        setMediaError('Nie udało się nawiązać połączenia WebRTC.')
        return null
      }
      const entry = { pc, remoteId, pendingCandidates: [], offering: false }
      peersRef.current.set(remoteId, entry)
      const stream = streamRef.current
      if (stream && stream.getTracks().length) {
        stream.getTracks().forEach((track) => pc.addTrack(track, stream))
      } else {
        try {
          pc.addTransceiver('audio', { direction: 'recvonly' })
          if (isVideo) pc.addTransceiver('video', { direction: 'recvonly' })
        } catch {
          /* ignore */
        }
      }
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          onSignal(call.id, remoteId, { type: 'ice', candidate: event.candidate })
        }
      }
      pc.ontrack = (event) => {
        let incoming = event.streams && event.streams[0]
        if (!incoming) {
          incoming = new MediaStream()
          incoming.addTrack(event.track)
        }
        if (event.track.kind === 'video') setRemoteHasVideo(true)
        setRemoteStream(incoming)
      }
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed') {
          setMediaError('Połączenie z rozmówcą zostało przerwane. Spróbuj ponownie.')
        }
      }
      return entry
    },
    [iceServers, isVideo, call.id, onSignal],
  )

  const flushCandidates = useCallback(async (entry) => {
    while (entry.pendingCandidates.length) {
      const candidate = entry.pendingCandidates.shift()
      try {
        await entry.pc.addIceCandidate(candidate)
      } catch {
        /* ignore */
      }
    }
  }, [])

  const createOfferFor = useCallback(
    async (remoteId) => {
      const entry = getPeer(remoteId)
      if (!entry || entry.offering) return
      entry.offering = true
      try {
        const offer = await entry.pc.createOffer()
        await entry.pc.setLocalDescription(offer)
        onSignal(call.id, remoteId, { type: 'offer', sdp: entry.pc.localDescription })
      } catch {
        /* ponowna próba przy kolejnym zdarzeniu */
      } finally {
        entry.offering = false
      }
    },
    [call.id, getPeer, onSignal],
  )

  const addAcceptedPeer = useCallback((remoteId) => {
    if (!remoteId || remoteId === currentUser.id || acceptedRef.current.has(remoteId)) return
    acceptedRef.current.add(remoteId)
    setAcceptedPeers(Array.from(acceptedRef.current))
  }, [currentUser.id])

  // Dzwoniący inicjuje ofertę WebRTC do każdego, kto odebrał
  useEffect(() => {
    if (!isCaller || phase !== 'active' || !localReady) return
    for (const remoteId of acceptedPeers) {
      if (remoteId === currentUser.id || offeredRef.current.has(remoteId)) continue
      offeredRef.current.add(remoteId)
      createOfferFor(remoteId)
    }
  }, [isCaller, phase, localReady, acceptedPeers, currentUser.id, createOfferFor])

  // Zdarzenia połączenia (SSE) i sygnalizacja WebRTC
  useEffect(() => {
    return subscribeCallEvents(async (event) => {
      if (!event || event.callId && event.callId !== call.id) return
      if (event.type === 'call:accepted') {
        if (event.call?.id && event.call.id !== call.id) return
        if (event.byUserId && event.byUserId !== currentUser.id) addAcceptedPeer(event.byUserId)
        return
      }
      if (event.type === 'call:ended') {
        finishingRef.current = true
        return
      }
      if (event.type !== 'call:signal' || !event.signal) return
      const remoteId = event.fromUserId
      if (!remoteId || remoteId === currentUser.id) return
      const signal = event.signal
      const entry = getPeer(remoteId)
      if (!entry) return
      try {
        if (signal.type === 'offer') {
          await entry.pc.setRemoteDescription(signal.sdp)
          await flushCandidates(entry)
          const answer = await entry.pc.createAnswer()
          await entry.pc.setLocalDescription(answer)
          onSignal(call.id, remoteId, { type: 'answer', sdp: entry.pc.localDescription })
        } else if (signal.type === 'answer') {
          if (entry.pc.signalingState === 'have-local-offer' || !entry.pc.remoteDescription) {
            await entry.pc.setRemoteDescription(signal.sdp)
            await flushCandidates(entry)
          }
        } else if (signal.type === 'ice' && signal.candidate) {
          if (entry.pc.remoteDescription?.type) {
            await entry.pc.addIceCandidate(signal.candidate).catch(() => {})
          } else {
            entry.pendingCandidates.push(signal.candidate)
          }
        }
      } catch {
        /* sygnał mógł dotyczyć zakończonego połączenia */
      }
    })
  }, [subscribeCallEvents, call.id, currentUser.id, addAcceptedPeer, getPeer, flushCandidates, onSignal])

  // Sprzątanie przy zamknięciu
  useEffect(() => {
    return () => {
      finishingRef.current = true
      closePeers()
      stopMedia()
    }
  }, [closePeers, stopMedia])

  const accept = async () => {
    if (finishingRef.current) return
    finishingRef.current = false
    connectedRef.current = true
    const now = Date.now()
    connectedAtRef.current = now
    setConnectedAt(now)
    setPhase('active')
    playTone('connect', soundEnabled)
    await requestMedia()
    await onAccept(call.id)
  }

  const decline = () => {
    if (finishingRef.current) return
    finishingRef.current = true
    stopMedia()
    onDecline(call.id)
  }

  const cancel = () => {
    if (finishingRef.current) return
    finishingRef.current = true
    closePeers()
    stopMedia()
    onCancel(call.id)
  }

  const end = () => {
    if (finishingRef.current) return
    finishingRef.current = true
    closePeers()
    stopMedia()
    onEnd(call.id)
  }

  const toggleMic = () => {
    setMicOn((v) => {
      const next = !v
      streamRef.current?.getAudioTracks().forEach((t) => {
        t.enabled = next
      })
      return next
    })
  }

  const toggleCam = () => {
    setCamOn((v) => {
      const next = !v
      streamRef.current?.getVideoTracks().forEach((t) => {
        t.enabled = next
      })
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
            <button type="button" className="mini-call-btn decline" onClick={decline} aria-label="Odrzuć połączenie">
              <PhoneOff size={16} />
            </button>
            <button type="button" className="mini-call-btn accept" onClick={accept} aria-label="Odbierz połączenie">
              <Phone size={16} />
            </button>
          </>
        ) : (
          <button
            type="button"
            className="mini-call-btn end"
            onClick={phase === 'outgoing' ? cancel : end}
            aria-label="Zakończ połączenie"
          >
            <PhoneOff size={16} />
          </button>
        )}
        <button type="button" className="mini-call-btn ghost" onClick={() => setMinimized(false)} aria-label="Rozwiń połączenie">
          <Maximize2 size={16} />
        </button>
        {isVideo && phase === 'active' && remoteStream && remoteHasVideo && (
          <video ref={remoteVideoRef} autoPlay playsInline style={{ display: 'none' }} />
        )}
        {phase === 'active' && (!isVideo || (remoteStream && !remoteHasVideo)) && (
          <audio ref={remoteAudioRef} autoPlay style={{ display: 'none' }} />
        )}
      </div>
    )
  }

  const showRemoteVideo = phase === 'active' && isVideo && remoteStream && remoteHasVideo

  return (
    <div
      className={cx('call-overlay', `call-${phase}`, isVideo && 'call-video', showRemoteVideo && 'has-remote-video')}
      role="dialog"
      aria-modal="true"
      aria-label={`${statusLine} — ${peer.name}`}
    >
      <div className="call-backdrop">
        <span className="call-orb orb-a" />
        <span className="call-orb orb-b" />
        <span className="call-orb orb-c" />
      </div>

      <header className="call-top">
        <Logo size={32} />
        <span className="call-secure">
          <Lock size={13} /> Połączenie szyfrowane (WebRTC)
        </span>
        <button type="button" className="call-minimize" onClick={() => setMinimized(true)}>
          <Minimize2 size={17} /> Zwiń
        </button>
      </header>

      <main className="call-stage">
        <div className="call-remote">
          {showRemoteVideo && (
            <video ref={remoteVideoRef} autoPlay playsInline className="remote-video-real" />
          )}
          {!isVideo && phase === 'active' && <audio ref={remoteAudioRef} autoPlay style={{ display: 'none' }} />}
          {isVideo && phase === 'active' && remoteStream && !remoteHasVideo && (
            <audio ref={remoteAudioRef} autoPlay style={{ display: 'none' }} />
          )}
          {showRemoteVideo ? (
            <div className="remote-video-live">
              <span className="remote-video-tag">
                <span className="live-dot" /> Rozmowa na żywo · WebRTC
              </span>
            </div>
          ) : (
            <>
              {phase === 'active' && isVideo && remoteStream && (
                <span className="remote-video-tag remote-video-tag-wait">
                  <span className="live-dot" /> Oczekiwanie na obraz rozmówcy…
                </span>
              )}
              {phase === 'active' && isVideo && !remoteStream && (
                <span className="remote-video-tag remote-video-tag-wait">
                  <span className="live-dot" /> Łączenie strumienia wideo…
                </span>
              )}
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
              <h1>{peer.name}</h1>
              <p className="call-status-line">
                {phase === 'active' && <span className="call-live-dot" />}
                {phase === 'incoming'
                  ? `${isVideo ? 'Rozmowa wideo' : 'Połączenie głosowe'} · dzwoni do Ciebie`
                  : statusLine}
              </p>
              {phase === 'active' && <div className="call-timer">{formatDuration(seconds)}</div>}
              {phase === 'outgoing' && (
                <div className="call-ring-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              )}
              {phase === 'incoming' && (
                <p className="call-incoming-hint">Odbierz, aby rozpocząć rozmowę, lub odrzuć połączenie.</p>
              )}
            </>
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
        <div className="call-media-note">
          <span className="live-dot" /> {mediaError}
        </div>
      )}

      <footer className="call-controls-wrap">
        {phase === 'incoming' && (
          <div className="call-controls incoming">
            <div className="call-control-item">
              <button type="button" className="call-ctrl decline" onClick={decline} aria-label="Odrzuć połączenie">
                <PhoneOff size={24} />
              </button>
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
              <button type="button" className="call-ctrl decline" onClick={cancel} aria-label="Anuluj połączenie">
                <PhoneOff size={24} />
              </button>
              <span>Anuluj</span>
            </div>
          </div>
        )}

        {phase === 'active' && (
          <div className="call-controls active">
            <div className="call-control-item">
              <button
                type="button"
                className={cx('call-ctrl', !micOn && 'is-off')}
                onClick={toggleMic}
                aria-label={micOn ? 'Wycisz mikrofon' : 'Włącz mikrofon'}
              >
                {micOn ? <Mic size={22} /> : <MicOff size={22} />}
              </button>
              <span>{micOn ? 'Mikrofon' : 'Wyciszony'}</span>
            </div>
            {isVideo && (
              <div className="call-control-item">
                <button
                  type="button"
                  className={cx('call-ctrl', !camOn && 'is-off')}
                  onClick={toggleCam}
                  aria-label={camOn ? 'Wyłącz kamerę' : 'Włącz kamerę'}
                >
                  {camOn ? <Video size={23} /> : <VideoOff size={23} />}
                </button>
                <span>{camOn ? 'Kamera' : 'Kamera wył.'}</span>
              </div>
            )}
            <div className="call-control-item">
              <button
                type="button"
                className={cx('call-ctrl', !speakerOn && 'is-off')}
                onClick={() => setSpeakerOn((v) => !v)}
                aria-label={speakerOn ? 'Wycisz głośnik' : 'Włącz głośnik'}
              >
                {speakerOn ? <Volume2 size={23} /> : <VolumeX size={23} />}
              </button>
              <span>Głośnik</span>
            </div>
            <div className="call-control-item">
              <button type="button" className="call-ctrl decline" onClick={end} aria-label="Zakończ połączenie">
                <PhoneOff size={24} />
              </button>
              <span>Zakończ</span>
            </div>
          </div>
        )}
        <p className="call-foot-note">Orbit Call · połączenie {isVideo ? 'wideo' : 'głosowe'} · WebRTC</p>
      </footer>
    </div>
  )
}
