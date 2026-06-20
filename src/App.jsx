import { useState } from 'react'
import ConfettiCanvas from './components/ConfettiCanvas'
import LockScreen from './components/LockScreen'
import Hero from './components/Hero'
import AudioSection from './components/AudioSection'
import AlbumSection from './components/AlbumSection'
import WishesSection from './components/WishesSection'
import TerminalSection from './components/TerminalSection'

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [lockFading, setLockFading] = useState(false)

  function handleUnlock() {
    setLockFading(true)
    window.launchConfetti?.()
    setTimeout(() => setUnlocked(true), 900)
  }

  return (
    <>
      <ConfettiCanvas />
      {!unlocked && <LockScreen fading={lockFading} onUnlock={handleUnlock} />}
      {unlocked && (
        <>
          <Hero />
          <AudioSection />
          <AlbumSection />
          <WishesSection />
          <TerminalSection />
          <footer>
            <span className="ft-heart">💝</span>
            <p>
              Made with every bit of love I have,
              <br />
              just for <strong>Princess Meron</strong> — my life, my heart, my everything 🎓
            </p>
            <p className="ft-copy">&copy; 2025 — Built from the heart, just for you</p>
          </footer>
        </>
      )}
    </>
  )
}
