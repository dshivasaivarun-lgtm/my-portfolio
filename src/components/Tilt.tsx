import { useRef, type ReactNode } from 'react'
export default function Tilt({ children, className = '', max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const r = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = r.current!, b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateZ(0)`
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`); el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const leave = () => { r.current!.style.transform = '' }
  return <div ref={r} onPointerMove={move} onPointerLeave={leave} className={`transition-transform duration-200 will-change-transform [transform-style:preserve-3d] ${className}`}>{children}</div>
}
