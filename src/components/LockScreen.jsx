export default function LockScreen({ fading, onUnlock }) {
  function handleUnlock() {
    onUnlock()
  }

  return (
    <div id="lock" className={fading ? 'gone' : ''}>
      <div style={{ fontSize: '3.2rem', animation: 'pulse 1.5s ease-in-out infinite' }}>💝</div>
      <div className="lock-mono">
        <div>
          &gt; <span className="hi">MERON_GRADUATION_2025</span>.exe
        </div>
        <div>
          &gt; status: <span className="lo">SURPRISE LOADING...</span>
        </div>
        <div>
          &gt; from: <span className="hi">someone who loves you</span>
        </div>
        <div>
          &gt; ready<span className="blink">_</span>
        </div>
      </div>
      <button type="button" className="unlock" onClick={handleUnlock}>
        ✨ Open Your Surprise
      </button>
    </div>
  )
}
