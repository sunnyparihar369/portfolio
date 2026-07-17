import './CityStreet.css'

// Street-level life at the base of the skyline: shops/clubs, street lamps,
// benches with seated people, and pedestrians walking the footpath.
const SHOPS = [
  { w: 10, c: 'green', label: 'BAR' },
  { w: 8, c: 'pink', label: 'CLUB' },
  { w: 12, c: 'cyan', label: 'CAFE' },
  { w: 9, c: 'amber', label: 'FOOD' },
  { w: 8, c: 'green', label: '24/7' },
  { w: 11, c: 'pink', label: 'NEON' },
  { w: 9, c: 'cyan', label: 'MART' },
  { w: 10, c: 'amber', label: 'BITES' },
  { w: 8, c: 'green', label: 'PUB' },
  { w: 12, c: 'pink', label: 'LOUNGE' },
  { w: 9, c: 'cyan', label: 'TECH' },
  { w: 10, c: 'green', label: 'DINER' },
]

const LAMPS = [6, 20, 34, 48, 62, 76, 92]
const BENCHES = [15, 45, 78]
const WALKERS = [
  { left: 10, dur: 20, delay: 0, rev: false, sc: 1 },
  { left: 28, dur: 26, delay: 4, rev: true, sc: 0.9 },
  { left: 44, dur: 22, delay: 8, rev: false, sc: 1.05 },
  { left: 60, dur: 28, delay: 2, rev: true, sc: 0.85 },
  { left: 72, dur: 18, delay: 6, rev: false, sc: 1 },
  { left: 88, dur: 24, delay: 10, rev: true, sc: 0.95 },
  { left: 5, dur: 30, delay: 13, rev: false, sc: 0.8 },
  { left: 55, dur: 21, delay: 16, rev: true, sc: 1.1 },
]

const Person = ({ cls = '' }) => (
  <div className={`person ${cls}`}>
    <span className="person__head" />
    <span className="person__body" />
  </div>
)

export default function CityStreet() {
  return (
    <div className="citystreet" aria-hidden="true">
      {/* ground-floor shops & clubs */}
      <div className="citystreet__shops">
        {SHOPS.map((s, i) => (
          <div className="shop" key={i} style={{ flex: `${s.w} 1 0%` }}>
            <div className="shop__awning" />
            <div className={`shop__sign shop__sign--${s.c}`}>{s.label}</div>
            <div className="shop__glass" />
            <div className="shop__door" />
          </div>
        ))}
      </div>

      {/* footpath */}
      <div className="citystreet__pave" />

      {/* lamps, benches + seated people, walkers */}
      <div className="citystreet__people">
        {LAMPS.map((l, i) => (
          <div className="lamp" key={`lamp${i}`} style={{ left: `${l}%` }}>
            <span className="lamp__glow" />
            <span className="lamp__pole" />
            <span className="lamp__head" />
          </div>
        ))}

        {BENCHES.map((l, i) => (
          <div className="bench" key={`bench${i}`} style={{ left: `${l}%` }}>
            <Person cls="person--sit person--sit-a" />
            <Person cls="person--sit person--sit-b" />
            <span className="bench__seat" />
            <span className="bench__leg bench__leg--l" />
            <span className="bench__leg bench__leg--r" />
          </div>
        ))}

        {WALKERS.map((w, i) => (
          <div
            className={`walker${w.rev ? ' walker--rev' : ''}`}
            key={`walk${i}`}
            style={{ '--dur': `${w.dur}s`, '--delay': `${w.delay}s`, '--sc': w.sc }}
          >
            <Person cls="person--walk" />
          </div>
        ))}
      </div>
    </div>
  )
}
