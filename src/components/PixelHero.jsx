import './PixelHero.css'

// Pixel-art hero avatar (Ben 10 style): spiky hair, green/black jacket,
// white tee, and a glowing Omnitrix on the wrist. Built from a char grid so
// it's easy to recolor or tweak. Each char maps to a palette colour below.
const PALETTE = {
  '.': null,
  H: '#1b1208', // hair
  F: '#f0c39a', // skin
  E: '#3cd84f', // green eyes
  J: '#2f9e44', // jacket green
  D: '#121212', // black trim
  S: '#e9f5ec', // white tee
  O: '#56ff5a', // omnitrix (glows)
  P: '#232a30', // pants
  B: '#0b0b0b', // boots
}

const GRID = [
  '......HHHH......',
  '....HHHHHHHH....',
  '...HHHHHHHHHH...',
  '...HHFFFFFFHH...',
  '...HFFFFFFFFH...',
  '...HFFEFFEFFH...',
  '...HFFFFFFFFH...',
  '...HFFFDDFFFH...',
  '.....FFFF.......',
  '...JJJJJJJJJJ...',
  '..JJJSSDDSSJJJ..',
  '..JJJSSDDSSJJJ..',
  '..OJJSSDDSSJJF..',
  '...FJSSDDSSJF...',
  '....SSDDDDSS....',
  '....PPPPPPPP....',
  '....PPP..PPP....',
  '....PPP..PPP....',
  '...BBBB..BBBB...',
]

const PX = 7 // pixel size

export default function PixelHero({ className = '' }) {
  const w = GRID[0].length * PX
  const h = GRID.length * PX
  const rects = []
  GRID.forEach((row, y) => {
    row.split('').forEach((ch, x) => {
      const fill = PALETTE[ch]
      if (!fill) return
      rects.push(
        <rect
          key={`${x}-${y}`}
          x={x * PX}
          y={y * PX}
          width={PX}
          height={PX}
          fill={fill}
          className={ch === 'O' ? 'pixelhero__omni' : undefined}
        />,
      )
    })
  })

  return (
    <div className={`pixelhero ${className}`} aria-hidden="true">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges">
        {rects}
      </svg>
      <div className="pixelhero__shadow" />
      <span className="pixelhero__tag">PLAYER 01</span>
    </div>
  )
}
