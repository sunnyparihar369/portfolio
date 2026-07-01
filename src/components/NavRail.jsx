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
  return (
    <nav className="navrail" aria-label="Section navigation">
      {LINKS.map((l) => (
        <a key={l.id} href={`#${l.id}`} className="navrail__dot" title={l.label}>
          <span className="navrail__label">{l.label}</span>
        </a>
      ))}
    </nav>
  )
}
