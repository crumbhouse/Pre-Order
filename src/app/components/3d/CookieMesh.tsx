import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  position?: [number, number, number];
  scale?: number;
  rotationOffset?: number;
}

export function CookieMesh({
  position = [0, 0, 0],
  scale = 1,
  rotationOffset = 0,
}: Props) {
  const group = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime + rotationOffset;

    // Stand the cookie vertically and add a small cinematic tilt
    group.current.rotation.x = Math.PI / 2 - 0.22; // near-vertical, slightly tilted

    // Very slow subtle rotation around its vertical axis (using delta for smoothness)
    group.current.rotation.y += delta * 0.08;

    // Gentle slow float (slower period, slightly larger amplitude)
    group.current.position.y = position[1] + Math.sin(t * 0.5) * 0.08;

    // Tiny natural drift for depth (non-distracting)
    group.current.position.x = position[0] + Math.sin(t * 0.12 + rotationOffset) * 0.02;
    group.current.position.z = position[2] + Math.cos(t * 0.1 + rotationOffset) * 0.01;
  });

  const chips: [number, number, number][] = [
    [-0.38, 0.165, 0.22],
    [-0.15, 0.165, -0.42],
    [0.32,  0.165, 0.28],
    [0.44,  0.165, -0.08],
    [0.0,   0.165, 0.48],
    [-0.52, 0.165, 0.02],
    [0.18,  0.165, -0.2],
    [-0.25, 0.165, 0.38],
  ];

  return (
    <group ref={group} position={position} scale={scale}>
      {/* Cookie body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1, 1.05, 0.3, 64]} />
        <meshPhysicalMaterial
          color="#3b2313" /* Rich dark chocolate / protein base */
          roughness={0.92}
          metalness={0.0}
          clearcoat={0.05}
          clearcoatRoughness={0.8}
          sheen={0.2}
          sheenColor="#6b4023"
        />
      </mesh>

      {/* Top surface — slightly lighter golden-brown for baked texture */}
      <mesh position={[0, 0.155, 0]} castShadow>
        <cylinderGeometry args={[0.98, 0.98, 0.02, 64]} />
        <meshPhysicalMaterial
          color="#4a2c18"
          roughness={0.98}
          clearcoat={0.02}
          sheen={0.15}
          sheenColor="#7a4b2b"
        />
      </mesh>

      {/* Chips — Mix of dark chocolate and white chocolate/macadamia */}
      {chips.map((c, i) => {
        const isWhiteChip = i % 3 === 0;
        return (
          <mesh key={i} position={c} castShadow>
            <sphereGeometry args={[isWhiteChip ? 0.08 : 0.09, 16, 16]} />
            <meshPhysicalMaterial
              color={isWhiteChip ? "#f3e5ab" : "#1a0a04"} // Vanilla/Macadamia vs Extra Dark Choc
              roughness={isWhiteChip ? 0.4 : 0.25}
              metalness={isWhiteChip ? 0.0 : 0.05}
              clearcoat={isWhiteChip ? 0.2 : 0.7}
              clearcoatRoughness={0.15}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function FloatingCrumb({
  position,
  seed = 0,
}: {
  position: [number, number, number];
  seed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + seed * 1.3;
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + seed) * 0.12;
    ref.current.rotation.x += 0.008;
    ref.current.rotation.z += 0.005;
  });

  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[0.04, 0.03, 0.025]} />
      <meshPhysicalMaterial color="#3b2313" roughness={0.95} />
    </mesh>
  );
}
