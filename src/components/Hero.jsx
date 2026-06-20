import PhotoDrop from './PhotoDrop'
import { useTypewriter } from '../hooks/useTypewriter'

export default function Hero() {
  const tw = useTypewriter()

  return (
    <div className="hero">
      <div className="grid-bg" />
      <div className="glow-orb glow1" />
      <div className="glow-orb glow2" />
      <PhotoDrop />
      <div className="eyebrow">&gt; GRADUATION_DAY.exe — STATUS: SUCCESS ✓</div>
      <h1 className="hero-title">
        Congratulations,
        <br />
        <span className="grad-name">Princess Meron</span>
      </h1>
      <div className="hero-tw">
        {tw}
        <span className="tw-cursor" />
      </div>
      <div className="hero-pills">
        <span className="pill pill-g">BSc Software Engineering ✓</span>
        <span className="pill pill-r">CTF Champion 🛡️</span>
        <span className="pill pill-y">My Everything 💍</span>
      </div>
      <div className="scroll-cue">
        <span style={{ fontSize: '1.4rem' }}>↓</span>
        <span>your surprise awaits</span>
      </div>
    </div>
  )
}
