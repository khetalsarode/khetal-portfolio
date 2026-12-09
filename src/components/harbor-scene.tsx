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

  const teal = accent === "hero" ? "#7fd9cb" : "#0b6f66";
  const tide = accent === "hero" ? "#9ec9df" : "#2f6f8f";

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh ref={core} scale={accent === "hero" ? 1.05 : 1.35}>
          <icosahedronGeometry args={[1.1, 1]} />
          <MeshDistortMaterial
            color={teal}
            roughness={0.18}
            metalness={0.35}
            transparent
            opacity={accent === "hero" ? 0.62 : 0.88}
            distort={0.28}
            speed={1.6}
          />
        </mesh>
      </Float>

      <mesh ref={ring} scale={accent === "hero" ? 1.55 : 2}>
        <torusGeometry args={[1.35, 0.045, 32, 120]} />
        <meshStandardMaterial
          color={tide}
          roughness={0.25}
          metalness={0.55}
          transparent
          opacity={accent === "hero" ? 0.55 : 0.85}
        />
      </mesh>

      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[1.55, 0.55, 0.4]} scale={0.28}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#f4fffd"
            roughness={0.2}
            metalness={0.4}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      <Float speed={1.7} rotationIntensity={0.45} floatIntensity={0.7}>
        <mesh position={[-1.4, -0.35, 0.55]} scale={0.34}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color={teal}
            roughness={0.12}
            metalness={0.2}
            transmission={0.45}
            thickness={0.55}
            transparent
            opacity={0.92}
          />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitNodes({ accent }: { accent: "hero" | "studio" }) {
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
        <mesh key={index} position={position} scale={0.12 + index * 0.02}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#0b6f66" : "#2f6f8f"}
            emissive={accent === "studio" ? "#0b6f66" : "#10453f"}
            emissiveIntensity={accent === "studio" ? 0.25 : 0.1}
            roughness={0.3}
            metalness={0.45}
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
      {accent === "studio" ? <color attach="background" args={["#0a171f"]} /> : null}
      <ambientLight intensity={accent === "hero" ? 0.6 : 0.75} />
      <directionalLight position={[4, 5, 2]} intensity={1.25} color="#dff7f3" />
      <pointLight position={[-3, -2, 2]} intensity={0.75} color="#2f6f8f" />
      <SignalCore accent={accent} />
      <OrbitNodes accent={accent} />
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
      <fog
        attach="fog"
        args={[accent === "hero" ? "#06121a" : "#0a171f", 6.5, 14]}
      />
    </>
  );
}
