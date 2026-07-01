import { profile } from '../data/profile'
import Reveal from '../components/Reveal'
import './Content.css'

export default function Contact() {
  return (
    <section id="contact" className="section hexbg contact">
      <Reveal><p className="section-label">// Comms Channel</p></Reveal>
      <Reveal delay={0.05}><h2 className="section-title">Let’s <span className="accent">Connect</span></h2></Reveal>
      <Reveal delay={0.1}><p className="contact__lead">Open to AI Product Management internships. Hit a channel below.</p></Reveal>

      <div className="contact__grid">
        <a className="contact__btn" href={`mailto:${profile.email}`}>
          <span className="contact__btn-icon">✉</span> Email
        </a>
        <a className="contact__btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
          <span className="contact__btn-icon">in</span> LinkedIn
        </a>
        <a className="contact__btn" href={profile.links.github} target="_blank" rel="noreferrer">
          <span className="contact__btn-icon">⌥</span> GitHub
        </a>
      </div>

      <a className="omni-btn contact__resume" href={profile.resumeFile} download>
        ⤓ Download Résumé
      </a>

      <footer className="contact__footer">
        <span>{profile.name}</span> · <span>{profile.role}</span> · Built with an Omnitrix 🟢
      </footer>
    </section>
  )
}
