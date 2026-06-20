import { useEffect, useRef, useState } from 'react'
import voiceMessage from '../assets/voice-message.flac'

export default function AudioSection() {
  const [audioSrc] = useState(voiceMessage)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState('0:00')
  const [error, setError] = useState('')
  const audioRef = useRef()
  const fileRef = useRef()

  function loadAudio(e) {
    const f = e.target.files[0]
    if (!f) return
    setError('')
    audioRef.current.src = URL.createObjectURL(f)
    audioRef.current.load()
  }

  async function togglePlay() {
    const a = audioRef.current
    if (!a) return
    setError('')
    try {
      if (playing) {
        a.pause()
        setPlaying(false)
      } else {
        await a.play()
        setPlaying(true)
      }
    } catch {
      setError('Tap play again — some tablets need a second tap to start audio.')
    }
  }

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onTime = () => {
      const s = Math.floor(a.currentTime)
      setTime(`${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`)
    }
    const onEnd = () => setPlaying(false)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('ended', onEnd)
    return () => {
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('ended', onEnd)
    }
  }, [])

  const bars = Array.from({ length: 18 }, (_, i) => i)

  return (
    <section className="section">
      <div className="sec-label">&gt; INCOMING_TRANSMISSION</div>
      <h2 className="sec-title">
        A Message <span className="acc">From My Heart</span>
      </h2>
      <div className="audio-card">
        <div className="player-wrap">
          <p className="audio-label">🎙️ For you, Princess Meron — you are my everything ♥</p>
          <div className="play-row">
            <button type="button" className="play-btn" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? '⏸' : '▶'}
            </button>
            <div className={`wavebars${playing ? '' : ' paused'}`}>
              {bars.map((i) => (
                <div key={i} className="wbar" style={{ animationDelay: `${(i * 0.07) % 0.6}s` }} />
              ))}
            </div>
            <span className="audio-time">{time}</span>
          </div>
          {error && <p className="wish-error">{error}</p>}
          <button type="button" className="audio-replace" onClick={() => fileRef.current?.click()}>
            Replace audio
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="audio/*,.flac"
            style={{ display: 'none' }}
            onChange={loadAudio}
          />
          <audio ref={audioRef} src={audioSrc} preload="metadata" />
        </div>
      </div>
    </section>
  )
}
