import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { services } from '../../data/content'
import { useLowPower } from '../../lib/utils'

type NodePt = { pos: THREE.Vector3; title: string; copy: string }

function useNodes(): NodePt[] {
  return useMemo(() => {
    // fibonacci sphere for even placement
    const n = services.length
    const golden = Math.PI * (3 - Math.sqrt(5))
    return services.map((s, i) => {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = golden * i
      const R = 3.1
      return {
        pos: new THREE.Vector3(Math.cos(theta) * r * R, y * R, Math.sin(theta) * r * R),
        title: s.title,
        copy: s.copy,
      }
    })
  }, [])
}

function Connections({ nodes }: { nodes: NodePt[] }) {
  const geo = useMemo(() => {
    const pts: number[] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].pos.distanceTo(nodes[j].pos) < 4.6) {
          pts.push(...nodes[i].pos.toArray(), ...nodes[j].pos.toArray())
        }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [nodes])

  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#ffffff" transparent opacity={0.1} />
    </lineSegments>
  )
}

function Node({
  node,
  active,
  onHover,
}: {
  node: NodePt
  active: boolean
  onHover: (v: boolean) => void
}) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame(() => {
    if (mesh.current) {
      const target = active ? 1.7 : 1
      mesh.current.scale.lerp(new THREE.Vector3(target, target, target), 0.15)
    }
  })
  return (
    <group position={node.pos}>
      <mesh
        ref={mesh}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(true)
        }}
        onPointerOut={() => onHover(false)}
      >
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={active ? 1.6 : 0.5}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
      {active && (
        <Html center distanceFactor={9} className="pointer-events-none">
          <div className="w-56 -translate-y-24 text-center">
            <div className="font-display text-lg text-paper">{node.title}</div>
            <div className="mt-1 text-xs leading-snug text-white-70">{node.copy}</div>
          </div>
        </Html>
      )}
    </group>
  )
}

function Galaxy({ low }: { low: boolean }) {
  const nodes = useNodes()
  const group = useRef<THREE.Group>(null)
  const [active, setActive] = useState<number | null>(null)

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * (active === null ? 0.08 : 0.02)
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * 0.3,
        0.04,
      )
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={30} />
      <group ref={group}>
        {!low && <Connections nodes={nodes} />}
        {nodes.map((nd, i) => (
          <Node
            key={i}
            node={nd}
            active={active === i}
            onHover={(v) => setActive(v ? i : (prev) => (prev === i ? null : prev))}
          />
        ))}
      </group>
    </>
  )
}

export default function ServiceGalaxy() {
  const low = useLowPower()
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={low ? [1, 1.2] : [1, 1.8]}
      camera={{ position: [0, 0, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Galaxy low={low} />
      </Suspense>
    </Canvas>
  )
}
