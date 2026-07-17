import { profile } from '../data/profile'
import Reveal from '../components/Reveal'
import { IconMail, IconLinkedIn, IconGitHub, IconDownload } from '../components/Icons'
import './Content.css'

export default function Contact() {
  return (
    <section id="contact" className="section hexbg contact">
      <Reveal><p className="section-label">// Comms Channel</p></Reveal>
      <Reveal delay={0.05}><h2 className="section-title">Let’s <span className="accent">Connect</span></h2></Reveal>

      <Reveal delay={0.1} className="contact__console glass glass--edge">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
        <p className="contact__lead">Open to AI Product Management internships. Hit a channel below.</p>

        <div className="contact__grid">
          <a className="contact__btn glass glass-sweep" href={`mailto:${profile.email}`}>
            <span className="contact__btn-icon"><IconMail width={15} height={15} /></span> Email
          </a>
          <a className="contact__btn glass glass-sweep" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            <span className="contact__btn-icon"><IconLinkedIn width={15} height={15} /></span> LinkedIn
          </a>
          <a className="contact__btn glass glass-sweep" href={profile.links.github} target="_blank" rel="noreferrer">
            <span className="contact__btn-icon"><IconGitHub width={15} height={15} /></span> GitHub
          </a>
        </div>

        <a className="omni-btn pink contact__resume" href={profile.resumeFile} download>
          <IconDownload /> Download Résumé
        </a>
      </Reveal>

      <footer className="contact__footer">
        <span>{profile.name}</span> · <span>{profile.role}</span> · Built with an Omnitrix 🟢
      </footer>
    </section>
  )
}
