import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useDeviceTier } from './hooks/useDeviceTier'
import BootSequence from './components/BootSequence'
import NavRail from './components/NavRail'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import MobileNav from './components/MobileNav'
import OmnitrixScene from './components/OmnitrixScene'
import Hero from './sections/Hero'
import SkillsDial from './sections/SkillsDial'
import ProjectsDial from './sections/ProjectsDial'
import About from './sections/About'
import Experience from './sections/Experience'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

export default function App() {
  const { tier, reducedMotion } = useDeviceTier()
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()
  const skipIntro = params.get('nointro') === '1'
  const capMode = params.get('cap') === '1'
  const bootSeen = typeof window !== 'undefined' && sessionStorage.getItem('omnitrix-booted') === '1'
  const [booted, setBooted] = useState(bootSeen || reducedMotion || skipIntro || capMode)

  const finishBoot = () => {
    sessionStorage.setItem('omnitrix-booted', '1')
    setBooted(true)
  }

  // Buttery smooth scrolling (disabled for reduced-motion). Anchor clicks are
  // intercepted so section jumps glide too, while still driving the 3D rig.
  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      if (!id || id.length <= 1) return
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el)
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [reducedMotion])

  // After the boot completes, honor a deep-link hash (e.g. /#projects).
  // Retry across a few frames so the 3D canvas/layout has time to settle.
  useEffect(() => {
    if (!booted) return
    const hash = window.location.hash
    if (!hash || hash.length <= 1) return
    const timers = [0, 250, 700, 1200].map((d) =>
      setTimeout(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
      }, d),
    )
    return () => timers.forEach(clearTimeout)
  }, [booted])

  return (
    <>
      {!booted && <BootSequence onComplete={finishBoot} reducedMotion={reducedMotion} />}
      {tier === 'high' && <OmnitrixScene reducedMotion={reducedMotion} />}
      <CustomCursor />
      <ScrollProgress />
      <NavRail />
      <MobileNav />
      <main className={capMode ? 'cap-mode' : ''} style={{ opacity: booted ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        <Hero tier={tier} reducedMotion={reducedMotion} active={booted} />
        <SkillsDial reducedMotion={reducedMotion} tier={tier} />
        <ProjectsDial reducedMotion={reducedMotion} tier={tier} />
        <About />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </>
  )
}
