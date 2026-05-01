'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useFloorStore } from '@/stores/floor-store'
import { useAgentStore } from '@/stores/agent-store'
import * as THREE from 'three'

function CastleTower({
  y,
  height,
  isActive,
  color,
  glowColor,
  agentCount,
}: {
  y: number
  height: number
  isActive: boolean
  color: string
  glowColor: string
  agentCount: number
}) {
  const groupRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const particleRefs = useRef<THREE.Mesh[]>([])

  useFrame((_, delta) => {
    if (groupRef.current && isActive) {
      groupRef.current.rotation.y += delta * 0.08
    }
    if (glowRef.current) {
      const target = isActive ? 0.6 : 0.1
      const material = glowRef.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity += (target - material.emissiveIntensity) * 0.05
    }
    const t = performance.now() * 0.001
    particleRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.position.x = Math.cos(i * 2.5 + t) * 0.9
        mesh.position.z = Math.sin(i * 2.5 + t) * 0.9
      }
    })
  })

  return (
    <group ref={groupRef} position={[0, y, 0]}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.6, 0.8, height, 8]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={isActive ? 0.5 : 0.12}
          emissive={color}
          emissiveIntensity={isActive ? 0.3 : 0.03}
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      <mesh ref={glowRef} position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.65, 0.85, height, 8]} />
        <meshStandardMaterial
          color={glowColor}
          transparent
          opacity={0.08}
          emissive={glowColor}
          emissiveIntensity={0.1}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, height + 0.3, 0]}>
        <coneGeometry args={[0.7, 0.6, 8]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={isActive ? 0.5 : 0.12}
          emissive={color}
          emissiveIntensity={isActive ? 0.3 : 0.03}
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      {Array.from({ length: agentCount }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            particleRefs.current[i] = el as THREE.Mesh
          }}
          position={[0, height * 0.3 + i * 0.5, 0]}
        >
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={isActive ? 0.9 : 0.1}
          />
        </mesh>
      ))}

      {isActive && (
        <pointLight color={glowColor} intensity={1.5} distance={4} position={[0, height / 2, 0]} />
      )}
    </group>
  )
}

function ConnectingBridge({
  fromY,
  toY,
  color,
  isActive,
}: {
  fromY: number
  toY: number
  color: string
  isActive: boolean
}) {
  const midY = (fromY + toY) / 2
  const length = Math.abs(toY - fromY)

  return (
    <mesh position={[1.2, midY, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.04, 0.04, length, 6]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={isActive ? 0.3 : 0.05}
        emissive={color}
        emissiveIntensity={isActive ? 0.2 : 0.01}
      />
    </mesh>
  )
}

function Scene() {
  const activeFloorId = useFloorStore((s) => s.activeFloorId)
  const floors = useFloorStore((s) => s.floors)
  const agents = useAgentStore((s) => s.agents)

  const floorData = useMemo(
    () =>
      floors.map((f) => ({
        ...f,
        agentCount: agents.filter((a) => a.currentFloor === f.id).length,
      })),
    [floors, agents]
  )

  const towerSpacing = 2.2
  const startY = -((floorData.length - 1) * towerSpacing) / 2

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 8, 5]} intensity={0.3} />
      <pointLight position={[-3, 2, -3]} intensity={0.2} color="#1a1a3e" />

      {floorData.map((floor, index) => {
        const y = startY + index * towerSpacing
        return (
          <CastleTower
            key={floor.id}
            y={y}
            height={1.6}
            isActive={floor.id === activeFloorId}
            color={floor.theme.accent}
            glowColor={floor.theme.glow}
            agentCount={floor.agentCount}
          />
        )
      })}

      {floorData.slice(0, -1).map((floor, index) => {
        const fromY = startY + index * towerSpacing + 0.8
        const toY = startY + (index + 1) * towerSpacing - 0.8
        return (
          <ConnectingBridge
            key={`bridge-${floor.id}`}
            fromY={fromY}
            toY={toY}
            color={floor.theme.accent}
            isActive={
              floor.id === activeFloorId ||
              floorData[index + 1]?.id === activeFloorId
            }
          />
        )
      })}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, startY - 1.5, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial
          color="#0a0a14"
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>

      <gridHelper
        args={[8, 16, '#ffffff08', '#ffffff03']}
        position={[0, startY - 1.5, 0]}
      />
    </>
  )
}

export function FloorScene() {
  return (
    <div className="absolute inset-0 z-0 opacity-35 pointer-events-none">
      <Canvas
        camera={{ position: [5, 2, 7], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
