import { profile } from '../data/profile'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import PixelHero from '../components/PixelHero'
import './Content.css'

const ROWS = [
  ['NAME', profile.name],
  ['CLASS', profile.role],
  ['BASE', profile.location],
  ['ACADEMY', profile.education.school],
  ['TRACK', `${profile.education.degree} · ${profile.education.cgpa}`],
  ['STATUS', `${profile.education.note} · ${profile.education.dates}`],
]

const CHIPS = ['Dakshana Scholar', 'Student Founder', 'AI Product Builder', '3 Apps Shipped']

export default function About() {
  return (
    <section id="about" className="section hexbg">
      <Reveal><p className="section-label">// Identity File</p></Reveal>
      <Reveal delay={0.05}><h2 className="section-title">Plumber <span className="accent">Profile</span></h2></Reveal>

      <div className="about__grid">
        <Reveal dir="right" className="about__cardwrap">
          <Tilt className="idcard glass glass--edge" max={6}>
            <span className="corner tl" />
            <span className="corner br" />
            <div className="idcard__scan" />
            <div className="idcard__photo">
              <PixelHero className="badge__pixel" />
            </div>
            <div className="idcard__body">
              {ROWS.map(([k, v]) => (
                <div className="idrow" key={k}>
                  <span className="idrow__k">{k}</span>
                  <span className="idrow__v">{v}</span>
                </div>
              ))}
            </div>
          </Tilt>
        </Reveal>

        <Reveal dir="up" delay={0.12} className="about__bio glass">
          <span className="corner tr" />
          <span className="corner bl" />
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          <div className="about__chips">
            {CHIPS.map((c) => <span className="chip" key={c}>{c}</span>)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
