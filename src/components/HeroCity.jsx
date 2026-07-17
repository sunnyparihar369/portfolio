import { useEffect, useRef } from 'react'
import './HeroCity.css'

// Neon-green cyberpunk city for the hero backdrop. Pure SVG + CSS, sits behind
// the 3D omnitrix and the text (z-index: -1). Three parallax depth layers +
// billboards, beacons, rising embers, a horizontal road and reflective cars.
const VIEW_W = 1440
const VIEW_H = 520

const WIDTHS = [46, 60, 38, 72, 52, 44, 66, 56, 40, 64, 50, 70, 42, 58, 48, 68, 44, 62, 50, 54, 36, 64, 48, 58]
const HEIGHTS = [150, 210, 130, 240, 170, 140, 260, 190, 120, 230, 160, 205, 135, 220, 175, 250, 140, 215, 165, 195, 125, 235, 155, 200]

function makeRow(seed, scale, spacing) {
  const arr = []
  let x = -30
  let i = seed
  while (x < VIEW_W + 30) {
    const w = WIDTHS[i % WIDTHS.length] * scale
    const h = HEIGHTS[i % HEIGHTS.length] * scale
    arr.push({ x, w, h })
    x += w + spacing
    i++
  }
  return arr
}

const far = makeRow(6, 0.72, 3)
const mid = makeRow(3, 0.92, 6)
const near = makeRow(0, 1.15, 13)

function windowsFor(b, idx) {
  const cols = Math.max(2, Math.floor(b.w / 20))
  const rows = Math.max(3, Math.floor(b.h / 40))
  const winW = 5
  const winH = 8
  const gapX = (b.w - cols * winW) / (cols + 1)
  const gapY = 16
  const wins = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wy = VIEW_H - b.h + 14 + r * (winH + gapY)
      if (wy > VIEW_H - 14) continue
      const seed = r * 7 + c * 3 + idx * 5
      const on = seed % 4 !== 0
      const flicker = seed % 13 === 0
      wins.push(
        <rect
          key={`${r}-${c}`}
          x={b.x + gapX + c * (winW + gapX)}
          y={wy}
          width={winW}
          height={winH}
          className={`city__win${on ? ' city__win--on' : ''}${flicker ? ' city__win--flicker' : ''}`}
          style={flicker ? { animationDelay: `${(seed % 7) * 0.6}s` } : undefined}
        />,
      )
    }
  }
  return wins
}

function Buildings({ rows, layer, detail }) {
  const fill = layer === 'far' ? 'url(#bldgBack)' : 'url(#bldgFace)'
  return (
    <svg className={`city__layer city__layer--${layer}`} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="bldgFace" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d4426" />
          <stop offset="0.5" stopColor="#062a17" />
          <stop offset="1" stopColor="#02160c" />
        </linearGradient>
        <linearGradient id="bldgBack" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#062012" />
          <stop offset="1" stopColor="#010f09" />
        </linearGradient>
      </defs>
      {rows.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={VIEW_H - b.h} width={b.w} height={b.h} fill={fill} className={`city__bldg city__bldg--${layer}`} />
          {detail && windowsFor(b, i)}
          {detail && i % 5 === 0 && (
            <>
              <line className="city__antenna" x1={b.x + b.w / 2} y1={VIEW_H - b.h} x2={b.x + b.w / 2} y2={VIEW_H - b.h - 28} />
              <circle className="city__beacon" cx={b.x + b.w / 2} cy={VIEW_H - b.h - 30} r="2.4" style={{ animationDelay: `${(i % 4) * 0.4}s` }} />
            </>
          )}
        </g>
      ))}
    </svg>
  )
}

const CARS = [
  { top: 60, scale: 0.55, dur: 12, rev: false, delay: 0 },
  { top: 66, scale: 0.72, dur: 14, rev: true, delay: 3 },
  { top: 73, scale: 0.92, dur: 8.5, rev: false, delay: 1.5 },
  { top: 82, scale: 1.18, dur: 6.5, rev: true, delay: 4.5 },
  { top: 69, scale: 0.8, dur: 10.5, rev: false, delay: 6.5 },
]

function Car({ c }) {
  return (
    <div
      className={`car${c.rev ? ' car--rev' : ''}`}
      style={{ top: `${c.top}%`, '--scale': c.scale, '--dur': `${c.dur}s`, '--delay': `${c.delay}s` }}
    >
      <div className="car__cabin" />
      <div className="car__body" />
      <div className="car__wheel car__wheel--r" />
      <div className="car__wheel car__wheel--f" />
      <div className="car__tail" />
      <div className="car__head" />
    </div>
  )
}

export default function HeroCity() {
  const ref = useRef()

  // subtle mouse parallax on the depth layers
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    let raf
    const target = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const loop = () => {
      cur.x += (target.x - cur.x) * 0.06
      cur.y += (target.y - cur.y) * 0.06
      if (ref.current) {
        ref.current.style.setProperty('--px', cur.x.toFixed(3))
        ref.current.style.setProperty('--py', cur.y.toFixed(3))
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <div className="city" aria-hidden="true" ref={ref}>
      <div className="city__stars" />

      <Buildings rows={far} layer="far" detail={false} />
      <Buildings rows={mid} layer="mid" detail={false} />
      <Buildings rows={near} layer="near" detail />

      {/* haze at the horizon */}
      <div className="city__fog" />

      {/* flat horizontal road — cars drive left/right across it */}
      <div className="city__ground">
        <div className="city__horizon" />
        <div className="city__road-sheen" />
        <span className="rlane rlane--edge rlane--edge-top" />
        <span className="rlane rlane--dash rlane--l1" />
        <span className="rlane rlane--dash rlane--l2" />
        <span className="rlane rlane--edge rlane--edge-bottom" />
      </div>

      <div className="city__traffic">
        {CARS.map((c, i) => (
          <Car key={i} c={c} />
        ))}
      </div>

      {/* rising embers for atmosphere */}
      <div className="city__embers">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 8.3) % 100}%`,
              '--d': `${6 + (i % 5)}s`,
              '--delay': `${i % 6}s`,
              '--drift': `${(i % 2 ? 1 : -1) * (16 + (i % 3) * 8)}px`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
