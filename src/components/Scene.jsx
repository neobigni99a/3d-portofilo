import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, Icosahedron, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

function CameraRig({ pointer, reduced }) {
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const targetX = reduced ? 0 : pointer.current.x * 0.35
    const targetY = reduced ? 0 : pointer.current.y * 0.22
    const baseZ = 5.4
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2.5, delta)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY + Math.sin(t * 0.25) * 0.05, 2.5, delta)
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, baseZ, 2, delta)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

function Orb({ pointer, reduced }) {
  const mesh = useRef()
  const material = useRef()
  const wire = useRef()

  useFrame((state, delta) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    const targetRotX = pointer.current.y * 0.32
    const targetRotY = pointer.current.x * 0.5
    mesh.current.rotation.x = THREE.MathUtils.damp(mesh.current.rotation.x, targetRotX, 3.2, delta)
    mesh.current.rotation.y = THREE.MathUtils.damp(mesh.current.rotation.y, targetRotY + t * 0.12, 3.2, delta)
    mesh.current.rotation.z = THREE.MathUtils.damp(mesh.current.rotation.z, pointer.current.x * 0.1, 2.2, delta)

    const pulse = 1 + Math.sin(t * 0.7) * 0.018
    mesh.current.scale.setScalar(THREE.MathUtils.damp(mesh.current.scale.x, pulse, 2, delta))

    if (material.current) {
      const targetDistort = reduced ? 0.26 : 0.34 + Math.sin(t * 0.75) * 0.07 + Math.abs(pointer.current.x) * 0.05
      material.current.distort = THREE.MathUtils.damp(material.current.distort, targetDistort, 1.6, delta)
    }
    if (wire.current) {
      wire.current.rotation.x = mesh.current.rotation.x * 0.6 + t * 0.06
      wire.current.rotation.y = -mesh.current.rotation.y * 0.8 - t * 0.08
      wire.current.rotation.z = t * 0.04
      const ws = 1.18 + Math.sin(t * 0.5) * 0.01
      wire.current.scale.setScalar(ws)
    }
  })

  return (
    <Float speed={reduced ? 0 : 1.5} rotationIntensity={reduced ? 0 : 0.15} floatIntensity={reduced ? 0 : 0.75}>
      <group>
        <Icosahedron ref={mesh} args={[1.45, 64]}>
          <MeshDistortMaterial
            ref={material}
            color="#cfe85a"
            roughness={0.1}
            metalness={0.95}
            distort={0.34}
            speed={reduced ? 0 : 1.8}
            envMapIntensity={1.5}
          />
        </Icosahedron>

        {/* inner core */}
        <mesh>
          <sphereGeometry args={[0.72, 48, 48]} />
          <meshBasicMaterial color="#eaff8a" transparent opacity={0.08} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial color="#d7ff6a" emissive="#d7ff6a" emissiveIntensity={0.35} roughness={0.2} metalness={0.6} transparent opacity={0.18} />
        </mesh>

        {/* wireframe shell */}
        <mesh ref={wire}>
          <icosahedronGeometry args={[1.75, 1]} />
          <meshBasicMaterial color="#d7ff6a" wireframe transparent opacity={0.12} />
        </mesh>
      </group>
    </Float>
  )
}

function Ring({ radius, tube, color, speed, rotation, opacity = 0.55, dash = false }) {
  const ref = useRef()
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += speed[0] * delta
    ref.current.rotation.y += speed[1] * delta
    ref.current.rotation.z += speed[2] * delta
  })
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, tube, 40, 220]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.18} transparent opacity={opacity} emissive={color} emissiveIntensity={dash ? 0.25 : 0.05} />
    </mesh>
  )
}

function OrbitalBeads({ radius = 2.1, count = 18, color = '#d7ff6a', speed = 0.18, tilt = [1.1, 0.2, 0] }) {
  const group = useRef()
  const beads = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const a = (i / count) * Math.PI * 2
      return { a, x: Math.cos(a) * radius, y: Math.sin(a) * radius, z: 0, s: 0.015 + (i % 3) * 0.006 }
    })
  }, [count, radius])
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.x = tilt[0] + Math.sin(state.clock.elapsedTime * 0.2) * 0.04
    group.current.rotation.y = tilt[1] + state.clock.elapsedTime * speed
    group.current.rotation.z = tilt[2]
  })
  return (
    <group ref={group}>
      {beads.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, b.z]}>
          <sphereGeometry args={[b.s, 12, 12]} />
          <meshBasicMaterial color={color} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  )
}

function Particles({ count = 260 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 4.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4.8
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.016
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#d7ff6a" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function GlowPlane() {
  return (
    <mesh position={[0, -0.1, -1.2]} rotation={[0, 0, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshBasicMaterial color="#9ef0ff" transparent opacity={0.02} />
    </mesh>
  )
}

export default function Scene({ pointer, reduced = false }) {
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  const particleCount = isMobile ? 110 : 260
  const sparkleCount = isMobile ? 35 : 80

  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      dpr={[1, isMobile ? 1.4 : 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <fog attach="fog" args={['#0a0a0b', 7, 14]} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 5, 3]} intensity={1.5} color="#fff6df" />
      <directionalLight position={[-5, -2, -3]} intensity={0.75} color="#9ef0ff" />
      <pointLight position={[3, -2, 3]} intensity={1.4} color="#d7ff6a" />
      <pointLight position={[-3, 2, 2]} intensity={0.8} color="#9ef0ff" />
      <pointLight position={[0, -3, 2]} intensity={0.5} color="#ffb86b" />

      <CameraRig pointer={pointer} reduced={reduced} />
      <Orb pointer={pointer} reduced={reduced} />

      <Ring radius={2.15} tube={0.009} color="#d7ff6a" speed={[0.07, 0.11, 0]} rotation={[1.1, 0.2, 0]} opacity={0.6} />
      <Ring radius={2.55} tube={0.006} color="#9ef0ff" speed={[0.04, -0.075, 0.018]} rotation={[0.5, 1.2, 0.4]} opacity={0.35} />
      <Ring radius={1.85} tube={0.005} color="#ffb86b" speed={[-0.055, 0.045, 0.025]} rotation={[1.8, 0.4, 0.2]} opacity={0.32} />
      <OrbitalBeads radius={2.15} count={isMobile ? 10 : 20} color="#d7ff6a" speed={0.16} tilt={[1.1, 0.2, 0]} />
      <OrbitalBeads radius={2.55} count={isMobile ? 8 : 14} color="#9ef0ff" speed={-0.1} tilt={[0.5, 1.2, 0.4]} />

      <Particles count={particleCount} />
      <Sparkles count={sparkleCount} scale={[7, 5, 4]} size={1.6} speed={0.25} opacity={0.35} color="#d7ff6a" />
      <Stars radius={30} depth={20} count={isMobile ? 300 : 900} factor={2} saturation={0} fade speed={0.4} />

      <Environment preset="city" />
      <GlowPlane />
    </Canvas>
  )
}
