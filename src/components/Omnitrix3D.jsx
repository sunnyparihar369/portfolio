import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const GREEN = '#56ff5a'
const GREEN_BRIGHT = '#9dff8a'
const GREEN_DEEP = '#0bbb45'
const CASING = '#0c1c12'
const BLACK = '#020806'

// Procedural classic Omnitrix: black/charcoal casing ring + glowing green
// hourglass faceplate. No external GLTF — all geometry built here.
export default function Omnitrix3D({
  spin = true,
  reducedMotion = false,
  pointer = { x: 0, y: 0 },
  pulse = 1,
  controlled = false,
  glowRef = null,
}) {
  const group = useRef()
  const faceMat = useRef()

  // hourglass shape (two triangles meeting at center) extruded
  const hourglass = useMemo(() => {
    const shape = new THREE.Shape()
    const w = 0.62, h = 0.92
    shape.moveTo(-w, h)
    shape.lineTo(w, h)
    shape.lineTo(0.06, 0)
    shape.lineTo(w, -h)
    shape.lineTo(-w, -h)
    shape.lineTo(-0.06, 0)
    shape.lineTo(-w, h)
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 })
    geo.center()
    return geo
  }, [])

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime

    // When `controlled`, an outer rig drives position/rotation/scale — skip self-motion.
    if (!controlled) {
      const scrollT =
        typeof window !== 'undefined'
          ? Math.min(1, Math.max(0, (window.scrollY || 0) / (window.innerHeight || 1)))
          : 0
      const swayY = spin && !reducedMotion ? Math.sin(t * 0.5) * 0.28 : 0
      const targetY = swayY + pointer.x * 0.3
      const targetX = pointer.y * 0.18 - scrollT * 1.0
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.06
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.08
      group.current.position.y = -scrollT * 1.4
      group.current.scale.setScalar(1 - scrollT * 0.15)
    }

    if (faceMat.current) {
      const base = reducedMotion ? 1.5 : 1.4 + Math.sin(t * 2.2) * 0.4
      const glow = glowRef && glowRef.current ? glowRef.current.glow : 0
      faceMat.current.emissiveIntensity = base * pulse + glow * 5
    }
  })

  return (
    <group ref={group} dispose={null}>
      {/* outer casing ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[2.15, 2.15, 0.55, 64]} />
        <meshStandardMaterial color={CASING} metalness={0.9} roughness={0.28} envMapIntensity={1.3} />
      </mesh>
      {/* darker inner bezel */}
      <mesh position={[0, 0, 0.18]}>
        <torusGeometry args={[1.65, 0.28, 24, 64]} />
        <meshStandardMaterial color={BLACK} metalness={0.6} roughness={0.5} />
      </mesh>

      {/* four casing notches at N/S/E/W */}
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2
        return (
          <mesh key={i} position={[Math.cos(a) * 2.0, Math.sin(a) * 2.0, 0.16]}>
            <boxGeometry args={[0.34, 0.34, 0.4]} />
            <meshStandardMaterial color={BLACK} metalness={0.5} roughness={0.6} />
          </mesh>
        )
      })}

      {/* bezel screws — mechanical detail that catches the light */}
      {[...Array(8)].map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8
        return (
          <mesh key={'screw' + i} position={[Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.16, 12]} />
            <meshStandardMaterial color={'#0a1610'} metalness={0.95} roughness={0.35} envMapIntensity={1.2} />
          </mesh>
        )
      })}

      {/* green faceplate disc (glowing) — pushed in FRONT of the casing face */}
      <mesh position={[0, 0, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.12, 64]} />
        <meshStandardMaterial ref={faceMat} color={GREEN_DEEP} emissive={GREEN} emissiveIntensity={1.8} metalness={0.3} roughness={0.25} toneMapped={false} />
      </mesh>

      {/* green rim light ring on faceplate edge */}
      <mesh position={[0, 0, 0.42]}>
        <torusGeometry args={[1.5, 0.06, 16, 80]} />
        <meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={1.9} toneMapped={false} />
      </mesh>

      {/* bright inner core → gives the face depth and feeds the bloom halo */}
      <mesh position={[0, 0, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.02, 48]} />
        <meshStandardMaterial color={GREEN_BRIGHT} emissive={GREEN_BRIGHT} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>

      {/* hourglass core (black, sits on top of the green plate) */}
      <mesh geometry={hourglass} position={[0, 0, 0.50]} scale={0.92}>
        <meshStandardMaterial color={'#031006'} emissive={'#020a04'} emissiveIntensity={0.3} metalness={0.5} roughness={0.35} />
      </mesh>

      {/* clear glass cover catching environment reflections */}
      <mesh position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.56, 1.56, 0.05, 72]} />
        <meshPhysicalMaterial transparent opacity={0.1} roughness={0.05} metalness={0} clearcoat={1} clearcoatRoughness={0.06} ior={1.45} envMapIntensity={1.8} color={'#eafff0'} />
      </mesh>

      <pointLight position={[0, 0, 2]} intensity={2.2} distance={9} color={GREEN} />
    </group>
  )
}
