import { useEffect, useRef, useState } from 'react'

const PHRASES = [
  'BSc. Software Engineering — Graduated 🎓',
  'CTF Player & Security Expert 🛡️',
  'Princess Meron — My Everything 👑',
  'The One I Will Put a Ring On 💍',
]

export function useTypewriter() {
  const [text, setText] = useState('')
  const idx = useRef(0)
  const charIdx = useRef(0)
  const del = useRef(false)

  useEffect(() => {
    let t

    function tick() {
      const phrase = PHRASES[idx.current]
      if (!del.current) {
        charIdx.current++
        setText(phrase.slice(0, charIdx.current))
        if (charIdx.current === phrase.length) {
          del.current = true
          t = setTimeout(tick, 2200)
          return
        }
      } else {
        charIdx.current--
        setText(phrase.slice(0, charIdx.current))
        if (charIdx.current === 0) {
          del.current = false
          idx.current = (idx.current + 1) % PHRASES.length
        }
      }
      t = setTimeout(tick, del.current ? 38 : 78)
    }

    t = setTimeout(tick, 500)
    return () => clearTimeout(t)
  }, [])

  return text
}
