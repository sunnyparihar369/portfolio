import { useEffect, useRef } from 'react'
import './CustomCursor.css'

// Desktop-only omni reticle cursor: a lagging ring + precise dot. The ring
// swells and turns pink over interactive elements; .omni-btn get a magnetic pull.
export default function CustomCursor() {
  const ring = useRef()
  const dot = useRef()

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    document.body.classList.add('has-cursor')
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const rpos = { ...pos }
    let magnet = null

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`

      const btn = e.target.closest?.('.omni-btn')
      if (btn) {
        const r = btn.getBoundingClientRect()
        const mx = e.clientX - (r.left + r.width / 2)
        const my = e.clientY - (r.top + r.height / 2)
        btn.style.transform = `translate(${(mx * 0.25).toFixed(1)}px, ${(my * 0.4).toFixed(1)}px)`
        magnet = btn
      } else if (magnet) {
        magnet.style.transform = ''
        magnet = null
      }
    }

    const onOver = (e) => {
      const hot = e.target.closest?.('a, button, .tilt, .navrail__dot, [role="listbox"], input')
      ring.current?.classList.toggle('cursor__ring--hot', !!hot)
    }

    let raf
    const loop = () => {
      rpos.x += (pos.x - rpos.x) * 0.18
      rpos.y += (pos.y - rpos.y) * 0.18
      if (ring.current) ring.current.style.transform = `translate(${rpos.x}px, ${rpos.y}px)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.body.classList.remove('has-cursor')
      if (magnet) magnet.style.transform = ''
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor__ring" aria-hidden="true" />
      <div ref={dot} className="cursor__dot" aria-hidden="true" />
    </>
  )
}
