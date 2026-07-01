import FauxOmnitrix from '../components/FauxOmnitrix'
import { profile } from '../data/profile'
import './Hero.css'

export default function Hero({ tier }) {
  return (
    <section id="hero" className="hero hexbg">
      <div className="hero__stage">
        {/* the shared 3D Omnitrix (OmnitrixScene) flies to this anchor; low-power
            devices get the CSS fallback instead */}
        <div id="omni-anchor-hero" className="hero__anchor" aria-hidden="true">
          {tier === 'low' && <FauxOmnitrix />}
        </div>
      </div>

      <div className="hero__overlay">
        <p className="hero__eyebrow">// OMNITRIX ONLINE</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__tag">{profile.tagline}</p>
        <div className="hero__cta">
          <a className="omni-btn" href="#skills">⚙ Skills Dial</a>
          <a className="omni-btn ghost" href="#projects">🛸 Projects Dial</a>
        </div>
        <a className="hero__scroll" href="#skills" aria-label="Scroll down">▼</a>
      </div>
    </section>
  )
}
