import { motion, useScroll, useSpring } from 'framer-motion'
import './ScrollProgress.css'

// Thin green Omnitrix-energy bar at the top that fills as you scroll.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return <motion.div className="scrollprogress" style={{ scaleX }} />
}
