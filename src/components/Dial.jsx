import { useEffect, useRef, useState, useCallback } from 'react'
import './Dial.css'

// Reusable Omnitrix rotary dial. Renders `items` around a ring; the slot at the
// top (12 o'clock) is "selected". Supports drag-to-spin, prev/next buttons,
// arrow keys, and a green "transformation" flash on change.
export default function Dial({ items, activeIndex, onChange, accentIcon = '⚙', reducedMotion, tilt = false }) {
  const n = items.length
  const step = 360 / n
  // rotation so that activeIndex sits at top: top = -90deg in our coordinate math
  const rotation = -activeIndex * step
  const [flash, setFlash] = useState(false)
  const dragState = useRef(null)
  const ringRef = useRef(null)

  const go = useCallback((dir) => {
    onChange((activeIndex + dir + n) % n)
    if (!reducedMotion) { setFlash(true); setTimeout(() => setFlash(false), 360) }
  }, [activeIndex, n, onChange, reducedMotion])

  // keyboard
  const onKey = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(-1) }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(1) }
  }

  // drag to rotate
  useEffect(() => {
    const el = ringRef.current
    if (!el) return
    const center = () => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 } }
    const angleOf = (px, py) => { const c = center(); return Math.atan2(py - c.y, px - c.x) * (180 / Math.PI) }

    const down = (e) => {
      const p = e.touches ? e.touches[0] : e
      dragState.current = { startAngle: angleOf(p.clientX, p.clientY), startIndex: activeIndex, moved: false }
    }
    const move = (e) => {
      if (!dragState.current) return
      const p = e.touches ? e.touches[0] : e
      const delta = angleOf(p.clientX, p.clientY) - dragState.current.startAngle
      const steps = Math.round(delta / step)
      if (steps !== 0) {
        const next = (dragState.current.startIndex + steps) % n
        const norm = (next + n) % n
        if (norm !== activeIndex) { onChange(norm); dragState.current.moved = true }
      }
    }
    const up = () => { dragState.current = null }

    el.addEventListener('mousedown', down)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    el.addEventListener('touchstart', down, { passive: true })
    window.addEventListener('touchmove', move, { passive: true })
    window.addEventListener('touchend', up)
    return () => {
      el.removeEventListener('mousedown', down)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
      el.removeEventListener('touchstart', down)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('touchend', up)
    }
  }, [activeIndex, n, step, onChange])

  return (
    <div className={`dial ${flash ? 'dial--flash' : ''} ${tilt ? 'dial--tilt' : ''}`} tabIndex={0} onKeyDown={onKey} role="listbox" aria-label="Rotary selector">
      <button className="dial__arrow dial__arrow--left" onClick={() => go(-1)} aria-label="Previous">‹</button>

      <div className="dial__wheel" ref={ringRef}>
        {tilt && (
          <svg className={`dial__bolts ${flash ? 'is-firing' : ''}`} viewBox="0 0 340 340" aria-hidden="true">
            <path d="M170 8 L150 120 L185 120 L120 250" />
            <path d="M332 170 L220 150 L220 185 L90 120" />
            <path d="M170 332 L190 220 L155 220 L220 90" />
            <path d="M8 170 L120 190 L120 155 L250 220" />
          </svg>
        )}
        <div className="dial__ring" style={{ transform: `rotate(${rotation}deg)`, transition: reducedMotion ? 'none' : 'transform 0.5s cubic-bezier(.2,.8,.2,1)' }}>
          {items.map((it, i) => {
            const a = i * step
            const isActive = i === activeIndex
            return (
              <button
                key={it.id}
                className={`dial__slot ${isActive ? 'is-active' : ''}`}
                style={{ transform: `rotate(${a}deg) translate(0, -140px) rotate(${-a - rotation}deg)` }}
                onClick={() => onChange(i)}
                aria-selected={isActive}
                role="option"
                title={it.name}
              >
                <span className="dial__slot-icon">{it.icon}</span>
              </button>
            )
          })}
        </div>

        {/* center faceplate */}
        <div className="dial__core">
          <div className="dial__core-face">
            <span className="dial__core-icon">{accentIcon}</span>
          </div>
          <div className="dial__pointer" />
        </div>
      </div>

      <button className="dial__arrow dial__arrow--right" onClick={() => go(1)} aria-label="Next">›</button>
    </div>
  )
}
