"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { CookieMesh, FloatingCrumb } from "./CookieMesh";

function CameraRig() {
  const { camera, mouse } = useThree();

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      mouse.x * 0.3,
      0.03,
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      mouse.y * 0.15 + 0.3,
      0.03,
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function Scene() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <group>
      {/* Bright warm key light — top front */}
      <spotLight
        position={[2, 5, 5]}
        intensity={isLight ? 45 : 30}
        color={isLight ? "#fff0dc" : "#ffd9a8"}
        angle={0.4}
        penumbra={0.7}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/* Cool rim from back-left — product photo edge separation */}
      <spotLight
        position={[-4, 3, -3]}
        intensity={isLight ? 15 : 10}
        color={isLight ? "#ffffff" : "#d0e4ff"}
        angle={0.5}
        penumbra={0.8}
      />

      {/* Warm under-fill — lifts shadow detail */}
      <pointLight 
        position={[2, -2, 4]} 
        intensity={isLight ? 12 : 8} 
        color="#ffba70" 
      />

      {/* Ambient — enough to see the dark side, not wash it out */}
      <ambientLight 
        intensity={isLight ? 2.0 : 1.2} 
        color={isLight ? "#ffffff" : "#5c3a1e"} 
      />

      {/* Hero cookie — centered */}
      <CookieMesh position={[0, 0, 0]} scale={1.35} rotationOffset={0} />

      {/* Secondary cookie — behind and right, smaller for depth */}
      <CookieMesh position={[1.6, -0.6, -1.2]} scale={0.6} rotationOffset={2.1} />

      {/* Floating crumbs */}
      <FloatingCrumb position={[0.85, 0.15, 0.6]} seed={0} />
      <FloatingCrumb position={[-0.9, 0.3, 0.5]} seed={1} />
      <FloatingCrumb position={[1.1, -0.2, 0.3]} seed={2} />
      <FloatingCrumb position={[0.5, 0.5, 0.8]} seed={3} />

      {/* Ground shadow */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={isLight ? 0.2 : 0.4}
        blur={2.5}
        scale={7}
        far={2}
        color={isLight ? "#000000" : "#2a0f00"}
      />
    </group>
  );
}

export function CookieScene() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 1.2, 7], fov: 38 }}
          gl={{
            alpha: true,
            antialias: true,
            toneMapping: 4, // ACESFilmic
            toneMappingExposure: 1.2,
          }}
          shadows
        >
          <CameraRig />
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
