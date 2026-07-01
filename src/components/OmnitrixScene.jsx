import { Suspense, useRef, useEffect } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import Omnitrix3D from './Omnitrix3D'
import './OmnitrixScene.css'

// Approx world-space diameter of the Omnitrix model (casing radius ~2.15).
const MODEL_DIAMETER = 4.5

// Anchors the Omnitrix flies between. `tilt` leans the face up when acting as
// a dial; `sizeBoost` scales the target footprint relative to the anchor box.
const ANCHORS = [
  { id: 'omni-anchor-hero', tilt: 0.0, sizeBoost: 1.2 },
  { id: 'omni-anchor-skills', tilt: -0.5, sizeBoost: 1.05 },
  { id: 'omni-anchor-projects', tilt: -0.5, sizeBoost: 1.05 },
]

function Rig({ reducedMotion }) {
  const rig = useRef()
  const { camera, size } = useThree()
  const spinVel = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0, scale: 1, tilt: 0 })

  // selection impulse + pointer parallax
  useEffect(() => {
    const onSpin = () => { spinVel.current += 7 }
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('omni-spin', onSpin)
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('omni-spin', onSpin)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  useFrame((state, delta) => {
    if (!rig.current) return
    const t = state.clock.elapsedTime

    // visible world size at the z=0 plane for this camera
    const camZ = camera.position.z
    const vH = 2 * Math.tan((camera.fov * Math.PI) / 180 / 2) * camZ
    const vW = vH * (size.width / size.height)

    // pick the anchor whose centre is closest to the viewport's vertical centre
    const midY = size.height / 2
    let best = null
    let bestDist = Infinity
    for (const a of ANCHORS) {
      const el = document.getElementById(a.id)
      if (!el) continue
      const r = el.getBoundingClientRect()
      const cy = r.top + r.height / 2
      const d = Math.abs(cy - midY)
      if (d < bestDist) { bestDist = d; best = { a, r, cx: r.left + r.width / 2, cy } }
    }

    if (best) {
      const ndcX = (best.cx / size.width) * 2 - 1
      const ndcY = -((best.cy / size.height) * 2 - 1)
      target.current.x = (ndcX * vW) / 2
      target.current.y = (ndcY * vH) / 2
      const desiredDiameter = (best.r.height / size.height) * vH * best.a.sizeBoost
      target.current.scale = Math.max(0.2, desiredDiameter / MODEL_DIAMETER)
      target.current.tilt = best.a.tilt
    }

    // frame-rate-independent smoothing
    const k = reducedMotion ? 1 : 1 - Math.pow(0.0009, delta)
    rig.current.position.x += (target.current.x - rig.current.position.x) * k
    rig.current.position.y += (target.current.y - rig.current.position.y) * k
    const sc = rig.current.scale.x + (target.current.scale - rig.current.scale.x) * k
    rig.current.scale.setScalar(sc)

    // rotation: decaying spin impulse + gentle idle sway + tilt
    spinVel.current *= 0.92
    rig.current.rotation.y += spinVel.current * delta
    if (!reducedMotion) rig.current.rotation.y += Math.sin(t * 0.5) * 0.003
    rig.current.rotation.x += (target.current.tilt + pointer.current.y * 0.1 - rig.current.rotation.x) * (reducedMotion ? 1 : 0.07)
  })

  return (
    <group ref={rig}>
      <Omnitrix3D controlled reducedMotion={reducedMotion} />
    </group>
  )
}

export default function OmnitrixScene({ reducedMotion }) {
  return (
    <div className="omniscene">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 6, 6]} intensity={1.4} />
          <pointLight position={[0, 0, 5]} intensity={2.6} distance={16} color="#9dff8a" />
          <Rig reducedMotion={reducedMotion} />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  )
}
