import { Suspense, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { worldState } from '../../lib/worldState'
import { useLowPower } from '../../lib/utils'

const lerp = THREE.MathUtils.lerp
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
/** triangular crossfade weight — full at act `c`, zero one act away */
const bump = (a: number, c: number) => clamp01(1 - Math.abs(a - c))

// camera keyframe per act: position + look target. Interpolated by smoothAct.
const CAM: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [0, 0, 6], look: [0, 0, 0] }, // 0 hero — face the core
  { pos: [0, 1.6, 9], look: [0, 0, -5] }, // 1 about — fly up through architecture
  { pos: [0, 0, 7.5], look: [0, 0, 0] }, // 2 services — node field
  { pos: [0, 2.4, 8], look: [0, 0, 0] }, // 3 industries — look down on the system
  { pos: [0, 0, 11], look: [0, 0, 0] }, // 4 portfolio — recede, let content lead
  { pos: [0, 1.2, 8], look: [0, -0.6, -4] }, // 5 why — command grid
  { pos: [0, 0.8, 8.5], look: [0, -0.8, -6] }, // 6 process — travel the grid
  { pos: [0, 0.4, 9], look: [0, -0.4, -4] }, // 7 testimonials — depth
  { pos: [0, 3.2, 7], look: [0, -1.6, -3] }, // 8 contact — terminal floor
]

function sampleCam(a: number, key: 'pos' | 'look'): THREE.Vector3 {
  const i = Math.floor(a)
  const f = a - i
  const lo = CAM[Math.min(i, CAM.length - 1)][key]
  const hi = CAM[Math.min(i + 1, CAM.length - 1)][key]
  return new THREE.Vector3(
    lerp(lo[0], hi[0], f),
    lerp(lo[1], hi[1], f),
    lerp(lo[2], hi[2], f),
  )
}

/* ---------- persistent starfield (depth in every section) ---------- */
function Starfield({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 9 * (0.35 + Math.pow(Math.random(), 0.5) * 0.65)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((_, d) => {
    if (ref.current) {
      ref.current.rotation.y += d * 0.015
      ref.current.rotation.x += d * 0.006
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.016} color="#ffffff" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ---------- ACT 0 — metallic core + energy rings ---------- */
function CoreWorld({ low }: { low: boolean }) {
  const g = useRef<THREE.Group>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  useFrame((_, d) => {
    if (g.current) g.current.rotation.y += d * 0.1
    if (ringA.current) ringA.current.rotation.z += d * 0.3
    if (ringB.current) ringB.current.rotation.x += d * 0.22
  })
  return (
    <group ref={g}>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[1.4, low ? 6 : 20]} />
          <MeshDistortMaterial color="#0b0b0b" metalness={1} roughness={0.16} distort={0.32} speed={1.3} envMapIntensity={1.3} />
        </mesh>
        <mesh scale={1.85}>
          <icosahedronGeometry args={[1.4, 2]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.1} />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.6, 0.006, 8, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <torusGeometry args={[3.2, 0.005, 8, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>
    </group>
  )
}

/* ---------- ACT 1 — floating digital architecture ---------- */
function ArchitectureWorld({ low }: { low: boolean }) {
  const g = useRef<THREE.Group>(null)
  const towers = useMemo(() => {
    const n = low ? 26 : 54
    const out: { p: [number, number, number]; h: number }[] = []
    for (let i = 0; i < n; i++) {
      const gx = (i % 9) - 4
      const gz = Math.floor(i / 9) - 3
      out.push({
        p: [gx * 1.15 + (Math.random() - 0.5) * 0.3, 0, gz * 1.15 - 2],
        h: 0.6 + Math.random() * 3.4,
      })
    }
    return out
  }, [low])
  useFrame((_, d) => {
    if (g.current) g.current.rotation.y += d * 0.04
  })
  return (
    <group ref={g} position={[0, -1.2, -1]}>
      {towers.map((t, i) => (
        <mesh key={i} position={[t.p[0], t.h / 2, t.p[2]]}>
          <boxGeometry args={[0.42, t.h, 0.42]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.16} />
        </mesh>
      ))}
      {/* glowing floor pathway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial color="#0e0e0e" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

/* ---------- ACT 2 — service node network ---------- */
function NodeWorld({ low }: { low: boolean }) {
  const g = useRef<THREE.Group>(null)
  const { nodes, lines } = useMemo(() => {
    const n = low ? 7 : 11
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2
      const r = 2 + Math.random() * 0.8
      pts.push(new THREE.Vector3(Math.cos(ang) * r, (Math.random() - 0.5) * 2.4, Math.sin(ang) * r * 0.7))
    }
    const seg: number[] = []
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i]
      const b = pts[(i + 1) % pts.length]
      const c = pts[(i + 3) % pts.length]
      seg.push(a.x, a.y, a.z, b.x, b.y, b.z, a.x, a.y, a.z, c.x, c.y, c.z)
    }
    return { nodes: pts, lines: new Float32Array(seg) }
  }, [low])
  useFrame((_, d) => {
    if (g.current) g.current.rotation.y += d * 0.14
  })
  return (
    <group ref={g}>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.16} />
      </lineSegments>
    </group>
  )
}

/* ---------- ACT 3 — orbital ecosystem ---------- */
function OrbitWorld() {
  const g = useRef<THREE.Group>(null)
  const planets = useRef<THREE.Group>(null)
  useFrame((state, d) => {
    if (g.current) g.current.rotation.y += d * 0.06
    if (planets.current) {
      planets.current.children.forEach((c, i) => {
        const t = state.clock.elapsedTime * (0.3 + i * 0.05) + i
        const r = 1.6 + i * 0.5
        c.position.set(Math.cos(t) * r, Math.sin(t * 0.6) * 0.4, Math.sin(t) * r)
      })
    }
  })
  return (
    <group ref={g} rotation={[0.4, 0, 0]}>
      <mesh>
        <sphereGeometry args={[0.5, 24, 24]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.4} />
      </mesh>
      {[1.6, 2.4, 3.2, 4].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, i * 0.4]}>
          <torusGeometry args={[r, 0.004, 8, 128]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
        </mesh>
      ))}
      <group ref={planets}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* ---------- ACTS 5-8 — command / terminal grid floor ---------- */
function GridFloor() {
  const grid = useMemo(() => new THREE.GridHelper(60, 60, '#ffffff', '#2a2a2a'), [])
  useMemo(() => {
    const m = grid.material as THREE.Material | THREE.Material[]
    ;(Array.isArray(m) ? m : [m]).forEach((mat) => {
      mat.transparent = true
      mat.opacity = 0.22
      ;(mat as THREE.Material & { depthWrite?: boolean }).depthWrite = false
    })
    return null
  }, [grid])
  return <primitive object={grid} position={[0, -3.2, -4]} />
}

/* ---------- rig: drives camera, act easing, world crossfades ---------- */
function Rig({ low }: { low: boolean }) {
  const { camera } = useThree()
  const root = useRef<THREE.Group>(null)
  const core = useRef<THREE.Group>(null)
  const arch = useRef<THREE.Group>(null)
  const node = useRef<THREE.Group>(null)
  const orbit = useRef<THREE.Group>(null)
  const grid = useRef<THREE.Group>(null)
  const lookAt = useRef(new THREE.Vector3())

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05)
    // ease act
    worldState.smoothAct = lerp(worldState.smoothAct, worldState.targetAct, 1 - Math.pow(0.001, d))
    const a = worldState.smoothAct

    // camera position + look, with pointer parallax
    const targetPos = sampleCam(a, 'pos')
    targetPos.x += worldState.mx * 0.6
    targetPos.y += worldState.my * 0.4
    camera.position.lerp(targetPos, 1 - Math.pow(0.0001, d))
    lookAt.current.lerp(sampleCam(a, 'look'), 1 - Math.pow(0.0001, d))
    camera.lookAt(lookAt.current)

    // gentle whole-world tilt from pointer
    if (root.current) {
      root.current.rotation.y = lerp(root.current.rotation.y, worldState.mx * 0.15, 0.05)
      root.current.rotation.x = lerp(root.current.rotation.x, -worldState.my * 0.08, 0.05)
    }

    // crossfade worlds by act proximity (scale + visibility)
    const set = (ref: RefObject<THREE.Group | null>, w: number) => {
      if (!ref.current) return
      const s = 0.0001 + w
      ref.current.scale.setScalar(s)
      ref.current.visible = w > 0.015
    }
    set(core, Math.max(bump(a, 0), 0.05 * clamp01(1 - a))) // faint core lingers past hero
    set(arch, bump(a, 1))
    set(node, bump(a, 2))
    set(orbit, bump(a, 3))
    if (grid.current) {
      const w = clamp01((a - 4.2) / 1.1)
      grid.current.scale.setScalar(0.0001 + w)
      grid.current.visible = w > 0.02
    }
  })

  return (
    <group ref={root}>
      <group ref={core}>
        <CoreWorld low={low} />
      </group>
      <group ref={arch} visible={false}>
        <ArchitectureWorld low={low} />
      </group>
      <group ref={node} visible={false}>
        <NodeWorld low={low} />
      </group>
      <group ref={orbit} visible={false}>
        <OrbitWorld />
      </group>
      <group ref={grid} visible={false}>
        <GridFloor />
      </group>
    </group>
  )
}

function Scene({ low }: { low: boolean }) {
  return (
    <>
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#000000', 8, 20]} />
      <ambientLight intensity={0.18} />
      <pointLight position={[3, 3, 4]} intensity={38} color="#ffffff" distance={22} />
      <spotLight position={[-6, 5, 3]} intensity={26} angle={0.5} penumbra={1} color="#ffffff" />
      <Environment resolution={low ? 64 : 256}>
        <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 10, 1]} color="#ffffff" />
        <Lightformer intensity={0.6} position={[-5, -2, 4]} scale={[6, 6, 1]} color="#8a8a8a" />
        <Lightformer intensity={1.2} position={[5, 1, 3]} scale={[4, 8, 1]} color="#ffffff" />
      </Environment>

      <Starfield count={low ? 700 : 1600} />
      <Rig low={low} />
    </>
  )
}

export default function WorldCanvas() {
  const low = useLowPower()
  return (
    <Canvas
      className="!fixed inset-0"
      dpr={low ? [1, 1.2] : [1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <Scene low={low} />
      </Suspense>
    </Canvas>
  )
}
