import { useEffect, useRef } from 'react'
import type { LabAtmosphere } from '../content'

interface AmbientCanvasProps {
  running: boolean
  atmosphere: LabAtmosphere
}

interface BokehOrb {
  x: number
  y: number
  radius: number
  alpha: number
  speed: number
  phase: number
  tone: 0 | 1 | 2
}

const palettes: Record<
  LabAtmosphere,
  {
    primary: [number, number, number]
    secondary: [number, number, number]
    tertiary: [number, number, number]
  }
> = {
  obsidian: {
    primary: [110, 196, 255],
    secondary: [236, 194, 136],
    tertiary: [132, 146, 255],
  },
  glacier: {
    primary: [76, 212, 248],
    secondary: [138, 228, 255],
    tertiary: [82, 148, 245],
  },
  rose: {
    primary: [244, 186, 148],
    secondary: [232, 146, 180],
    tertiary: [168, 138, 236],
  },
}

/**
 * Rich painterly aurora & celestial silk canvas:
 * layered volumetric light blooms, luminous flowing ribbons, and soft drifting starlight bokeh
 * that responds organically to cursor motion and the selected atmosphere theme.
 */
export function AmbientCanvas({ running, atmosphere }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const runningRef = useRef(running)
  const atmosphereRef = useRef<LabAtmosphere>(atmosphere)
  runningRef.current = running
  atmosphereRef.current = atmosphere

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let time = 1.8
    let lastStamp = performance.now()
    const pointer = { x: 0.72, y: 0.28, targetX: 0.72, targetY: 0.28 }

    let seed = 7391
    const rand = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
      return seed / 4294967296
    }

    const stars: BokehOrb[] = Array.from({ length: 82 }, () => ({
      x: rand(),
      y: rand(),
      radius: 0.7 + rand() * 1.6,
      alpha: 0.2 + rand() * 0.52,
      speed: 0.35 + rand() * 0.9,
      phase: rand() * Math.PI * 2,
      tone: (Math.floor(rand() * 3) as 0 | 1 | 2),
    }))

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !runningRef.current) return
      pointer.targetX = event.clientX / Math.max(1, width)
      pointer.targetY = event.clientY / Math.max(1, height)
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const pal = palettes[atmosphereRef.current]
      const [r1, g1, b1] = pal.primary
      const [r2, g2, b2] = pal.secondary
      const [r3, g3, b3] = pal.tertiary

      pointer.x += (pointer.targetX - pointer.x) * 0.04
      pointer.y += (pointer.targetY - pointer.y) * 0.04

      // 1. Lush volumetric aurora light pools (painterly depth, never flat black)
      const blooms: [number, number, number, [number, number, number], number][] = [
        [
          width * (0.76 + Math.sin(time * 0.16) * 0.04 + (pointer.x - 0.5) * 0.08),
          height * (0.24 + Math.cos(time * 0.14) * 0.04 + (pointer.y - 0.5) * 0.06),
          Math.max(width, height) * 0.56,
          pal.primary,
          0.22,
        ],
        [
          width * (0.18 + Math.cos(time * 0.12) * 0.05 - (pointer.x - 0.5) * 0.05),
          height * (0.68 + Math.sin(time * 0.15) * 0.04),
          Math.max(width, height) * 0.5,
          pal.secondary,
          0.15,
        ],
        [
          width * (0.52 + Math.sin(time * 0.11 + 1.2) * 0.07),
          height * (0.12 + Math.cos(time * 0.13) * 0.03),
          Math.max(width, height) * 0.44,
          pal.tertiary,
          0.14,
        ],
      ]

      for (const [bx, by, rad, [r, g, b], opacity] of blooms) {
        const gGrad = ctx.createRadialGradient(bx, by, 0, bx, by, rad)
        gGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${opacity})`)
        gGrad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${(opacity * 0.35).toFixed(3)})`)
        gGrad.addColorStop(1, 'rgba(6, 9, 20, 0)')
        ctx.fillStyle = gGrad
        ctx.fillRect(0, 0, width, height)
      }

      // 2. Luminous aurora silk ribbon wave sweeping gently across canvas
      const ribbonCount = width < 768 ? 7 : 12
      const originY = height * 0.3
      for (let r = 0; r < ribbonCount; r++) {
        const progress = r / Math.max(1, ribbonCount - 1)
        ctx.beginPath()
        const steps = 48
        for (let s = 0; s <= steps; s++) {
          const u = s / steps
          const x = u * width
          const waveA = Math.sin(u * 3.8 + time * 0.24 + r * 0.42) * (32 + r * 4.5)
          const waveB = Math.cos(u * 2.1 - time * 0.17 + r * 0.72) * 20
          const parallax = (pointer.y - 0.5) * (28 + r * 4) * Math.sin(u * Math.PI)
          const y = originY + (progress - 0.42) * 240 + waveA + waveB + parallax + u * 52
          if (s === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        const strokeGrad = ctx.createLinearGradient(0, 0, width, 0)
        const alpha = 0.065 + (1 - Math.abs(progress - 0.5) * 1.45) * 0.11
        strokeGrad.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, 0)`)
        strokeGrad.addColorStop(0.24, `rgba(${r1}, ${g1}, ${b1}, ${alpha.toFixed(3)})`)
        strokeGrad.addColorStop(0.54, `rgba(${r3}, ${g3}, ${b3}, ${(alpha * 0.85).toFixed(3)})`)
        strokeGrad.addColorStop(0.78, `rgba(${r2}, ${g2}, ${b2}, ${(alpha * 0.95).toFixed(3)})`)
        strokeGrad.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, 0)`)
        ctx.strokeStyle = strokeGrad
        ctx.lineWidth = r % 4 === 0 ? 1.45 : 0.8
        ctx.stroke()
      }

      // 3. Celestial fine starlight & soft bokeh sparkle particles
      for (const star of stars) {
        const px = star.x * width + Math.sin(time * 0.14 + star.phase) * 9 + (pointer.x - 0.5) * -14 * star.radius
        const py = star.y * height + Math.cos(time * 0.11 + star.phase) * 7 + (pointer.y - 0.5) * -10 * star.radius
        const twinkle = 0.55 + 0.45 * Math.sin(time * star.speed + star.phase)
        const [sr, sg, sb] = star.tone === 0 ? pal.primary : star.tone === 1 ? pal.secondary : pal.tertiary

        if (star.radius > 1.75) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, star.radius * 4.5)
          halo.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, ${(star.alpha * twinkle * 0.55).toFixed(3)})`)
          halo.addColorStop(1, `rgba(${sr}, ${sg}, ${sb}, 0)`)
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(px, py, star.radius * 4.5, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(px, py, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${sr}, ${sg}, ${sb}, ${(star.alpha * twinkle).toFixed(3)})`
        ctx.fill()
      }
    }

    const tick = (now: number) => {
      const delta = Math.min((now - lastStamp) / 1000, 0.08)
      lastStamp = now
      if (runningRef.current) {
        time += delta
        draw()
        rafId = requestAnimationFrame(tick)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    if (runningRef.current) {
      lastStamp = performance.now()
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [running, atmosphere])

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />
}
