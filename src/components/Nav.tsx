import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { profile } from '../data'
const links = ['about', 'skills', 'projects', 'journey', 'contact']
const ids = ['home', ...links]
export default function Nav() {
  const [active, setActive] = useState('home'); const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    const s = () => setSolid(scrollY > 40); s(); addEventListener('scroll', s, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', s) }
  }, [])
  const n = ids.indexOf(active) + 1
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-ink/85 backdrop-blur' : ''}`}>
        <nav aria-label="Primary" className="flex items-stretch justify-between">
          <a href="#home" className="bg-black px-6 py-5 text-lg font-black tracking-wide md:w-[150px]">VARUN<span className="text-cyan">.</span></a>
          <ul className="hidden items-center gap-7 pr-4 md:flex">
            {links.map(l => (
              <li key={l}><a href={`#${l}`} aria-current={active === l ? 'page' : undefined}
                className={`border-b-2 pb-1 text-xs font-bold uppercase tracking-wider transition-colors ${active === l ? 'border-cyan text-white' : 'border-transparent text-white/60 hover:text-white'}`}>{l}</a></li>))}
            <li><a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="bg-cyan px-3 py-1.5 text-xs font-bold text-ink">{profile.phone}</a></li>
          </ul>
          <button className="px-5 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </nav>
        {open && <ul className="bg-black p-2 md:hidden">{links.map(l => <li key={l}><a onClick={() => setOpen(false)} href={`#${l}`} className="block px-4 py-3 font-bold uppercase">{l}</a></li>)}</ul>}
      </header>
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-[50px] flex-col items-center justify-end gap-5 bg-black pb-10 md:flex">
        {[[Linkedin, profile.linkedin, 'LinkedIn'], [Github, profile.github, 'GitHub'], [Mail, `mailto:${profile.email}`, 'Email']].map(([I, h, l]) => {
          const Icon = I as typeof Mail
          return <a key={l as string} href={h as string} target="_blank" rel="noreferrer" aria-label={l as string} className="text-white/50 transition hover:text-cyan"><Icon size={18} /></a>
        })}
      </aside>
      <p aria-hidden className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 text-xs tracking-[.5em] text-white/45 [writing-mode:vertical-rl] lg:block">SOFTWARE ENGINEERING · AI/ML</p>
      <div aria-label={`Section ${n} of ${ids.length}`} className="fixed bottom-0 right-6 z-40 hidden bg-black px-6 py-4 text-4xl font-black text-cyan sm:block">
        {String(n).padStart(2, '0')} <span className="text-white">/</span><span className="text-sm text-white/60">{String(ids.length).padStart(2, '0')}</span>
      </div>
    </>
  )
}
