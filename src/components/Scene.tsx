import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Core({ reduce }: { reduce: boolean }) {
  const g = useRef<THREE.Group>(null!)
  const nodes = useRef<THREE.Group>(null!)
  const orbs = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ a: (i / 8) * 6.283, r: 2.2 + (i % 3) * 0.25, y: (i % 4 - 1.5) * 0.5 })), [])
  useFrame(({ pointer, clock }, d) => {
    const t = reduce ? 0 : clock.elapsedTime
    g.current.rotation.y += (pointer.x * 0.35 + t * 0.15 - g.current.rotation.y) * Math.min(1, d * 2)
    g.current.rotation.x += (-pointer.y * 0.25 - g.current.rotation.x) * Math.min(1, d * 2)
    const sc = Math.min(1, scrollY / innerHeight)
    g.current.scale.setScalar(1 - sc * 0.25); g.current.position.y = sc * 0.8
    nodes.current.rotation.y = t * 0.4
    nodes.current.rotation.z = Math.sin(t * 0.3) * 0.3
  })
  return (
    <group ref={g}>
      <mesh><icosahedronGeometry args={[1.6, 1]} /><meshBasicMaterial color="#8fc31f" wireframe transparent opacity={0.55} /></mesh>
      <mesh><icosahedronGeometry args={[1.05, 0]} /><meshBasicMaterial color="#b6f02a" wireframe transparent opacity={0.35} /></mesh>
      <mesh rotation={[1.2, 0, 0]}><torusGeometry args={[2.3, 0.008, 8, 120]} /><meshBasicMaterial color="#b6f02a" /></mesh>
      <group ref={nodes}>
        {orbs.map((o, i) => (
          <mesh key={i} position={[Math.cos(o.a) * o.r, o.y, Math.sin(o.a) * o.r]}>
            <octahedronGeometry args={[0.09]} /><meshBasicMaterial color={i % 2 ? '#b6f02a' : '#d4f56a'} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default function Scene({ reduce }: { reduce: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 50 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} aria-hidden>
      <Core reduce={reduce} />
    </Canvas>
  )
}
