import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Vector2, type Group } from "three"
import type { ModelProps } from "../modelRegistry.types"

// Perfil del bronce (radio, altura) girado con LatheGeometry.
const bellProfile = [
  [0.01, 0.0],
  [0.42, 0.0],
  [0.48, -0.22],
  [0.68, -0.75],
  [0.95, -1.35],
  [1.12, -1.68],
  [1.02, -1.72],
  [0.86, -1.35],
  [0.6, -0.75],
  [0.36, -0.22],
  [0.01, -0.18],
] as const

const WOOD = { color: "#4a2c18", roughness: 0.8, metalness: 0.05 }
const BRONZE = { color: "#8c5828", roughness: 0.38, metalness: 0.78 }
const DARK_BRONZE = { color: "#5c3716", roughness: 0.5, metalness: 0.7 }
const CRACK = { color: "#170f0a", roughness: 0.95, metalness: 0.1 }

// Campana de San Francisco (Sucre) con la fisura del 25 de mayo de 1809.
// Cada vez que actionCount cambia, repica con un balanceo amortiguado.
export function CampanaLibertad({ actionCount }: ModelProps) {
  const bellRef = useRef<Group>(null)
  const clapperRef = useRef<Group>(null)
  const energy = useRef(0)
  const time = useRef(0)

  const points = useMemo(
    () => bellProfile.map(([x, y]) => new Vector2(x, y)),
    []
  )

  useEffect(() => {
    if (actionCount === 0) return
    energy.current = 1
    time.current = 0
  }, [actionCount])

  useFrame((_, delta) => {
    const bell = bellRef.current
    const clapper = clapperRef.current
    if (!bell || !clapper) return

    if (energy.current > 0.001) {
      time.current += delta
      const swing = Math.sin(time.current * 9.5) * 0.24 * energy.current
      bell.rotation.z = swing
      // El badajo va con un ligero desfase respecto a la campana.
      clapper.rotation.z = -swing * 0.45
      energy.current *= Math.exp(-delta * 1.35)
    } else {
      bell.rotation.z = 0
      clapper.rotation.z = 0
    }
  })

  return (
    <group>
      {/* Yugo y viga de madera */}
      <mesh position={[0, 1.55, 0]}>
        <boxGeometry args={[1.7, 0.42, 0.9]} />
        <meshStandardMaterial {...WOOD} />
      </mesh>
      <mesh position={[0, 1.95, 0]}>
        <boxGeometry args={[2.6, 0.22, 0.35]} />
        <meshStandardMaterial {...WOOD} />
      </mesh>

      {/* Pivote de balanceo */}
      <group ref={bellRef} position={[0, 1.45, 0]}>
        <mesh>
          <latheGeometry args={[points, 48]} />
          <meshStandardMaterial {...BRONZE} />
        </mesh>

        {/* Molduras */}
        <mesh position={[0, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.46, 0.03, 12, 48]} />
          <meshStandardMaterial {...DARK_BRONZE} />
        </mesh>
        <mesh position={[0, -0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.74, 0.035, 12, 48]} />
          <meshStandardMaterial {...DARK_BRONZE} />
        </mesh>

        {/* Fisura en el frente inferior derecho */}
        <mesh position={[0.38, -1.28, 0.96]} rotation={[0, 0.36, -0.22]}>
          <boxGeometry args={[0.045, 0.82, 0.08]} />
          <meshStandardMaterial {...CRACK} />
        </mesh>

        {/* Badajo */}
        <group ref={clapperRef} position={[0, -0.25, 0]}>
          <mesh position={[0, -0.72, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 1.45, 12]} />
            <meshStandardMaterial {...DARK_BRONZE} />
          </mesh>
          <mesh position={[0, -1.45, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial {...DARK_BRONZE} />
          </mesh>
        </group>
      </group>
    </group>
  )
}
