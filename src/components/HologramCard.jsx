import { motion, AnimatePresence } from 'framer-motion'
import './HologramCard.css'

// Presentational hologram panel. `kind` switches between skill / project layouts.
export default function HologramCard({ kind, data }) {
  return (
    <div className="holo">
      <AnimatePresence mode="wait">
        <motion.div
          key={data.id}
          className="holo__panel glass--edge"
          initial={{ opacity: 0, y: 16, rotateX: -12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, y: -10, rotateX: 8 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="holo__scan" />
          {kind === 'project' && data.shot && (
            <a className="holo__shot" href={data.link} target="_blank" rel="noreferrer">
              <img src={data.shot} alt={`${data.name} screenshot`} loading="lazy" />
            </a>
          )}
          <div className="holo__head">
            <span className="holo__icon">{data.icon}</span>
            <div>
              <h3 className="holo__title">{data.name}</h3>
              {kind === 'project' && <span className="holo__year">{data.year}</span>}
            </div>
          </div>

          {kind === 'skill' && (
            <>
              <p className="holo__blurb">{data.blurb}</p>
              <div className="holo__meter"><div className="holo__meter-fill" style={{ width: `${data.level}%` }} /></div>
              <div className="holo__tags">{data.tools.map((t) => <span key={t} className="holo__tag">{t}</span>)}</div>
            </>
          )}

          {kind === 'project' && (
            <>
              <p className="holo__blurb">{data.pitch}</p>
              <ul className="holo__impact">{data.impact.map((b, i) => <li key={i}>{b}</li>)}</ul>
              <div className="holo__tags">{data.stack.map((t) => <span key={t} className="holo__tag">{t}</span>)}</div>
              <a className="omni-btn holo__link" href={data.link} target="_blank" rel="noreferrer">Visit Live ▸</a>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
