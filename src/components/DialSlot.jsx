import FauxOmnitrix from './FauxOmnitrix'
import './DialSlot.css'

// A slot where the shared 3D Omnitrix lands and acts as a dial. The empty
// anchor div defines the target box for OmnitrixScene; the controls cycle the
// active item and fire an "omni-spin" impulse so the 3D dial spins on change.
export default function DialSlot({ id, items, activeIndex, onChange, reducedMotion, fallback = false }) {
  const n = items.length
  const go = (dir) => {
    onChange((activeIndex + dir + n) % n)
    if (!reducedMotion && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('omni-spin'))
    }
  }
  const onKey = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(-1) }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(1) }
  }

  return (
    <div className="dialslot" tabIndex={0} onKeyDown={onKey} role="listbox" aria-label="Omnitrix selector">
      <button className="dialslot__arrow" onClick={() => go(-1)} aria-label="Previous">‹</button>

      <div className="dialslot__center">
        {/* the 3D Omnitrix flies here */}
        <div id={id} className="dialslot__anchor" aria-hidden="true">
          {fallback && <FauxOmnitrix />}
        </div>
        <div className="dialslot__readout">
          <span className="dialslot__index">{String(activeIndex + 1).padStart(2, '0')}</span>
          <span className="dialslot__count">/ {String(n).padStart(2, '0')}</span>
        </div>
        <div className="dialslot__fx" key={activeIndex}>
          <div className="dialslot__label">{items[activeIndex].name}</div>
          <div className="dialslot__glow" aria-hidden="true" />
        </div>
      </div>

      <button className="dialslot__arrow" onClick={() => go(1)} aria-label="Next">›</button>
    </div>
  )
}
