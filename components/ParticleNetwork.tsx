'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

const COUNT = 90
const LINK_DIST = 130
const MOUSE_DIST = 200

export default function ParticleNetwork({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf: number
    let particles: Particle[] = []

    function spawn() {
      const W = canvas!.width
      const H = canvas!.height
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.4 + 0.5,
      }))
    }

    function resize() {
      canvas!.width = canvas!.offsetWidth
      canvas!.height = canvas!.offsetHeight
      spawn()
    }

    function tick() {
      const W = canvas!.width
      const H = canvas!.height
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      ctx!.clearRect(0, 0, W, H)

      // Mouse glow
      if (mx > 0 && my > 0) {
        const grd = ctx!.createRadialGradient(mx, my, 0, mx, my, MOUSE_DIST * 0.7)
        grd.addColorStop(0, 'rgba(4,198,245,0.07)')
        grd.addColorStop(1, 'rgba(4,198,245,0)')
        ctx!.fillStyle = grd
        ctx!.fillRect(0, 0, W, H)
      }

      // Update physics
      for (const p of particles) {
        const dx = mx - p.x
        const dy = my - p.y
        const d = Math.sqrt(dx * dx + dy * dy)

        if (d < MOUSE_DIST && d > 0) {
          const force = ((MOUSE_DIST - d) / MOUSE_DIST) * 0.022
          p.vx += (dx / d) * force
          p.vy += (dy / d) * force
        }

        p.vx *= 0.984
        p.vy *= 0.984

        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (spd > 1.6) { p.vx = (p.vx / spd) * 1.6; p.vy = (p.vy / spd) * 1.6 }

        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x += W
        if (p.x > W) p.x -= W
        if (p.y < 0) p.y += H
        if (p.y > H) p.y -= H
      }

      // Particle-to-particle edges
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < LINK_DIST) {
            ctx!.beginPath()
            ctx!.moveTo(particles[i].x, particles[i].y)
            ctx!.lineTo(particles[j].x, particles[j].y)
            ctx!.strokeStyle = `rgba(4,198,245,${(1 - d / LINK_DIST) * 0.22})`
            ctx!.lineWidth = 0.6
            ctx!.stroke()
          }
        }
      }

      // Mouse-to-particle edges
      for (const p of particles) {
        const dx = mx - p.x
        const dy = my - p.y
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < MOUSE_DIST) {
          ctx!.beginPath()
          ctx!.moveTo(p.x, p.y)
          ctx!.lineTo(mx, my)
          ctx!.strokeStyle = `rgba(4,198,245,${(1 - d / MOUSE_DIST) * 0.55})`
          ctx!.lineWidth = 0.6
          ctx!.stroke()
        }
      }

      // Dots — brighter when near cursor
      for (const p of particles) {
        const dx = mx - p.x
        const dy = my - p.y
        const d = Math.sqrt(dx * dx + dy * dy)
        const proximity = d < MOUSE_DIST ? (1 - d / MOUSE_DIST) : 0
        const alpha = 0.18 + proximity * 0.75

        // Soft glow behind each dot
        if (proximity > 0.15) {
          const glowR = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 6)
          glowR.addColorStop(0, `rgba(4,198,245,${proximity * 0.25})`)
          glowR.addColorStop(1, 'rgba(4,198,245,0)')
          ctx!.fillStyle = glowR
          ctx!.beginPath()
          ctx!.arc(p.x, p.y, p.radius * 6, 0, Math.PI * 2)
          ctx!.fill()
        }

        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.radius + proximity * 0.8, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(4,198,245,${alpha})`
        ctx!.fill()
      }

      // Cursor dot
      if (mx > 0 && my > 0) {
        const cg = ctx!.createRadialGradient(mx, my, 0, mx, my, 8)
        cg.addColorStop(0, 'rgba(4,198,245,0.9)')
        cg.addColorStop(1, 'rgba(4,198,245,0)')
        ctx!.beginPath()
        ctx!.arc(mx, my, 8, 0, Math.PI * 2)
        ctx!.fillStyle = cg
        ctx!.fill()
        ctx!.beginPath()
        ctx!.arc(mx, my, 2, 0, Math.PI * 2)
        ctx!.fillStyle = 'rgba(4,198,245,0.95)'
        ctx!.fill()
      }

      raf = requestAnimationFrame(tick)
    }

    const section = canvas.parentElement!

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onLeave = () => { mouseRef.current = { x: -9999, y: -9999 } }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    section.addEventListener('mousemove', onMove)
    section.addEventListener('mouseleave', onLeave)

    resize()
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      section.removeEventListener('mousemove', onMove)
      section.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ pointerEvents: 'none' }}
    />
  )
}
