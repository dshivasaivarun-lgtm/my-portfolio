import { lazy, Suspense, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Skills, Projects, Journey, Contact } from './components/Sections'
import { Loader, Safe, ScrollBar } from './components/Bits'

const Particles = lazy(() => import('./components/Particles'))

export default function App() {
  const [ready, setReady] = useState(false)
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches
  useEffect(() => {
    const img = new Image(); img.src = '/photo.jpg'
    const go = () => setTimeout(() => setReady(true), reduce ? 0 : 500)
    img.decode().then(go, go)
  }, [reduce])
  return (
    <>
      <Safe><Suspense fallback={null}><Particles reduce={reduce} /></Suspense></Safe><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[200] focus:bg-cyan focus:px-4 focus:py-2 focus:font-bold focus:text-ink">Skip to content</a><Loader done={ready} /><ScrollBar /><Nav />
      <main id="main" className="md:pl-[50px]"><Hero reduce={reduce} ready={ready} /><About /><Skills /><Projects /><Journey /><Contact /></main>
    </>
  )
}
