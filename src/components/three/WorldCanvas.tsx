import { Suspense, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Environment,
  Lightformer,
  Float,
  Edges,
  MeshTransmissionMaterial,
} from '@react-three/drei'
import {
  EffectComposer,
  Bloom,
  DepthOfField,
  Vignette,
  Noise,
} from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import { worldState } from '../../lib/worldState'
import { useLowPower } from '../../lib/utils'

// SOFTWARE-OS visual language — pure monochrome. Structure reads as engineering:
// glass blocks, wired networks, data pathways. Accent is white glow only (bloom
// on hairline edges). No color, no planets, no space.
const lerp = THREE.MathUtils.lerp
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
/** triangular crossfade weight — full at act `c`, zero one act away */
const bump = (a: number, c: number) => clamp01(1 - Math.abs(a - c))

// camera keyframe per act: position + look target. Interpolated by smoothAct.
const CAM: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [0, 0, 6], look: [0, 0, 0] }, // 0 hero — face the core
  { pos: [0, 1.4, 9], look: [0, 0.2, -5] }, // 1 about — fly up through the software city
  { pos: [0, 0, 7.5], look: [0, 0, 0] }, // 2 services — module network
  { pos: [0, 1.0, 8], look: [0, 0, -2] }, // 3 industries — data network
  { pos: [0, 0, 11], look: [0, 0, 0] }, // 4 portfolio — recede, let content lead
  { pos: [0, 1.2, 8], look: [0, -0.6, -4] }, // 5 why — operating center
  { pos: [0, 0.8, 8.5], look: [0, -0.8, -6] }, // 6 process — pipeline
  { pos: [0, 0.4, 9], look: [0, -0.4, -4] }, // 7 testimonials — trust layer
  { pos: [0, 3.0, 7], look: [0, -1.6, -3] }, // 8 contact — HQ floor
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

/** Reusable hairline edge — white, bloom-friendly, cheap. */
function WhiteEdges({ opacity = 0.55 }: { opacity?: number }) {
  return (
    <Edges>
      <lineBasicMaterial color="#ffffff" transparent opacity={opacity} toneMapped={false} />
    </Edges>
  )
}

/* ---------- ambient data motes (atmosphere, not stars) ---------- */
function DataMotes({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2
    }
    return arr
  }, [count])
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.008
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.012} color="#ffffff" transparent opacity={0.32} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ---------- ACT 0 — living digital core: glass monolith + orbiting code blocks ---------- */
function CoreWorld({ low }: { low: boolean }) {
  const g = useRef<THREE.Group>(null)
  const blocks = useRef<THREE.Group>(null)
  const shards = useMemo(() => {
    const n = low ? 8 : 14
    return Array.from({ length: n }, (_, i) => {
      const ang = (i / n) * Math.PI * 2
      const r = 2.1 + (i % 3) * 0.35
      const y = ((i * 37) % 20) / 10 - 1
      const s = 0.16 + ((i * 13) % 10) / 40
      return { ang, r, y, s, spin: 0.1 + (i % 5) * 0.03 }
    })
  }, [low])

  useFrame((state, d) => {
    if (g.current) g.current.rotation.y += d * 0.08
    if (blocks.current) {
      blocks.current.children.forEach((c, i) => {
        c.rotation.x += d * (0.2 + i * 0.01)
        c.rotation.y += d * 0.15
      })
    }
    if (g.current) {
      // core breathes subtly so bloom pulses
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.015
      g.current.scale.setScalar(s)
    }
  })

  return (
    <group ref={g}>
      {/* central glass code-monolith — the heart of the product */}
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.4}>
        <mesh rotation={[0.3, 0.4, 0]}>
          <boxGeometry args={[1.5, 2.1, 1.5]} />
          {low ? (
            <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.15} envMapIntensity={1.4} />
          ) : (
            <MeshTransmissionMaterial
              samples={4}
              resolution={128}
              transmission={1}
              thickness={1.2}
              roughness={0.12}
              ior={1.4}
              chromaticAberration={0}
              anisotropy={0.2}
              distortion={0.1}
              distortionScale={0.2}
              color="#ffffff"
              backside
            />
          )}
          <WhiteEdges opacity={0.7} />
        </mesh>
      </Float>

      {/* orbiting code shards — interconnected data architecture */}
      <group ref={blocks}>
        {shards.map((s, i) => (
          <mesh key={i} position={[Math.cos(s.ang) * s.r, s.y, Math.sin(s.ang) * s.r]}>
            <boxGeometry args={[s.s, s.s, s.s]} />
            <meshStandardMaterial color="#060606" metalness={0.85} roughness={0.3} envMapIntensity={1.2} />
            <WhiteEdges opacity={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* ---------- ACT 1 — software city: solid glass blocks, lit window strips ---------- */
function CityWorld({ low }: { low: boolean }) {
  const g = useRef<THREE.Group>(null)
  const towers = useMemo(() => {
    const n = low ? 22 : 46
    const out: { p: [number, number, number]; h: number; w: number }[] = []
    for (let i = 0; i < n; i++) {
      const gx = (i % 9) - 4
      const gz = Math.floor(i / 9) - 3
      out.push({
        p: [gx * 1.2 + (Math.random() - 0.5) * 0.25, 0, gz * 1.2 - 2],
        h: 0.7 + Math.random() * 3.2,
        w: 0.4 + Math.random() * 0.18,
      })
    }
    return out
  }, [low])
  useFrame((_, d) => {
    if (g.current) g.current.rotation.y += d * 0.03
  })
  return (
    <group ref={g} position={[0, -1.4, -1]}>
      {towers.map((t, i) => (
        <group key={i} position={[t.p[0], t.h / 2, t.p[2]]}>
          <mesh>
            <boxGeometry args={[t.w, t.h, t.w]} />
            <meshStandardMaterial color="#070707" metalness={0.8} roughness={0.28} envMapIntensity={1.1} />
            <WhiteEdges opacity={0.42} />
          </mesh>
          {/* emissive window strip — a lit-up running system */}
          <mesh position={[t.w / 2 + 0.001, t.h * 0.1, 0]}>
            <planeGeometry args={[0.02, t.h * 0.7]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.5} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {/* reflective plaza floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]}>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial color="#050505" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  )
}

/* ---------- ACT 2 — service modules: floating glass cubes, wired together ---------- */
function ModulesWorld({ low }: { low: boolean }) {
  const g = useRef<THREE.Group>(null)
  const { nodes, lines } = useMemo(() => {
    const n = low ? 7 : 11
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2
      const r = 2.1 + Math.random() * 0.7
      pts.push(new THREE.Vector3(Math.cos(ang) * r, (Math.random() - 0.5) * 2.2, Math.sin(ang) * r * 0.7))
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
    if (g.current) g.current.rotation.y += d * 0.12
    g.current?.children.forEach((c, i) => {
      if ((c as THREE.Mesh).isMesh) c.rotation.x += d * (0.1 + i * 0.01)
    })
  })
  return (
    <group ref={g}>
      {nodes.map((p, i) => (
        <mesh key={i} position={p} rotation={[0.4, i, 0]}>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshStandardMaterial color="#080808" metalness={0.85} roughness={0.25} envMapIntensity={1.3} />
          <WhiteEdges opacity={0.6} />
        </mesh>
      ))}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.14} toneMapped={false} />
      </lineSegments>
    </group>
  )
}

/* ---------- ACT 3 — industry data network: connected sectors + traveling pulses ---------- */
function NetworkWorld({ low }: { low: boolean }) {
  const g = useRef<THREE.Group>(null)
  const pulses = useRef<THREE.Group>(null)
  const { nodes, lines, links } = useMemo(() => {
    const n = low ? 8 : 13
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < n; i++) {
      // spread through a shallow slab, not a sphere — reads as a graph
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 6.5,
          (Math.random() - 0.5) * 3.2,
          (Math.random() - 0.5) * 3.0 - 1,
        ),
      )
    }
    const seg: number[] = []
    const lk: [number, number][] = []
    for (let i = 0; i < pts.length; i++) {
      // link each node to its two nearest neighbours
      const d = pts
        .map((p, j) => ({ j, dist: p.distanceTo(pts[i]) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 2)
      d.forEach((o) => {
        seg.push(pts[i].x, pts[i].y, pts[i].z, pts[o.j].x, pts[o.j].y, pts[o.j].z)
        lk.push([i, o.j])
      })
    }
    return { nodes: pts, lines: new Float32Array(seg), links: lk }
  }, [low])

  useFrame((state, d) => {
    if (g.current) g.current.rotation.y += d * 0.05
    if (pulses.current) {
      const t = state.clock.elapsedTime
      pulses.current.children.forEach((c, i) => {
        const [a, b] = links[i % links.length]
        const f = (t * 0.35 + i * 0.13) % 1
        c.position.lerpVectors(nodes[a], nodes[b], f)
      })
    }
  })

  return (
    <group ref={g}>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      ))}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.13} toneMapped={false} />
      </lineSegments>
      {/* data packets flowing between sectors */}
      <group ref={pulses}>
        {links.slice(0, low ? 8 : 16).map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* ---------- ACTS 5-8 — operating-center grid floor ---------- */
function GridFloor() {
  const grid = useMemo(() => new THREE.GridHelper(60, 60, '#ffffff', '#1a1a1a'), [])
  useMemo(() => {
    const m = grid.material as THREE.Material | THREE.Material[]
    ;(Array.isArray(m) ? m : [m]).forEach((mat) => {
      mat.transparent = true
      mat.opacity = 0.18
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
  const city = useRef<THREE.Group>(null)
  const modules = useRef<THREE.Group>(null)
  const network = useRef<THREE.Group>(null)
  const grid = useRef<THREE.Group>(null)
  const lookAt = useRef(new THREE.Vector3())

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05)
    worldState.smoothAct = lerp(worldState.smoothAct, worldState.targetAct, 1 - Math.pow(0.001, d))
    const a = worldState.smoothAct

    const targetPos = sampleCam(a, 'pos')
    targetPos.x += worldState.mx * 0.6
    targetPos.y += worldState.my * 0.4
    camera.position.lerp(targetPos, 1 - Math.pow(0.0001, d))
    lookAt.current.lerp(sampleCam(a, 'look'), 1 - Math.pow(0.0001, d))
    camera.lookAt(lookAt.current)

    if (root.current) {
      root.current.rotation.y = lerp(root.current.rotation.y, worldState.mx * 0.14, 0.05)
      root.current.rotation.x = lerp(root.current.rotation.x, -worldState.my * 0.07, 0.05)
    }

    const set = (ref: RefObject<THREE.Group | null>, w: number) => {
      if (!ref.current) return
      ref.current.scale.setScalar(0.0001 + w)
      ref.current.visible = w > 0.015
    }
    set(core, Math.max(bump(a, 0), 0.05 * clamp01(1 - a)))
    set(city, bump(a, 1))
    set(modules, bump(a, 2))
    set(network, bump(a, 3))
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
      <group ref={city} visible={false}>
        <CityWorld low={low} />
      </group>
      <group ref={modules} visible={false}>
        <ModulesWorld low={low} />
      </group>
      <group ref={network} visible={false}>
        <NetworkWorld low={low} />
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
      <fog attach="fog" args={['#000000', 7, 22]} />
      <ambientLight intensity={0.2} />
      {/* pure white key + soft fill — no color */}
      <pointLight position={[3, 3, 4]} intensity={36} color="#ffffff" distance={22} />
      <pointLight position={[-4, -1, 2]} intensity={12} color="#ffffff" distance={18} />
      <spotLight position={[-6, 5, 3]} intensity={22} angle={0.5} penumbra={1} color="#ffffff" />
      <Environment resolution={low ? 64 : 256}>
        <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 10, 1]} color="#ffffff" />
        <Lightformer intensity={0.6} position={[-5, -2, 4]} scale={[6, 6, 1]} color="#bfbfbf" />
        <Lightformer intensity={1.2} position={[5, 1, 3]} scale={[4, 8, 1]} color="#ffffff" />
      </Environment>

      <DataMotes count={low ? 220 : 480} />
      <Rig low={low} />

      <Postprocess low={low} />
    </>
  )
}

/* ---------- cinematic postprocessing — monochrome, white glow only ---------- */
function Postprocess({ low }: { low: boolean }) {
  if (low) {
    return (
      <EffectComposer>
        <Bloom intensity={0.65} luminanceThreshold={0.4} luminanceSmoothing={0.9} mipmapBlur radius={0.6} />
        <Vignette eskil={false} offset={0.28} darkness={0.72} />
      </EffectComposer>
    )
  }
  return (
    <EffectComposer multisampling={4}>
      <Bloom intensity={0.95} luminanceThreshold={0.35} luminanceSmoothing={0.9} mipmapBlur radius={0.7} />
      {/* softens far geometry so type always wins */}
      <DepthOfField focusDistance={0.02} focalLength={0.028} bokehScale={2.2} height={480} />
      <Vignette eskil={false} offset={0.26} darkness={0.78} />
      <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.03} />
    </EffectComposer>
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
