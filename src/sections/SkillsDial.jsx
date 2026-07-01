import { useState } from 'react'
import DialSlot from '../components/DialSlot'
import HologramCard from '../components/HologramCard'
import Reveal from '../components/Reveal'
import { skills } from '../data/skills'
import './DialSection.css'

export default function SkillsDial({ reducedMotion, tier }) {
  const [active, setActive] = useState(0)
  return (
    <section id="skills" className="dialsec hexbg">
      <div className="dialsec__inner section">
        <Reveal><p className="section-label">// Dial 01 — Skill Matrix</p></Reveal>
        <Reveal delay={0.05}><h2 className="section-title">The <span className="accent">Skills Dial</span></h2></Reveal>
        <div className="dialsec__grid">
          <DialSlot id="omni-anchor-skills" items={skills} activeIndex={active} onChange={setActive} reducedMotion={reducedMotion} fallback={tier === 'low'} />
          <HologramCard kind="skill" data={skills[active]} />
        </div>
        <p className="dialsec__hint">Use ‹ › or arrow keys to rotate the Omnitrix through skills.</p>
      </div>
    </section>
  )
}
