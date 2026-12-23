import { useEffect, useRef } from 'react'

const W = 1500, H = 720
const TAU = Math.PI * 2

// Speed of the whole animation: raise for livelier dots, lower for calmer ones
const SPEED = 1

// Fades everything out towards the left so the headline stays readable
const fade = x => Math.max(0, Math.min(1, (x - 540) / 425))

function waveY(x, t, j, time) {
  const u = (x - 600) / 900
  return j === 0
    ? 475 - 200 * u + 108 * Math.sin(u * 6.8 + t * 2.5 - 1.65 - time * 0.55) + t * 144
        - 98 * Math.exp(-(((u - 0.85) / 0.22) ** 2))
    : 410 + 94 * Math.sin(u * 6.9 + t * 2.8 - 2.4 - time * 0.42) + t * 152 - 290 * u * u
}

function makeParticles() {
  let seed = 77
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const colors = ['#e85d13', '#c85012', '#f28f27', '#d9a441', '#cf5436', '#f7b778']
  const color = () => colors[Math.floor(r() * colors.length)]

  // Dots floating freely in the air
  const air = Array.from({ length: 750 }, () => ({
    x: 500 + r() * 1000, y: r() * H, size: r() ** 4 * 3 + 0.6,
    alpha: r() * 0.55 + 0.2, color: color(),
    phase: r() * TAU, rise: 6 + r() * 20, sway: 5 + r() * 22, freq: 0.3 + r() * 0.8,
  }))

  // Dots riding along the two ribbons
  const ribbon = Array.from({ length: 3200 }, (_, i) => ({
    j: i % 2, t: r(), x: r() * 980, spread: (r() - 0.5) * r() ** 3 * 190,
    size: r() ** 5 * 2.4 + 0.7, alpha: r() * 0.6 + 0.15, color: color(),
    phase: r() * TAU, flow: 8 + r() * 24,
  }))

  return { air, ribbon }
}

export default function FloatingDots() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const { air, ribbon } = makeParticles()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, visible = true, last = 0, time = 0

    const lineColor = rgb => {
      const g = ctx.createLinearGradient(540, 0, 965, 0)
      g.addColorStop(0, `rgba(${rgb},0)`)
      g.addColorStop(1, `rgba(${rgb},1)`)
      return g
    }
    const strokes = [lineColor('232,93,19'), lineColor('217,164,65')]

    const dot = (x, y, size, alpha, color) => {
      const a = alpha * fade(x)
      if (a < 0.02) return
      ctx.globalAlpha = a
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(x, y, size, 0, TAU)
      ctx.fill()
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      for (let j = 0; j < 2; j++) {
        ctx.strokeStyle = strokes[j]
        for (let i = 0; i < 70; i++) {
          const t = i / 69
          ctx.globalAlpha = (0.08 + 0.4 * (1 - t) ** 5) * (j ? 0.75 : 1)
          ctx.lineWidth = i % 6 ? 0.7 : 1.3
          ctx.beginPath()
          for (let x = 540; x < 1512; x += 12) ctx.lineTo(x, waveY(x, t, j, time))
          ctx.stroke()
        }
      }

      for (const p of ribbon) {
        const x = 530 + ((p.x + time * p.flow) % 980)
        const y = waveY(x, p.t, p.j, time) + p.spread + Math.sin(time * 1.4 + p.phase) * 6
        dot(x, y, p.size, p.alpha, p.color)
      }

      for (const p of air) {
        const x = p.x + Math.sin(time * p.freq + p.phase) * p.sway
        // drift upwards and wrap around to the bottom
        const y = (((p.y - time * p.rise) % H) + H) % H
        const twinkle = 0.75 + 0.25 * Math.sin(time * 1.8 + p.phase)
        dot(x, y, p.size, p.alpha * twinkle, p.color)
      }
      ctx.globalAlpha = 1
    }

    const resize = () => {
      const k = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = canvas.clientWidth * k
      canvas.height = canvas.clientHeight * k
      ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0)
      draw()
    }

    const tick = now => {
      time += Math.min(0.05, (now - last) / 1000) * SPEED
      last = now
      draw()
      frame = requestAnimationFrame(tick)
    }

    // Animate only while on screen, and not if the visitor asked for reduced motion
    const sync = () => {
      cancelAnimationFrame(frame)
      if (visible && !motion.matches) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const sizes = new ResizeObserver(resize)
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    sizes.observe(canvas)
    seen.observe(canvas)
    motion.addEventListener('change', sync)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      motion.removeEventListener('change', sync)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}
