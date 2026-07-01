import { useEffect, useState } from 'react'
import './BootSequence.css'

const STEPS = [
  'INITIALIZING OMNITRIX',
  'SCANNING DNA SIGNATURE',
  'LOADING SKILL MATRIX',
  'RECALIBRATING',
]

export default function BootSequence({ onComplete, reducedMotion }) {
  const [step, setStep] = useState(0)
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    if (reducedMotion) { onComplete(); return }
    const stepTimers = STEPS.map((_, i) => setTimeout(() => setStep(i), i * 650))
    const flashTimer = setTimeout(() => setFlash(true), STEPS.length * 650 + 200)
    const doneTimer = setTimeout(() => onComplete(), STEPS.length * 650 + 1100)
    return () => { stepTimers.forEach(clearTimeout); clearTimeout(flashTimer); clearTimeout(doneTimer) }
  }, [onComplete, reducedMotion])

  return (
    <div className={`boot ${flash ? 'boot--flash' : ''}`}>
      <button className="boot__skip" onClick={onComplete}>SKIP ▸</button>

      <div className="boot__core">
        <div className="boot__ring" />
        <div className="boot__ring boot__ring--2" />
        <div className="boot__face">
          <div className="boot__hourglass" />
        </div>
      </div>

      <div className="boot__status">
        <span className="boot__dot" />
        {STEPS[step]}<span className="boot__ellipsis" />
      </div>

      <div className="boot__bar"><div className="boot__bar-fill" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
    </div>
  )
}
