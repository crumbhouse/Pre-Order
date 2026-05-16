import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { CookieMesh, FloatingCrumb } from './CookieMesh';

function SceneLights() {
  const warmLightRef = useRef<THREE.PointLight>(null!);
  const accentLightRef = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (warmLightRef.current) {
      warmLightRef.current.position.x = Math.sin(t * 0.3) * 3;
      warmLightRef.current.position.z = Math.cos(t * 0.3) * 3;
      warmLightRef.current.intensity = 2.5 + Math.sin(t * 0.7) * 0.5;
    }
    if (accentLightRef.current) {
      accentLightRef.current.position.x = Math.cos(t * 0.4) * 4;
      accentLightRef.current.position.z = Math.sin(t * 0.4) * 2;
    }
  });

  return (
    <>
      {/* Ambient warm light */}
      <ambientLight intensity={0.25} color="#c8a97e" />

      {/* Main warm spotlight */}
      <spotLight
        position={[3, 5, 3]}
        angle={0.35}
        penumbra={0.8}
        intensity={4}
        color="#ffcc88"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Rim light - blue/cool for contrast */}
      <pointLight position={[-5, 2, -3]} intensity={1.5} color="#3a5080" />

      {/* Dynamic warm fill light */}
      <pointLight ref={warmLightRef} position={[2, 1, 4]} intensity={2.5} color="#ff8844" />

      {/* Subtle accent light */}
      <pointLight ref={accentLightRef} position={[-3, -1, 3]} intensity={1.0} color="#c8a030" />

      {/* Subtle bottom glow */}
      <pointLight position={[0, -3, 0]} intensity={0.8} color="#4a2010" />
    </>
  );
}

function CameraController({ mouseX = 0, mouseY = 0 }: { mouseX?: number; mouseY?: number }) {
  const { camera } = useThree();
  const targetX = useRef(0);
  const targetY = useRef(0);

  useFrame(() => {
    targetX.current += (mouseX * 0.8 - targetX.current) * 0.04;
    targetY.current += (mouseY * -0.4 - targetY.current) * 0.04;

    camera.position.x = targetX.current;
    camera.position.y = targetY.current + 0.5;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

interface CookieSceneProps {
  mouseX?: number;
  mouseY?: number;
  simplified?: boolean;
}

export function CookieScene({ mouseX = 0, mouseY = 0, simplified = false }: CookieSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 6], fov: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      shadows
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <SceneLights />
        <CameraController mouseX={mouseX} mouseY={mouseY} />

        {/* Hero cookie - large center */}
        <Float
          speed={1.2}
          rotationIntensity={0.15}
          floatIntensity={0.3}
          floatingRange={[-0.1, 0.1]}
        >
          <CookieMesh
            position={[0.3, 0, 0]}
            scale={1.2}
            rotationSpeed={0.004}
            floatSpeed={0.6}
            floatAmplitude={0.12}
            color="#9B6540"
            chipColor="#1a0a02"
            rotationOffset={0}
          />
        </Float>

        {!simplified && (
          <>
            {/* Small cookie - top right */}
            <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
              <CookieMesh
                position={[3.2, 1.5, -1.5]}
                scale={0.55}
                rotationSpeed={0.006}
                floatSpeed={1.1}
                floatAmplitude={0.18}
                color="#8B5734"
                chipColor="#1a0a02"
                rotationOffset={Math.PI}
              />
            </Float>

            {/* Small cookie - bottom left */}
            <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
              <CookieMesh
                position={[-3.0, -1.2, -2]}
                scale={0.5}
                rotationSpeed={-0.005}
                floatSpeed={0.9}
                floatAmplitude={0.15}
                color="#A0683C"
                chipColor="#2a0e04"
                rotationOffset={Math.PI * 0.7}
              />
            </Float>

            {/* Tiny cookie - far background */}
            <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.6}>
              <CookieMesh
                position={[2.5, -1.8, -3]}
                scale={0.35}
                rotationSpeed={0.008}
                floatSpeed={1.4}
                floatAmplitude={0.2}
                color="#7a4c2a"
                chipColor="#150705"
                rotationOffset={Math.PI * 1.5}
              />
            </Float>

            {/* Floating crumbs */}
            {[
              [-1.8, 1.2, 0.5],
              [1.5, 2.0, -0.5],
              [-2.5, -0.5, 0],
              [2.8, 0.8, -1],
              [-1.2, -1.8, 0.3],
              [0.5, 2.5, -1.5],
              [-3.2, 1.5, -1],
              [3.5, -0.5, -0.5],
            ].map((pos, i) => (
              <FloatingCrumb
                key={i}
                position={pos as [number, number, number]}
                size={0.06 + Math.random() * 0.08}
                speed={0.6 + Math.random() * 0.8}
              />
            ))}

            {/* Stars/particles */}
            <Stars
              radius={20}
              depth={5}
              count={200}
              factor={1.5}
              saturation={0.3}
              fade
              speed={0.3}
            />
          </>
        )}
      </Suspense>
    </Canvas>
  );
}

// Mini scene for product showcase section
export function MiniCookieScene({ flavor = 0 }: { flavor?: number }) {
  const colors = [
    { cookie: '#9B6540', chip: '#1a0a02' },
    { cookie: '#9B8040', chip: '#2a1500' },
    { cookie: '#8B3535', chip: '#1a0202' },
    { cookie: '#9B8030', chip: '#1a1000' },
    { cookie: '#6B5030', chip: '#0a0800' },
  ];
  const c = colors[flavor % colors.length];

  return (
    <Canvas
      camera={{ position: [0, 0.5, 4.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      shadows
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} color="#c8a97e" />
        <spotLight position={[2, 4, 2]} angle={0.4} penumbra={0.8} intensity={3.5} color="#ffcc88" castShadow />
        <pointLight position={[-3, 1, -2]} intensity={1.2} color="#3a5080" />
        <pointLight position={[0, -2, 2]} intensity={1.0} color="#c87040" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
          <CookieMesh
            position={[0, 0, 0]}
            scale={1.0}
            rotationSpeed={0.005}
            floatSpeed={0.8}
            floatAmplitude={0.1}
            color={c.cookie}
            chipColor={c.chip}
          />
        </Float>
      </Suspense>
    </Canvas>
  );
}