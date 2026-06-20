import { useEffect, useRef } from 'react'
import { launchConfetti } from '../utils/confetti'

export default function ConfettiCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    window.launchConfetti = () => launchConfetti(canvasRef.current)
    return () => {
      delete window.launchConfetti
    }
  }, [])

  return <canvas id="cc" ref={canvasRef} />
}
