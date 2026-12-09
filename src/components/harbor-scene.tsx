"use client";

import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

type HarborSceneProps = {
  interactive?: boolean;
  accent?: "hero" | "studio";
};

function SignalCore({ accent }: { accent: "hero" | "studio" }) {
  const core = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (core.current) {
      core.current.rotation.x = t * 0.18;
      core.current.rotation.y = t * 0.28;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.35;
      ring.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
  });

  const coreColor = accent === "hero" ? "#8fe0d2" : "#14a396";
  const tide = accent === "hero" ? "#a9d4e8" : "#3f86a5";

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh ref={core} scale={accent === "hero" ? 1.05 : 1.3}>
          <icosahedronGeometry args={[1.1, 1]} />
          <MeshDistortMaterial
            color={coreColor}
            roughness={0.12}
            metalness={0.15}
            transparent
            opacity={accent === "hero" ? 0.58 : 0.72}
            distort={0.3}
            speed={1.5}
          />
        </mesh>
      </Float>

      <mesh ref={ring} scale={accent === "hero" ? 1.55 : 1.95}>
        <torusGeometry args={[1.35, 0.04, 32, 140]} />
        <meshStandardMaterial
          color={tide}
          roughness={0.2}
          metalness={0.6}
          transparent
          opacity={accent === "hero" ? 0.55 : 0.8}
        />
      </mesh>

      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[1.55, 0.55, 0.4]} scale={0.26}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#f4fffd"
            roughness={0.15}
            metalness={0.45}
            transparent
            opacity={0.85}
          />
        </mesh>
      </Float>

      <Float speed={1.7} rotationIntensity={0.45} floatIntensity={0.7}>
        <mesh position={[-1.35, -0.3, 0.55]} scale={0.32}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color={coreColor}
            roughness={0.05}
            metalness={0.05}
            transmission={0.72}
            thickness={0.85}
            ior={1.4}
            transparent
            opacity={1}
          />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitNodes() {
  const group = useRef<Group>(null);
  const nodes = useMemo(
    () =>
      [
        [1.9, 0.2, 0],
        [-1.7, 0.7, 0.4],
        [0.3, -1.5, 0.6],
        [-0.6, 1.5, -0.3],
      ] as const,
    []
  );

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.22;
    }
  });

  return (
    <group ref={group}>
      {nodes.map((position, index) => (
        <mesh key={index} position={position} scale={0.11 + index * 0.02}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#0b6f66" : "#2f6f8f"}
            emissive="#0b6f66"
            emissiveIntensity={0.18}
            roughness={0.28}
            metalness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

export function HarborScene({
  interactive = false,
  accent = "studio",
}: HarborSceneProps) {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 3]} intensity={1.35} color="#e8fffb" />
      <pointLight position={[-3, -1.5, 2.5]} intensity={0.9} color="#4fa0c2" />
      <pointLight position={[2, 2, -2]} intensity={0.45} color="#9fe8db" />
      <SignalCore accent={accent} />
      <OrbitNodes />
      {interactive ? (
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.55}
          minPolarAngle={Math.PI / 3.2}
        />
      ) : null}
    </>
  );
}
