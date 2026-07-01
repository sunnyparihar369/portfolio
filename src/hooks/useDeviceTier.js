import { useEffect, useState } from 'react'

// Detects whether to render full WebGL 3D ('high') or a lightweight faux-3D
// fallback ('low'), and whether the user prefers reduced motion.
export function useDeviceTier() {
  const [tier, setTier] = useState('high')
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqCoarse = window.matchMedia('(pointer: coarse)')

    const evaluate = () => {
      const cores = navigator.hardwareConcurrency || 4
      const smallScreen = window.innerWidth < 760
      const lowPower = (mqCoarse.matches && cores <= 4) || (smallScreen && cores <= 4)
      setTier(lowPower ? 'low' : 'high')
      setReducedMotion(mqMotion.matches)
    }

    evaluate()
    mqMotion.addEventListener?.('change', evaluate)
    window.addEventListener('resize', evaluate)
    return () => {
      mqMotion.removeEventListener?.('change', evaluate)
      window.removeEventListener('resize', evaluate)
    }
  }, [])

  return { tier, reducedMotion }
}
