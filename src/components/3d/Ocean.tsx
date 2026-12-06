import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { colors3d } from './theme'

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying float vHeight;
  varying vec3 vWorld;

  float wave(vec2 p, vec2 dir, float freq, float speed, float amp) {
    return sin(dot(p, dir) * freq + uTime * speed) * amp;
  }

  void main() {
    vec3 pos = position;
    float h = 0.0;
    h += wave(pos.xy, normalize(vec2(1.0, 0.6)), 0.35, 0.9, 0.22);
    h += wave(pos.xy, normalize(vec2(-0.7, 1.0)), 0.6, 1.3, 0.12);
    h += wave(pos.xy, normalize(vec2(0.2, -1.0)), 1.3, 1.8, 0.05);
    h += wave(pos.xy, normalize(vec2(1.0, -0.3)), 2.4, 2.4, 0.02);
    pos.z += h;
    vHeight = h;
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uDeep;
  uniform vec3 uCrest;
  uniform vec3 uGlow;
  uniform vec3 uBackground;
  uniform float uTime;
  varying float vHeight;
  varying vec3 vWorld;

  void main() {
    float crest = smoothstep(-0.15, 0.35, vHeight);
    vec3 col = mix(uDeep, uCrest, crest * 0.55);

    // Garisan cahaya (caustic) halus di puncak ombak
    float lines = sin(vWorld.x * 3.0 + vHeight * 18.0 + uTime * 0.6) * 0.5 + 0.5;
    col += uGlow * pow(lines, 24.0) * crest * 0.35;

    // Pantulan cahaya teras di tengah
    float d = length(vWorld.xz - vec2(0.0, -1.0));
    col += uGlow * exp(-d * 0.45) * 0.28;

    // Pudar ke warna latar mengikut jarak (kabus)
    float dist = length(vWorld - cameraPosition);
    float fog = smoothstep(8.0, 34.0, dist);
    gl_FragColor = vec4(mix(col, uBackground, fog), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

/** Permukaan lautan 3D beranimasi (shader) di bawah objek teras. */
export function Ocean({ y = -2.6 }: { y?: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#041229') },
      uCrest: { value: new THREE.Color('#0f3f7a') },
      uGlow: { value: new THREE.Color(colors3d.electric) },
      uBackground: { value: new THREE.Color(colors3d.background) },
    }),
    [],
  )

  useFrame((_, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta
  })

  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, y, -6]}>
      <planeGeometry args={[80, 50, 220, 140]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </mesh>
  )
}
