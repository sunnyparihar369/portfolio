import { experience } from '../data/achievements'
import Reveal from '../components/Reveal'
import './Content.css'

export default function Experience() {
  return (
    <section id="experience" className="section hexbg">
      <Reveal><p className="section-label">// Mission Log</p></Reveal>
      <Reveal delay={0.05}><h2 className="section-title">Field <span className="accent">Experience</span></h2></Reveal>

      <div className="timeline">
        {experience.map((e, idx) => (
          <Reveal as="div" dir="left" delay={idx * 0.1} className="timeline__item" key={e.id}>
            <div className="timeline__dot" />
            <div className="timeline__card">
              <div className="timeline__top">
                <h3 className="timeline__org">{e.org}</h3>
                <span className="timeline__dates">{e.dates}</span>
              </div>
              <p className="timeline__role">{e.role} · {e.location}</p>
              <ul className="timeline__bullets">
                {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
