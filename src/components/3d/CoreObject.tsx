import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { layers } from '../../data/technology'
import { products } from '../../data/products'
import { scrollStore } from '../scroll/scrollStore'
import { phases } from '../scroll/progress'
import { colors3d } from './theme'

const PLATE_RADIUS = 1.35
const PLATE_HEIGHT = 0.2
const PLATE_GAP = 0.06
/** Lapisan plat = semua lapisan kecuali "core" (teras ialah objek bercahaya di tengah). */
const plateLayers = layers.filter((l) => l.id !== 'core')

const lerp = THREE.MathUtils.lerp

/**
 * Objek utama: teras bercahaya di dalam menara plat heksagon.
 * Setiap frame, kedudukan dikira daripada kemajuan scroll:
 *  01 Core      → objek muncul
 *  02 Layers    → plat terurai menegak, teras terdedah
 *  03 Ecosystem → modul produk keluar dan mengorbit, garisan sambungan muncul
 *  04 Vision    → plat bercantum semula, modul membentuk lingkaran
 */
export function CoreObject({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const root = useRef<THREE.Group>(null)
  const tower = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const coreShell = useRef<THREE.Mesh>(null)
  const plates = useRef<(THREE.Group | null)[]>([])
  const plateMats = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])
  const modules = useRef<(THREE.Group | null)[]>([])
  const labelGroups = useRef<(THREE.Group | null)[]>([])
  const labels = useRef<(HTMLDivElement | null)[]>([])
  const lines = useRef<THREE.LineSegments>(null)
  const smoothed = useRef(0)

  const { size, camera } = useThree()
  const isMobile = size.width < 768

  const plateGeometry = useMemo(() => new THREE.CylinderGeometry(PLATE_RADIUS, PLATE_RADIUS, PLATE_HEIGHT, 6, 1), [])
  const plateEdges = useMemo(() => new THREE.EdgesGeometry(plateGeometry), [plateGeometry])
  const linePositions = useMemo(() => new Float32Array(products.length * 6), [])

  const stackHeight = plateLayers.length * (PLATE_HEIGHT + PLATE_GAP)

  useFrame((state, delta) => {
    smoothed.current = THREE.MathUtils.damp(smoothed.current, scrollStore.progress, 4, delta)
    const p = smoothed.current
    const { appear, explode, ecosystem, vision } = phases(p)
    const t = state.clock.elapsedTime
    const spin = reducedMotion ? 0 : 1

    // Kemunculan awal (juga beranimasi semasa halaman dimuatkan)
    const intro = Math.min(1, t / 1.6)
    const introEase = 1 - Math.pow(1 - intro, 3)

    if (root.current) {
      // Desktop: objek di kanan untuk bab 01–02, ke tengah untuk 03–04
      const sideX = isMobile ? 0 : 2.1
      root.current.position.x = lerp(sideX, 0, ecosystem)
      root.current.position.y = isMobile ? lerp(0.9, 0.3, ecosystem) : 0
      const s = introEase * lerp(0.85, 1, appear) * (isMobile ? 0.75 : 1) * lerp(1, 1.08, vision)
      root.current.scale.setScalar(s)
      root.current.rotation.y = t * 0.12 * spin + explode * 0.6
      root.current.rotation.x = lerp(0.18, 0.05, ecosystem)
    }

    // Teras
    if (core.current && coreShell.current) {
      const pulse = 1 + Math.sin(t * 2) * 0.04 * spin
      const coreScale = lerp(0.42, 0.62, explode) * pulse * lerp(1, 0.85, ecosystem) * lerp(1, 1.15, vision)
      core.current.scale.setScalar(coreScale)
      core.current.rotation.set(t * 0.3 * spin, t * 0.4 * spin, 0)
      coreShell.current.scale.setScalar(coreScale * 1.45)
      coreShell.current.rotation.set(-t * 0.2 * spin, t * 0.25 * spin, 0)
    }

    // Plat lapisan
    const gap = lerp(0, 0.75, explode) * (1 - vision)
    const ecoShrink = lerp(1, 0.7, ecosystem * (1 - vision))
    plateLayers.forEach((_, i) => {
      const g = plates.current[i]
      if (!g) return
      const base = i * (PLATE_HEIGHT + PLATE_GAP) - stackHeight / 2 + PLATE_HEIGHT / 2
      const centred = i - (plateLayers.length - 1) / 2
      g.position.y = (base + centred * gap) * ecoShrink
      g.rotation.y = centred * 0.35 * explode * (1 - vision) + (vision * Math.PI) / 3
      g.scale.setScalar(ecoShrink)
      const mat = plateMats.current[i]
      if (mat) mat.opacity = lerp(0.42, 0.22, explode) * lerp(1, 0.7, ecosystem) + vision * 0.15
    })

    // Modul produk + garisan sambungan
    const n = products.length
    const radius = (isMobile ? 2.0 : 2.6) * lerp(1, 1.1, vision)
    products.forEach((_, i) => {
      const m = modules.current[i]
      if (!m) return
      const angle = (i / n) * Math.PI * 2 + t * 0.15 * spin * ecosystem + Math.PI / 2
      const orbitY = lerp(Math.sin(angle * 2 + t * 0.5 * spin) * 0.25, 0.4, vision)
      const from = new THREE.Vector3(0, stackHeight / 2, 0)
      const to = new THREE.Vector3(Math.cos(angle) * radius, orbitY, Math.sin(angle) * radius)
      m.position.lerpVectors(from, to, ecosystem)
      m.scale.setScalar(Math.max(0.0001, ecosystem))
      m.rotation.set(t * 0.4 * spin, t * 0.6 * spin, 0)

      linePositions.set([0, 0, 0, m.position.x, m.position.y, m.position.z], i * 6)

      const lg = labelGroups.current[i]
      if (lg) {
        lg.position.copy(m.position)
        lg.position.y += 0.9 * Math.max(0.0001, ecosystem)
        lg.scale.setScalar(1)
      }
      const label = labels.current[i]
      if (label) label.style.opacity = String(Math.max(0, (ecosystem - 0.3) / 0.7) * (1 - vision * 0.4))
    })
    if (lines.current) {
      lines.current.geometry.attributes.position.needsUpdate = true
      ;(lines.current.material as THREE.LineBasicMaterial).opacity = ecosystem * 0.6
    }

    // Kamera: naik sedikit pada bab 04 untuk melihat ekosistem dan lautan
    camera.position.y = lerp(0.6, 2.2, vision)
    camera.position.z = lerp(isMobile ? 10 : 8, isMobile ? 11.5 : 9.5, ecosystem)
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={root}>
      <group ref={tower}>
        {/* Teras bercahaya */}
        <mesh ref={core}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#0b3d7a" emissive={colors3d.electric} emissiveIntensity={0.9} roughness={0.3} metalness={0.6} flatShading />
        </mesh>
        <mesh ref={coreShell}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={colors3d.violet} wireframe transparent opacity={0.55} />
        </mesh>
        <pointLight color={colors3d.electric} intensity={18} distance={9} />

        {/* Plat lapisan heksagon */}
        {plateLayers.map((layer, i) => (
          <group key={layer.id} ref={(el) => { plates.current[i] = el }} name={layer.name}>
            <mesh geometry={plateGeometry}>
              <meshPhysicalMaterial
                ref={(el) => { plateMats.current[i] = el }}
                color={i % 2 ? colors3d.navy : '#0d2a5c'}
                metalness={0.4}
                roughness={0.15}
                clearcoat={1}
                transparent
                opacity={0.42}
                depthWrite={false}
              />
            </mesh>
            <lineSegments geometry={plateEdges}>
              <lineBasicMaterial color={i === plateLayers.length - 1 ? colors3d.violet : colors3d.electric} transparent opacity={0.9} />
            </lineSegments>
          </group>
        ))}
      </group>

      {/* Modul platform (satu bagi setiap produk dalam src/data/products.ts) */}
      {products.map((product, i) => (
        <group key={product.id} ref={(el) => { modules.current[i] = el }} scale={0.0001}>
          <mesh>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color={i % 2 ? colors3d.violet : colors3d.electric} emissive={i % 2 ? colors3d.violet : colors3d.electric} emissiveIntensity={1.4} flatShading />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.5, 0]} />
            <meshBasicMaterial color={colors3d.electricSoft} wireframe transparent opacity={0.35} />
          </mesh>
        </group>
      ))}

      {/* Label produk — berasingan daripada modul supaya putaran cube tidak sembunyikan label */}
      {products.map((product, i) => (
        <group key={`label-${product.id}`} ref={(el) => { labelGroups.current[i] = el }}>
          <Html center distanceFactor={6} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
            <div
              ref={(el) => { labels.current[i] = el }}
              style={{ opacity: 0 }}
              className="glass rounded-full px-3 py-1 text-xs text-white"
            >
              <span className="font-semibold">{product.name}</span>
              <span className="text-electric-300"> · {product.tagline}</span>
            </div>
          </Html>
        </group>
      ))}

      {/* Garisan sambungan teras → modul */}
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={colors3d.electric} transparent opacity={0} />
      </lineSegments>
    </group>
  )
}
