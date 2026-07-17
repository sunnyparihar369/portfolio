import './MobileNav.css'

const LINKS = [
  { id: 'hero', label: 'Home', icon: '⌂' },
  { id: 'skills', label: 'Skills', icon: '◈' },
  { id: 'projects', label: 'Projects', icon: '⊞' },
  { id: 'about', label: 'About', icon: '◎' },
  { id: 'contact', label: 'Contact', icon: '✉' },
]

export default function MobileNav() {
  return (
    <nav className="mobilenav" aria-label="Mobile navigation">
      {LINKS.map((l) => (
        <a key={l.id} href={`#${l.id}`} className="mobilenav__link" title={l.label}>
          <span className="mobilenav__icon">{l.icon}</span>
          <span className="mobilenav__label">{l.label}</span>
        </a>
      ))}
    </nav>
  )
}
