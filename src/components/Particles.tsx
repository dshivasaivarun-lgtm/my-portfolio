import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Field({ reduce }: { reduce: boolean }) {
  const g = useRef<THREE.Group>(null!)
  const sy = useRef(0)
  const mouse = useRef({ x: 0, y: 0 })
  const pos = useMemo(() => {
    const n = innerWidth < 700 ? 350 : 800, a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) a.set([(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8], i * 3)
    return a
  }, [])
  useEffect(() => {
    const m = (e: PointerEvent) => { mouse.current.x = e.clientX / innerWidth - 0.5; mouse.current.y = e.clientY / innerHeight - 0.5 }
    addEventListener('pointermove', m); return () => removeEventListener('pointermove', m)
  }, [])
  useFrame(({ clock }, d) => {
    const k = Math.min(1, d * 2), t = reduce ? 0 : clock.elapsedTime
    g.current.position.x += (-mouse.current.x * 0.8 - g.current.position.x) * k
    // The field repeats every 14 units (three stacked copies), so the offset wraps and dots never run out.
    sy.current += (scrollY * 0.003 + mouse.current.y * 0.5 - sy.current) * k
    g.current.position.y = ((sy.current % 14) + 14) % 14
    g.current.rotation.y = t * 0.02; g.current.rotation.z = Math.sin(t * 0.05) * 0.05
  })
  return (
    <group ref={g}>
      {[-14, 0, 14].map(y => (
        <points key={y} position={[0, y, 0]}>
          <bufferGeometry><bufferAttribute attach="attributes-position" array={pos} count={pos.length / 3} itemSize={3} /></bufferGeometry>
          <pointsMaterial size={0.035} color="#b6f02a" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
        </points>))}
    </group>
  )
}

export default function Particles({ reduce }: { reduce: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 7], fov: 60 }} dpr={[1, 1.5]} frameloop={reduce ? 'demand' : 'always'} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
        <Field reduce={reduce} />
      </Canvas>
    </div>
  )
}
