import { useEffect, useState } from 'react'
import './NavRail.css'

const LINKS = [
  { id: 'hero', label: 'Omnitrix' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Badges' },
  { id: 'contact', label: 'Contact' },
]

export default function NavRail() {
  const [active, setActive] = useState('hero')

  // Light up the dot for whichever section is crossing the viewport's middle band.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!sections.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  return (
    <nav className="navrail" aria-label="Section navigation">
      {LINKS.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          className={`navrail__dot${active === l.id ? ' navrail__dot--active' : ''}`}
          title={l.label}
          aria-current={active === l.id ? 'true' : undefined}
        >
          <span className="navrail__label">{l.label}</span>
        </a>
      ))}
    </nav>
  )
}
