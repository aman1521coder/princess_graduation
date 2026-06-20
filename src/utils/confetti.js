const EMOJIS = ['🎓', '💝', '🛡️', '⭐', '🎉', '💻', '🌟', '🎊', '💖', '✨', '🔐', '👑']

export function launchConfetti(canvas) {
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: -30 - Math.random() * 300,
    e: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    speed: 1.8 + Math.random() * 3.5,
    size: 14 + Math.random() * 22,
    sway: (Math.random() - 0.5) * 1.8,
    rot: Math.random() * 360,
    rs: (Math.random() - 0.5) * 5,
    op: 1,
  }))

  let frame = 0

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    pieces.forEach((p) => {
      ctx.save()
      ctx.globalAlpha = p.op
      ctx.font = `${p.size}px serif`
      ctx.translate(p.x, p.y)
      ctx.rotate((p.rot * Math.PI) / 180)
      ctx.fillText(p.e, -p.size / 2, p.size / 2)
      ctx.restore()
      p.y += p.speed
      p.x += p.sway
      p.rot += p.rs
      if (p.y > canvas.height * 0.75) p.op -= 0.012
    })
    if (++frame < 360) requestAnimationFrame(draw)
    else ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  draw()

  const onResize = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }
  window.addEventListener('resize', onResize)
  return () => window.removeEventListener('resize', onResize)
}
