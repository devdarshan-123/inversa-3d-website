import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { ParticleField } from './ParticleField'
import { useLowPower } from '../../lib/utils'

/** Metallic distorted core wrapped in a slowly rotating wireframe shell. */
function Core({ low }: { low: boolean }) {
  const group = useRef<THREE.Group>(null)
  const wire = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12
      // ease group toward pointer for parallax/perspective
      const px = state.pointer.x * 0.35
      const py = state.pointer.y * 0.25
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, py, 0.05)
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, px, 0.05)
    }
    if (wire.current) wire.current.rotation.y -= delta * 0.25
  })

  return (
    <group ref={group}>
      {/* solid metallic core */}
      <mesh castShadow>
        <icosahedronGeometry args={[1.5, low ? 6 : 24]} />
        <MeshDistortMaterial
          color="#0a0a0a"
          metalness={1}
          roughness={0.18}
          distort={0.35}
          speed={1.4}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* wireframe shell */}
      <mesh ref={wire} scale={1.9}>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  )
}

/** Pointer-driven key light for cinematic rim lighting. */
function PointerLight() {
  const light = useRef<THREE.PointLight>(null)
  const { viewport } = useThree()
  useFrame((state) => {
    if (light.current) {
      light.current.position.x = state.pointer.x * viewport.width * 0.6
      light.current.position.y = state.pointer.y * viewport.height * 0.6
    }
  })
  return <pointLight ref={light} position={[3, 2, 4]} intensity={40} color="#ffffff" distance={20} />
}

function Scene({ low }: { low: boolean }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <PointerLight />
      <spotLight position={[-6, 4, 2]} intensity={30} angle={0.5} penumbra={1} color="#ffffff" />

      {/* in-scene environment (no external HDR fetch) for real metal reflections */}
      <Environment resolution={low ? 64 : 256}>
        <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 10, 1]} color="#ffffff" />
        <Lightformer intensity={0.6} position={[-5, -2, 4]} scale={[6, 6, 1]} color="#8a8a8a" />
        <Lightformer intensity={1.2} position={[5, 1, 3]} scale={[4, 8, 1]} color="#ffffff" />
      </Environment>

      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
        <Core low={low} />
      </Float>

      {!low && <ParticleField count={900} radius={7} />}
    </>
  )
}

export default function HeroScene() {
  const low = useLowPower()
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={low ? [1, 1.2] : [1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <Scene low={low} />
      </Suspense>
    </Canvas>
  )
}
