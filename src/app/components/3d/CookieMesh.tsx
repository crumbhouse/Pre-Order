import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ChipPosition {
  x: number;
  y: number;
  z: number;
}

interface CookieMeshProps {
  position?: [number, number, number];
  scale?: number;
  rotationSpeed?: number;
  floatSpeed?: number;
  floatAmplitude?: number;
  color?: string;
  chipColor?: string;
  rotationOffset?: number;
}

export function CookieMesh({
  position = [0, 0, 0],
  scale = 1,
  rotationSpeed = 0.003,
  floatSpeed = 0.8,
  floatAmplitude = 0.15,
  color = '#8B5734',
  chipColor = '#1C0A02',
  rotationOffset = 0,
}: CookieMeshProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const initialY = position[1];

  const chipPositions = useMemo<ChipPosition[]>(() => {
    const positions: ChipPosition[] = [];
    const count = 8;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + 0.3;
      const radius = 0.4 + Math.random() * 0.65;
      positions.push({
        x: Math.cos(angle) * radius,
        y: 0.1,
        z: Math.sin(angle) * radius,
      });
    }
    // Center chip
    positions.push({ x: 0.1, y: 0.1, z: -0.1 });
    positions.push({ x: -0.2, y: 0.1, z: 0.2 });
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime + rotationOffset;
    groupRef.current.rotation.y += rotationSpeed;
    groupRef.current.position.y = initialY + Math.sin(t * floatSpeed) * floatAmplitude;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Main cookie body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.4, 1.3, 0.2, 32, 2]} />
        <meshStandardMaterial
          color={color}
          roughness={0.88}
          metalness={0.02}
        />
      </mesh>

      {/* Top surface - slightly lighter */}
      <mesh position={[0, 0.11, 0]}>
        <cylinderGeometry args={[1.35, 1.35, 0.02, 32]} />
        <meshStandardMaterial
          color={lightenColor(color, 1.15)}
          roughness={0.92}
          metalness={0}
        />
      </mesh>

      {/* Subtle cracks/texture lines */}
      {[0, 60, 120].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos((angle * Math.PI) / 180) * 0.5, 0.13, Math.sin((angle * Math.PI) / 180) * 0.5]}
          rotation={[Math.PI / 2, 0, (angle * Math.PI) / 180]}
        >
          <boxGeometry args={[0.6, 0.02, 0.01]} />
          <meshStandardMaterial color={chipColor} roughness={1} opacity={0.5} transparent />
        </mesh>
      ))}

      {/* Chocolate chips */}
      {chipPositions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]} castShadow>
          <sphereGeometry args={[0.13, 8, 8]} />
          <meshStandardMaterial
            color={chipColor}
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>
      ))}

      {/* Edge highlight */}
      <mesh>
        <torusGeometry args={[1.35, 0.055, 8, 48]} />
        <meshStandardMaterial
          color={lightenColor(color, 0.75)}
          roughness={0.9}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

interface FloatingCrumbProps {
  position: [number, number, number];
  size?: number;
  speed?: number;
}

export function FloatingCrumb({ position, size = 0.08, speed = 1 }: FloatingCrumbProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const initialY = position[1];
  const offset = Math.random() * Math.PI * 2;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime * speed + offset;
    meshRef.current.position.y = initialY + Math.sin(t * 0.7) * 0.2;
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.z += 0.007;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size * 0.6, size * 0.8]} />
      <meshStandardMaterial color="#7a4520" roughness={0.9} metalness={0} />
    </mesh>
  );
}

function lightenColor(color: string, factor: number): string {
  const parsedColor = new THREE.Color(color);
  parsedColor.r = Math.min(1, parsedColor.r * factor);
  parsedColor.g = Math.min(1, parsedColor.g * factor);
  parsedColor.b = Math.min(1, parsedColor.b * factor);
  return `#${parsedColor.getHexString()}`;
}