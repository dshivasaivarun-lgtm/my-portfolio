import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Equal } from 'lucide-react'
import { profile } from '../data'
import { Safe } from './Bits'
const Scene = lazy(() => import('./Scene'))

export default function Hero({ reduce, ready }: { reduce: boolean; ready: boolean }) {
  const up = (d: number) => ({ initial: { opacity: 0, y: reduce ? 0 : 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { delay: d, duration: 0.8, ease: 'easeOut' as const } })
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 py-20 sm:pl-28">
          <div aria-hidden className="absolute left-0 top-0 hidden h-full w-56 border-y-[3rem] border-l-[4rem] border-violet/90 sm:block" />
          <motion.h1 {...up(0.2)} className="relative text-5xl font-black leading-[1.02] sm:text-6xl xl:text-7xl">{profile.name}</motion.h1>
          <motion.p {...up(0.35)} className="relative mt-5 max-w-md text-xl font-medium text-white/90">{profile.headline}</motion.p>
          <motion.p {...up(0.45)} className="relative mt-3 max-w-md text-white/60">{profile.tagline}</motion.p>
          <motion.div {...up(0.6)} className="relative mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-3 border-2 border-white px-6 py-3 font-bold transition hover:bg-white hover:text-ink">Explore my work<Equal size={18} /></a>
            <a href="/resume.pdf" download="Shiva_Sai_Varun_Resume.pdf" className="inline-flex items-center gap-2 bg-cyan px-6 py-3 font-bold text-ink transition hover:brightness-110"><Download size={18} />Download resume</a>
          </motion.div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="pointer-events-none absolute -inset-[28%] z-0"><Safe><Suspense fallback={null}><Scene reduce={reduce} /></Suspense></Safe></div>
          <div aria-hidden className="absolute -bottom-5 -right-5 z-[1] h-2/3 w-2/3 bg-violet" />
          <div className="relative z-10 aspect-[6/7] overflow-hidden border border-white/20 bg-black">
            <img src="/photo.jpg" alt="Portrait of Shiva Sai Varun Dharoor" width={900} height={940} fetchPriority="high" className="h-full w-full object-cover object-[50%_15%]" />
          </div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/50 sm:block"><ArrowDown className="animate-bounce" size={22} /></a>
    </section>
  )
}
