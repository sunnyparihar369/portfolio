import { achievements, certifications } from '../data/achievements'
import Reveal from '../components/Reveal'
import './Content.css'

export default function Achievements() {
  return (
    <section id="achievements" className="section hexbg">
      <Reveal><p className="section-label">// Unlocked</p></Reveal>
      <Reveal delay={0.05}><h2 className="section-title">Badges &amp; <span className="accent">Certifications</span></h2></Reveal>

      <div className="badges">
        {achievements.map((a, i) => (
          <Reveal as="div" delay={i * 0.08} className="badges__tile" key={a.id}>
            <span className="badges__icon">{a.icon}</span>
            <h3 className="badges__title">{a.title}</h3>
            <p className="badges__detail">{a.detail}</p>
          </Reveal>
        ))}
      </div>

      <Reveal><h3 className="badges__subhead">Certifications</h3></Reveal>
      <div className="badges badges--certs">
        {certifications.map((c, i) => (
          <Reveal as="div" delay={i * 0.08} className="badges__tile badges__tile--cert" key={c.id}>
            <span className="badges__icon">{c.icon}</span>
            <h3 className="badges__title">{c.title}</h3>
            {c.issuer && <p className="badges__detail">{c.issuer}</p>}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
