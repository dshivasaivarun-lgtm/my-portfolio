import { Component, useEffect, useState, type ReactNode } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div style={{ scaleX: s }} className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-violet to-cyan" />
}

export function Loader({ done }: { done: boolean }) {
  return (
    <div aria-hidden={done} className={`fixed inset-0 z-[100] grid place-items-center bg-ink transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-cyan" />
        <p className="mt-4 font-display text-sm text-white/60">Loading portfolio</p>
      </div>
    </div>
  )
}

export function Cursor() {
  const [p, setP] = useState({ x: -50, y: -50 })
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    setOn(true); document.documentElement.classList.add('cursor-on')
    const m = (e: PointerEvent) => setP({ x: e.clientX, y: e.clientY })
    addEventListener('pointermove', m)
    return () => { removeEventListener('pointermove', m); document.documentElement.classList.remove('cursor-on') }
  }, [])
  if (!on) return null
  return <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] h-6 w-6 rounded-full border border-cyan/70 mix-blend-screen transition-transform duration-100"
    style={{ transform: `translate(${p.x - 12}px,${p.y - 12}px)` }} />
}

// Renders nothing if a child (the WebGL scenes) throws, e.g. on devices without WebGL.
export class Safe extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false }
  static getDerivedStateFromError() { return { bad: true } }
  render() { return this.state.bad ? null : this.props.children }
}
