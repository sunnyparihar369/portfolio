import { profile } from '../data/profile'
import Reveal from '../components/Reveal'
import PixelHero from '../components/PixelHero'
import './Content.css'

export default function About() {
  return (
    <section id="about" className="section hexbg">
      <Reveal><p className="section-label">// Identity File</p></Reveal>
      <Reveal delay={0.05}><h2 className="section-title">Plumber <span className="accent">Profile</span></h2></Reveal>

      <Reveal dir="left" className="badge">
        <div className="badge__photo">
          <PixelHero className="badge__pixel" />
        </div>
        <div className="badge__body">
          <div className="badge__row"><span className="badge__k">NAME</span><span className="badge__v">{profile.name}</span></div>
          <div className="badge__row"><span className="badge__k">CLASS</span><span className="badge__v">{profile.role}</span></div>
          <div className="badge__row"><span className="badge__k">BASE</span><span className="badge__v">{profile.location}</span></div>
          <div className="badge__row"><span className="badge__k">ACADEMY</span><span className="badge__v">{profile.education.school}</span></div>
          <div className="badge__row"><span className="badge__k">TRACK</span><span className="badge__v">{profile.education.degree} · {profile.education.cgpa}</span></div>
          <div className="badge__row"><span className="badge__k">STATUS</span><span className="badge__v">{profile.education.note} · {profile.education.dates}</span></div>
        </div>
      </Reveal>

      <Reveal dir="up" delay={0.1} className="about__bio">
        {profile.about.map((p, i) => <p key={i}>{p}</p>)}
      </Reveal>
    </section>
  )
}
