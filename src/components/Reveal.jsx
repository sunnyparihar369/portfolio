import { motion } from 'framer-motion'

// Scroll-reveal wrapper: fades + slides children in when they enter the viewport.
// `dir` controls slide direction; `delay` staggers groups.
const OFFSETS = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 60, y: 0 },
  right: { x: -60, y: 0 },
  none: { x: 0, y: 0 },
}

export default function Reveal({ children, dir = 'up', delay = 0, className = '', as = 'div' }) {
  const off = OFFSETS[dir] || OFFSETS.up
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, filter: 'blur(8px)', ...off }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 0.8, 0.2, 1] }}
    >
      {children}
    </MotionTag>
  )
}
