import { useState } from 'react'
import DialSlot from '../components/DialSlot'
import HologramCard from '../components/HologramCard'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'
import './DialSection.css'

export default function ProjectsDial({ reducedMotion, tier }) {
  const [active, setActive] = useState(0)
  return (
    <section id="projects" className="dialsec dialsec--alt hexbg">
      <div className="dialsec__inner section">
        <Reveal><p className="section-label">// Dial 02 — Project Archive</p></Reveal>
        <Reveal delay={0.05}><h2 className="section-title">The <span className="accent">Projects Dial</span></h2></Reveal>
        <div className="dialsec__grid dialsec__grid--rev">
          <HologramCard kind="project" data={projects[active]} />
          <DialSlot id="omni-anchor-projects" items={projects} activeIndex={active} onChange={setActive} reducedMotion={reducedMotion} fallback={tier === 'low'} />
        </div>
        <p className="dialsec__hint">Use ‹ › or arrow keys to rotate the Omnitrix through projects.</p>
      </div>
    </section>
  )
}
