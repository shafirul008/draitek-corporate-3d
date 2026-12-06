import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import { CoreObject } from './CoreObject'
import { Ocean } from './Ocean'
import { colors3d } from './theme'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** Kanvas 3D tetap di belakang semua kandungan halaman. */
export default function SceneCanvas() {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.6, 8], fov: 40, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[colors3d.background]} />
        <fog attach="fog" args={[colors3d.background, 12, 30]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 3]} intensity={1.2} color={colors3d.electricSoft} />
        <directionalLight position={[-5, 2, -4]} intensity={0.8} color={colors3d.violet} />
        <Suspense fallback={null}>
          <CoreObject reducedMotion={reducedMotion} />
          <Ocean />
          <Stars radius={60} depth={30} count={1800} factor={3} saturation={0} fade speed={reducedMotion ? 0 : 0.4} />
          <Sparkles count={60} scale={[10, 5, 6]} size={2} speed={reducedMotion ? 0 : 0.25} color={colors3d.electricSoft} opacity={0.5} />
        </Suspense>
      </Canvas>
      {/* Vignette supaya teks kekal mudah dibaca */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(3_8_22/0.75)_100%)]" />
    </div>
  )
}
