import { Suspense, useRef, useEffect } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import Omnitrix3D from './Omnitrix3D'
import './OmnitrixScene.css'

// Approx world-space diameter of the Omnitrix model (casing radius ~2.15).
const MODEL_DIAMETER = 4.5

// Anchors the Omnitrix flies between. `tilt` leans the face up when acting as
// a dial; `sizeBoost` scales the target footprint relative to the anchor box.
// `faceUp` rotates the watch to face upward (central-axis spin) vs forward.
const ANCHORS = [
  { id: 'omni-anchor-hero',    tilt: 0.0,  sizeBoost: 1.2,  faceUp: false, spinCentral: true  },
  { id: 'omni-anchor-skills',  tilt: -0.3, sizeBoost: 1.05, faceUp: true,  spinCentral: false },
  { id: 'omni-anchor-projects',tilt: -0.3, sizeBoost: 1.05, faceUp: true,  spinCentral: false },
]

const FACEUP_ANGLE = -Math.PI / 2 + 0.35

function Rig({ reducedMotion }) {
  const rig = useRef()
  const tiltGroup = useRef()
  const spinGroup = useRef()
  const { camera, size } = useThree()
  const spinVel = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0, scale: 1, tilt: 0, faceUp: false, spinCentral: false })
  const glowRef = useRef({ glow: 0 })
  const prevAnchorId = useRef(null)
  const flashFront = useRef(0)

  // selection impulse + pointer parallax
  useEffect(() => {
    const onSpin = () => {
      spinVel.current += 7
      glowRef.current.glow = 1
    }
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
      // detect anchor change — if moving between two faceUp anchors, flash front
      if (best.a.id !== prevAnchorId.current) {
        const was = prevAnchorId.current && ANCHORS.find(a => a.id === prevAnchorId.current)
        if (was?.faceUp && best.a.faceUp) {
          flashFront.current = 1
        }
        prevAnchorId.current = best.a.id
      }
      target.current.faceUp = best.a.faceUp
      target.current.spinCentral = best.a.spinCentral
    }

    // frame-rate-independent smoothing
    const k = reducedMotion ? 1 : 1 - Math.pow(0.0009, delta)
    rig.current.position.x += (target.current.x - rig.current.position.x) * k
    rig.current.position.y += (target.current.y - rig.current.position.y) * k
    const sc = rig.current.scale.x + (target.current.scale - rig.current.scale.x) * k
    rig.current.scale.setScalar(sc)

    // decaying spin impulse
    spinVel.current *= 0.92

    // Both the hero (spinCentral) and the dials (faceUp) present the face to the
    // camera and rotate about the watch's own central axis (spinGroup local Z).
    const facePlane = target.current.faceUp || target.current.spinCentral
    if (facePlane) {
      if (spinGroup.current) {
        // hero turns slowly on its own; dials only kick on selection
        const idle = reducedMotion ? 0 : (target.current.spinCentral ? 0.4 : 0)
        spinGroup.current.rotation.z += (spinVel.current + idle) * delta
        // dial: once the kick decays, settle to the nearest upright detent
        // (180° symmetry) so the hourglass always rests balanced
        if (target.current.faceUp && Math.abs(spinVel.current) < 0.2) {
          const z = spinGroup.current.rotation.z
          const home = Math.round(z / Math.PI) * Math.PI
          spinGroup.current.rotation.z += (home - z) * (reducedMotion ? 1 : 0.12)
        }
      }
      // yaw toward the camera so an off-centre device still faces the screen
      const yawComp = Math.atan2(-rig.current.position.x, camZ)
      rig.current.rotation.y += (yawComp - rig.current.rotation.y) * (reducedMotion ? 1 : 0.1)
      rig.current.rotation.x += (0 - rig.current.rotation.x) * (reducedMotion ? 1 : 0.12)
    } else {
      rig.current.rotation.y += spinVel.current * delta
      if (!reducedMotion) rig.current.rotation.y += Math.sin(t * 0.5) * 0.003
      rig.current.rotation.x += (target.current.tilt + pointer.current.y * 0.1 - rig.current.rotation.x) * (reducedMotion ? 1 : 0.07)
    }

    // tilt group: lay the watch face-up for the dials, face-forward otherwise
    if (tiltGroup.current && spinGroup.current) {
      const baseTarget = target.current.faceUp ? FACEUP_ANGLE : 0
      let targetX = baseTarget
      if (flashFront.current > 0.01) {
        flashFront.current *= 0.94
        const ease = Math.sin(flashFront.current * Math.PI) * 0.7
        targetX = baseTarget * (1 - ease)
      } else {
        flashFront.current = 0
      }
      const fk = reducedMotion ? 1 : 1 - Math.pow(0.002, delta)
      tiltGroup.current.rotation.x += (targetX - tiltGroup.current.rotation.x) * fk
      if (!facePlane) {
        spinGroup.current.rotation.z += (0 - spinGroup.current.rotation.z) * fk
      }
    }

    // glow decay
    if (glowRef.current) {
      glowRef.current.glow *= 0.94
      if (glowRef.current.glow < 0.01) glowRef.current.glow = 0
    }
  })

  return (
    <group ref={rig}>
      <group ref={tiltGroup}>
        <group ref={spinGroup}>
          <Omnitrix3D controlled reducedMotion={reducedMotion} glowRef={glowRef} />
        </group>
      </group>
    </group>
  )
}

export default function OmnitrixScene({ reducedMotion }) {
  return (
    <div className="omniscene">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.38} />
          <directionalLight position={[4, 6, 5]} intensity={2.0} />
          <directionalLight position={[-5, -1, -4]} intensity={0.6} color="#56ff5a" />
          <pointLight position={[0, 0, 5]} intensity={1.5} distance={16} color="#9dff8a" />
          <Rig reducedMotion={reducedMotion} />
          <Environment preset="night" />
          {/* real luminous bloom — only the brightest greens halo (threshold),
              soft mipmap blur for a premium glow. Alpha is preserved so the
              transparent overlay still shows the page/city behind it. */}
          <EffectComposer disableNormalPass multisampling={0}>
            <Bloom
              intensity={0.55}
              luminanceThreshold={0.72}
              luminanceSmoothing={0.2}
              mipmapBlur
              radius={0.6}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
