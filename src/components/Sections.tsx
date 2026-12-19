import { useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, ScanSearch, Send, Users } from 'lucide-react'
import { about, facts, profile, projects, skills, timeline } from '../data'
import Tilt from './Tilt'
import Constellation from './Constellation'

const fade = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } }
const still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches
function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [6, 0])
  const scale = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [0.98, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.6], still ? [1, 1] : [0.35, 1])
  return (
    <section id={id} ref={ref} className="mx-auto max-w-6xl px-5 py-24 [perspective:1200px]">
      <motion.div style={{ rotateX, scale, opacity, transformOrigin: '50% 100%' }}>
        <div className="mb-12 max-w-2xl"><h2 className="border-l-8 border-cyan pl-4 text-4xl font-black sm:text-5xl">{title}</h2>{lead && <p className="mt-3 text-white/60">{lead}</p>}</div>
        {children}
      </motion.div>
    </section>
  )
}

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <motion.div {...fade} className="space-y-5 text-lg leading-relaxed text-white/75">{about.map(p => <p key={p}>{p}</p>)}</motion.div>
        <motion.dl {...fade} className="glass gborder h-fit space-y-4 rounded-none p-6">
          {facts.map(([k, v]) => (
            <div key={k}><dt className="text-sm text-white/45">{k}</dt><dd className="font-medium">{v}</dd></div>))}
        </motion.dl>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" lead="What I work with, as listed on my resume.">
      <Constellation />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((c, i) => (
          <motion.div key={c.title} {...fade} transition={{ duration: 0.6, delay: i * 0.05 }}>
            <Tilt max={3} className="glass gborder h-full rounded-none p-6">
              <h3 className="mb-4 text-xl font-bold">{c.title}</h3>
              <ul className="flex flex-wrap gap-2">{c.items.map(s => <li key={s} className="rounded-none border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80 transition hover:border-cyan/60 hover:text-cyan">{s}</li>)}</ul>
            </Tilt>
          </motion.div>))}
      </div>
    </Section>
  )
}

const icons = [ScanSearch, CalendarCheck, MapPin, Users]
export function Projects() {
  return (
    <Section id="projects" title="Projects" lead="Four builds across computer vision, full-stack, Android and real-time systems.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const Icon = icons[i % icons.length]
          return (
            <motion.article key={p.name} {...fade}>
              <Tilt max={4} className="glass gborder group flex h-full flex-col rounded-none">
                <div className="relative h-36 overflow-hidden rounded-none" style={{ background: `radial-gradient(circle at var(--mx,50%) var(--my,50%),hsla(${72 + i * 10},75%,50%,.5),hsla(0,0%,14%,.6) 60%,transparent)` }}>
                  <div aria-hidden className="absolute inset-0 opacity-25" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
                  {p.status && <span className="absolute right-4 top-4 rounded-none bg-ink/70 px-3 py-1 text-xs">{p.status}</span>}
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-0 grid h-36 place-items-center [transform:translateZ(60px)]"><Icon size={48} strokeWidth={1.4} className="drop-shadow-[0_8px_16px_rgba(0,0,0,.5)]" /></div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-bold [transform:translateZ(28px)]">{p.name}</h3>
                  <p className="mt-2 text-white/65">{p.desc}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-white/70 marker:text-violet">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
                  <ul className="mt-5 flex flex-wrap gap-2 pt-1 [transform:translateZ(16px)]">{p.tech.map(t => <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-cyan">{t}</li>)}</ul>
                  {(p.github || p.demo) && <div className="mt-5 flex gap-5 text-sm font-bold text-cyan">
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><Github size={16} />Code</a>}
                    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><ExternalLink size={16} />Live demo</a>}
                  </div>}
                </div>
              </Tilt>
            </motion.article>)
        })}
      </div>
      <p className="mt-6 text-sm text-white/45">Source and demo links will appear here once they are public. See more on <a className="text-cyan underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>.</p>
    </Section>
  )
}

export function Journey() {
  return (
    <Section id="journey" title="Experience & education">
      <ol className="relative ml-3 border-l border-white/15">
        {timeline.map(t => (
          <motion.li key={t.title} {...fade} className="relative mb-10 pl-8 last:mb-0">
            <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-none bg-cyan shadow-[0_0_14px_#b6f02a]" />
            <p className="text-sm text-violet">{t.when}</p>
            <h3 className="text-2xl font-bold">{t.title}</h3>
            <p className="text-white/55">{t.org}</p>
            {t.points.length > 0 && <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-white/70">{t.points.map(p => <li key={p}>{p}</li>)}</ul>}
          </motion.li>))}
      </ol>
    </Section>
  )
}

export function Contact() {
  const [err, setErr] = useState<Record<string, string>>({}); const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle'); const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const form = e.currentTarget
    const f = new FormData(form), name = String(f.get('name')).trim(), email = String(f.get('email')).trim(), msg = String(f.get('message')).trim()
    const er: Record<string, string> = {}
    if (name.length < 2) er.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = 'Enter a valid email address.'
    if (msg.length < 10) er.message = 'Write at least 10 characters.'
    setErr(er); if (Object.keys(er).length) return
    if (endpoint) {
      setStatus('sending')
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name, email, message: msg }) })
        if (r.ok) form.reset(); setStatus(r.ok ? 'sent' : 'error')
      } catch { setStatus('error') }
      return
    }
    // No form service configured: open the visitor's own email app with the message prefilled.
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(msg + '\n\nReply to: ' + email)}`
    setStatus('mail')
  }
  const link = 'glass flex items-center gap-3 rounded-none px-4 py-3 transition hover:bg-white/10'
  const field = 'mt-1 w-full rounded-none border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyan'
  return (
    <Section id="contact" title="Let's talk" lead="Open to Software Engineering and AI/ML internships.">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <a className={link} href={`mailto:${profile.email}`}><Mail size={20} className="text-cyan" />{profile.email}</a>
          <a className={link} href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone size={20} className="text-cyan" />{profile.phone}</a>
          <a className={link} href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} className="text-cyan" />LinkedIn</a>
          <a className={link} href={profile.github} target="_blank" rel="noreferrer"><Github size={20} className="text-cyan" />GitHub</a>
        </div>
        <form onSubmit={submit} noValidate className="glass gborder space-y-4 rounded-none p-6">
          {(['name', 'email', 'message'] as const).map(k => (
            <div key={k}>
              <label htmlFor={k} className="text-sm capitalize text-white/70">{k}</label>
              {k === 'message' ? <textarea id={k} name={k} rows={4} className={field} aria-invalid={!!err[k]} aria-describedby={`${k}-e`} /> : <input id={k} name={k} type={k === 'email' ? 'email' : 'text'} className={field} aria-invalid={!!err[k]} aria-describedby={`${k}-e`} />}
              <p id={`${k}-e`} role="alert" className="mt-1 min-h-[1rem] text-sm text-rose-400">{err[k]}</p>
            </div>))}
          <button disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-none bg-cyan px-6 py-3 font-semibold text-ink"><Send size={18} />{endpoint ? (status === 'sending' ? 'Sending…' : 'Send message') : 'Open in email app'}</button>
          <p className="text-sm text-white/50" aria-live="polite">{status === 'sent' ? 'Message sent. Thank you, I will reply soon.' : status === 'error' ? `Could not send the message. Email me directly at ${profile.email}.` : status === 'mail' ? 'Your email app should open with the message ready to send.' : endpoint ? 'Your message is sent to my inbox through a form service.' : 'This opens your email app with the message filled in; nothing is stored on this site.'}</p>
        </form>
      </div>
      <footer className="mt-20 text-center text-sm text-white/40">© {new Date().getFullYear()} {profile.name}</footer>
    </Section>
  )
}
