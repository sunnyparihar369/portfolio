import { useState, useEffect } from 'react'
import { useDeviceTier } from './hooks/useDeviceTier'
import BootSequence from './components/BootSequence'
import NavRail from './components/NavRail'
import ScrollProgress from './components/ScrollProgress'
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
      <ScrollProgress />
      <NavRail />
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
