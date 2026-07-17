import { achievements, certifications } from '../data/achievements'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import './Content.css'

export default function Achievements() {
  return (
    <section id="achievements" className="section hexbg">
      <Reveal><p className="section-label">// Unlocked</p></Reveal>
      <Reveal delay={0.05}><h2 className="section-title">Badges &amp; <span className="accent">Certifications</span></h2></Reveal>

      <div className="badges">
        {achievements.map((a, i) => (
          <Tilt key={a.id}>
            <Reveal as="div" delay={i * 0.08} className="badges__tile glass glass--edge">
              <span className="corner tl" />
              <span className="corner br" />
              <span className="badges__icon">{a.icon}</span>
              <h3 className="badges__title">{a.title}</h3>
              <p className="badges__detail">{a.detail}</p>
            </Reveal>
          </Tilt>
        ))}
      </div>

      <Reveal><h3 className="badges__subhead">Certifications</h3></Reveal>
      <div className="badges badges--certs">
        {certifications.map((c, i) => (
          <Tilt key={c.id}>
            <Reveal as="div" delay={i * 0.08} className="badges__tile badges__tile--cert glass glass-sweep">
              <span className="badges__icon">{c.icon}</span>
              <h3 className="badges__title">{c.title}</h3>
              {c.issuer && <p className="badges__detail">{c.issuer}</p>}
            </Reveal>
          </Tilt>
        ))}
      </div>
    </section>
  )
}
