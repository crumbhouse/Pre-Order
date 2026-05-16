import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Environment, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface CookieProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  speed?: number;
  rotationSpeed?: number;
}

function ChocolateChip({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <sphereGeometry args={[0.07, 8, 8]} />
      <meshStandardMaterial
        color="#1a0800"
        roughness={0.2}
        metalness={0.4}
        envMapIntensity={0.5}
      />
    </mesh>
  );
}

function Cookie({ position, rotation = [0, 0, 0], scale = 1, speed = 1, rotationSpeed = 0.003 }: CookieProps) {
  const groupRef = useRef<THREE.Group>(null);

  const chipPositions = useMemo<[number, number, number][]>(() => {
    const positions: [number, number, number][] = [];
    const count = 10;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const radius = 0.2 + Math.random() * 0.55;
      positions.push([
        Math.cos(angle) * radius,
        0.13,
        Math.sin(angle) * radius,
      ]);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += rotationSpeed;
      groupRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * speed * 0.4) * 0.08;
    }
  });

  return (
    <Float
      speed={speed}
      rotationIntensity={0.3}
      floatIntensity={0.8}
      floatingRange={[-0.2, 0.2]}
    >
      <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
        {/* Cookie base */}
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[1, 0.92, 0.22, 48]} />
          <meshStandardMaterial
            color="#8B5A2B"
            roughness={0.85}
            metalness={0.05}
            envMapIntensity={0.3}
          />
        </mesh>

        {/* Cookie top surface - slightly lighter */}
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.98, 0.98, 0.02, 48]} />
          <meshStandardMaterial
            color="#A0682A"
            roughness={0.9}
            metalness={0.02}
          />
        </mesh>

        {/* Edge crisp rim */}
        <mesh>
          <torusGeometry args={[0.96, 0.04, 8, 48]} />
          <meshStandardMaterial
            color="#C8823A"
            roughness={0.95}
            metalness={0.0}
          />
        </mesh>

        {/* Chocolate chips */}
        {chipPositions.map((pos, i) => (
          <ChocolateChip key={i} position={pos} />
        ))}
      </group>
    </Float>
  );
}

function FloatingCrumb({ position, size = 0.05 }: { position: [number, number, number]; size?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const speed = useMemo(() => 0.3 + Math.random() * 0.7, []);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.015 * speed;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * speed + offset) * 0.15;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <dodecahedronGeometry args={[size, 0]} />
      <meshStandardMaterial
        color="#6B3A1F"
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  );
}

function Scene() {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.05) * 0.5;
    camera.position.y = Math.cos(t * 0.03) * 0.3;
    camera.lookAt(0, 0, 0);
  });

  const crumbPositions = useMemo<[number, number, number][]>(() => {
    return Array.from({ length: 20 }, () => [
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 3,
    ]);
  }, []);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} color="#ffffff" />
      <pointLight
        position={[5, 5, 5]}
        intensity={30}
        color="#f0c060"
        castShadow
      />
      <pointLight
        position={[-4, 3, 2]}
        intensity={15}
        color="#c87030"
      />
      <pointLight
        position={[0, -3, 3]}
        intensity={8}
        color="#ff9040"
      />
      <spotLight
        position={[0, 8, 3]}
        angle={0.4}
        penumbra={0.8}
        intensity={20}
        color="#ffe0a0"
        castShadow
      />

      {/* Main cookies */}
      <Cookie
        position={[0, 0, 0]}
        scale={1.4}
        speed={0.8}
        rotationSpeed={0.004}
      />
      <Cookie
        position={[-3, 1.2, -2]}
        scale={0.9}
        speed={1.2}
        rotationSpeed={0.006}
        rotation={[0.2, 0.5, 0.1]}
      />
      <Cookie
        position={[3.2, -0.8, -1.5]}
        scale={1.0}
        speed={0.9}
        rotationSpeed={0.003}
        rotation={[-0.1, -0.3, 0.15]}
      />
      <Cookie
        position={[-2.5, -1.8, -3]}
        scale={0.7}
        speed={1.5}
        rotationSpeed={0.007}
        rotation={[0.3, 0.8, -0.2]}
      />
      <Cookie
        position={[2.8, 2.0, -2.5]}
        scale={0.8}
        speed={1.1}
        rotationSpeed={0.005}
        rotation={[-0.2, 0.4, 0.3]}
      />

      {/* Floating crumbs */}
      {crumbPositions.map((pos, i) => (
        <FloatingCrumb
          key={i}
          position={pos}
          size={0.03 + Math.random() * 0.06}
        />
      ))}

      {/* Sparkle particles */}
      <Sparkles
        count={80}
        scale={12}
        size={0.6}
        speed={0.2}
        color="#f0c060"
        opacity={0.4}
      />

      <Environment preset="sunset" />
    </>
  );
}

interface CookieSceneProps {
  className?: string;
}

export function CookieScene({ className }: CookieSceneProps) {
  return (
    <div className={className} style={{ pointerEvents: "auto" }}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        shadows
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Smaller scene for product showcase
function ShowcaseScene() {
  const cookieRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (cookieRef.current) {
      cookieRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      cookieRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
    }
  });

  const chipPositions = useMemo<[number, number, number][]>(() => {
    const positions: [number, number, number][] = [];
    const count = 12;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const radius = 0.3 + Math.random() * 0.6;
      positions.push([Math.cos(angle) * radius, 0.14, Math.sin(angle) * radius]);
    }
    return positions;
  }, []);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={25} color="#f0c060" />
      <pointLight position={[-2, 2, 1]} intensity={12} color="#c87030" />
      <spotLight
        position={[0, 5, 2]}
        angle={0.5}
        penumbra={0.5}
        intensity={15}
        color="#ffe0b0"
      />

      <group ref={cookieRef}>
        <mesh castShadow>
          <cylinderGeometry args={[1.2, 1.1, 0.26, 64]} />
          <meshStandardMaterial
            color="#8B5A2B"
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[1.18, 1.18, 0.02, 64]} />
          <meshStandardMaterial color="#A8682A" roughness={0.85} metalness={0.05} />
        </mesh>
        {chipPositions.map((pos, i) => (
          <ChocolateChip key={i} position={pos} />
        ))}
      </group>

      <Sparkles count={30} scale={5} size={0.8} speed={0.3} color="#f0c060" opacity={0.5} />
      <Environment preset="sunset" />
    </>
  );
}

export function CookieShowcase({ className }: CookieSceneProps) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 1.5, 5], fov: 45 }}
        shadows
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ShowcaseScene />
        </Suspense>
      </Canvas>
    </div>
  );
}