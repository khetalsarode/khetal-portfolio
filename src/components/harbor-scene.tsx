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
      core.current.rotation.x = t * 0.2;
      core.current.rotation.y = t * 0.32;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.4;
      ring.current.rotation.x = Math.sin(t * 0.45) * 0.28;
    }
  });

  const coreColor = accent === "hero" ? "#ffb454" : "#14a396";
  const ringColor = accent === "hero" ? "#8fe0d2" : "#c9852d";

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={core} scale={accent === "hero" ? 1.08 : 1.32}>
          <icosahedronGeometry args={[1.1, 1]} />
          <MeshDistortMaterial
            color={coreColor}
            roughness={0.12}
            metalness={0.2}
            transparent
            opacity={accent === "hero" ? 0.62 : 0.78}
            distort={0.32}
            speed={1.6}
          />
        </mesh>
      </Float>

      <mesh ref={ring} scale={accent === "hero" ? 1.6 : 2}>
        <torusGeometry args={[1.35, 0.04, 32, 140]} />
        <meshStandardMaterial
          color={ringColor}
          roughness={0.18}
          metalness={0.65}
          transparent
          opacity={0.8}
        />
      </mesh>

      <Float speed={2.1} rotationIntensity={0.65} floatIntensity={0.85}>
        <mesh position={[1.6, 0.55, 0.4]} scale={0.28}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#fff6e8"
            roughness={0.12}
            metalness={0.5}
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.75}>
        <mesh position={[-1.4, -0.3, 0.55]} scale={0.34}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color={ringColor}
            roughness={0.04}
            metalness={0.08}
            transmission={0.75}
            thickness={0.9}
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
        [1.95, 0.2, 0],
        [-1.75, 0.7, 0.4],
        [0.3, -1.55, 0.6],
        [-0.6, 1.55, -0.3],
      ] as const,
    []
  );

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.24;
    }
  });

  return (
    <group ref={group}>
      {nodes.map((position, index) => (
        <mesh key={index} position={position} scale={0.11 + index * 0.02}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#0f766e" : "#c9852d"}
            emissive={index % 2 === 0 ? "#0f766e" : "#c9852d"}
            emissiveIntensity={0.22}
            roughness={0.28}
            metalness={0.55}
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
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 3]} intensity={1.4} color="#fff4e5" />
      <pointLight position={[-3, -1.5, 2.5]} intensity={1} color="#ffb454" />
      <pointLight position={[2, 2, -2]} intensity={0.55} color="#8fe0d2" />
      <SignalCore accent={accent} />
      <OrbitNodes />
      {interactive ? (
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.55}
          maxPolarAngle={Math.PI / 1.55}
          minPolarAngle={Math.PI / 3.2}
        />
      ) : null}
    </>
  );
}
