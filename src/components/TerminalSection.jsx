const LINES = [
  { t: 'prompt', v: '~ $ ' },
  { t: 'cmd', v: './love.sh --to="Princess Meron"' },
  { t: 'comment', v: '# Compiling feelings... ❤️  ' },
  { t: 'space' },
  { t: 'out', v: 'You are the most remarkable person I know.' },
  { t: 'out', v: 'You study, you build, you hack, you love —' },
  { t: 'out', v: 'and you do it all with grace and fire.' },
  { t: 'space' },
  { t: 'love', v: 'Today you graduate. Today is completely yours.' },
  { t: 'love', v: 'And every day after this, I am yours too.' },
  { t: 'space' },
  { t: 'love', v: 'You are my everything, Princess Meron.' },
  { t: 'love', v: 'The one I will put a ring on. Forever.' },
  { t: 'space' },
  { t: 'comment', v: '# exit status: 0  (love overflow ∞)' },
  { t: 'prompt', v: '~ $ ' },
  { t: 'love', v: 'echo "I love you, Princess Meron" 💝' },
  { t: 'out', v: 'I love you, Princess Meron 💝' },
]

const CLASS_MAP = { prompt: 'tg', cmd: 'tw', comment: 'tm', out: 'ty', love: 'tr' }

export default function TerminalSection() {
  return (
    <section className="section">
      <div className="sec-label">&gt; LOVE_NOTE.sh</div>
      <h2 className="sec-title">
        From the <span className="acc">Terminal of My Heart</span>
      </h2>
      <div className="terminal">
        <div className="term-top">
          <div className="tdot" style={{ background: '#FF5F57' }} />
          <div className="tdot" style={{ background: '#FEBC2E' }} />
          <div className="tdot" style={{ background: '#28C840' }} />
          <span className="term-filename">heart.sh — bash</span>
        </div>
        <div className="term-body">
          {LINES.map((l, i) => {
            if (l.t === 'space') return <span key={i} style={{ display: 'block' }}>&nbsp;</span>
            return (
              <span key={i} style={{ display: 'block' }} className={CLASS_MAP[l.t]}>
                {l.v}
              </span>
            )
          })}
          <span style={{ display: 'block' }} className="tg">
            ~ $ <span className="blink">█</span>
          </span>
        </div>
      </div>
    </section>
  )
}
