import { useEffect, useMemo, useRef } from 'react'
import { skills } from '../data'

// Every skill from the resume, placed on a sphere and projected in 3D each frame (no extra WebGL context).
export default function Constellation() {
  const names = useMemo(() => [...new Set(skills.flatMap(s => s.items))], [])
  const pts = useMemo(() => names.map((_, i) => { const y = 1 - (2 * (i + 0.5)) / names.length, r = Math.sqrt(1 - y * y), t = i * 2.399963; return [Math.cos(t) * r, y, Math.sin(t) * r] }), [names])
  const box = useRef<HTMLDivElement>(null)
  const els = useRef<(HTMLSpanElement | null)[]>([])
  useEffect(() => {
    const el = box.current!, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
    let yaw = 0, pitch = 0.25, tp = 0.25, px = 0, hover = false, raf = 0, visible = true
    const draw = () => {
      const Rx = el.clientWidth * 0.34, Ry = el.clientHeight * 0.4
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
      pts.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp
        const s = 2.4 / (2.4 - z2), n = els.current[i]!
        n.style.transform = `translate(-50%,-50%) translate(${x1 * Rx * s}px,${y2 * Ry * s}px) scale(${s * 0.9})`
        n.style.opacity = String(0.25 + 0.75 * (z2 + 1) / 2); n.style.zIndex = String(Math.round((z2 + 1) * 10))
      })
    }
    const tick = () => { if (visible) { yaw += hover ? (Math.abs(px) > 0.1 ? px * 0.03 : 0) : 0.0025; pitch += (tp - pitch) * 0.08; draw() } raf = requestAnimationFrame(tick) }
    const mv = (e: PointerEvent) => { const b = el.getBoundingClientRect(); hover = true; px = (e.clientX - b.left) / b.width - 0.5; tp = -((e.clientY - b.top) / b.height - 0.5) * 0.7 }
    const lv = () => { hover = false; tp = 0.25 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el); el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv)
    draw(); if (!reduce) raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv) }
  }, [pts])
  return (
    <div ref={box} aria-hidden className="relative mb-10 h-[24rem] overflow-hidden rounded-none glass gborder sm:h-[28rem]">
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-none bg-violet/25 blur-3xl" />
      {names.map((n, i) => <span key={n} ref={r => { els.current[i] = r }} className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-none border border-white/15 bg-ink/70 px-3 py-1 text-sm will-change-transform">{n}</span>)}
      <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-white/40">Move your cursor across the sphere to steer it</p>
    </div>
  )
}
