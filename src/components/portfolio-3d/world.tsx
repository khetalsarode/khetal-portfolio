"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh, Points } from "three";
import { MathUtils, BufferAttribute, BufferGeometry, DoubleSide } from "three";
import { totalPages } from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

function FloatingCore() {
  const mesh = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const offset = portfolioScroll.progress;
    if (!mesh.current || !ring.current || !ringB.current) return;

    mesh.current.rotation.x = t * 0.22 + offset * Math.PI * 0.6;
    mesh.current.rotation.y = t * 0.32;
    mesh.current.position.y = Math.sin(t * 0.55) * 0.22;
    mesh.current.position.x = MathUtils.lerp(1.7, -0.2, offset * 0.55);
    mesh.current.position.z = MathUtils.lerp(0.1, -8.5, offset);
    mesh.current.scale.setScalar(
      MathUtils.lerp(1.25, 0.85, Math.min(offset * 1.15, 1))
    );

    ring.current.position.copy(mesh.current.position);
    ring.current.rotation.z = t * 0.4;
    ring.current.rotation.x = 0.35 + Math.sin(t * 0.45) * 0.2;

    ringB.current.position.copy(mesh.current.position);
    ringB.current.rotation.y = t * 0.28;
    ringB.current.rotation.x = 1.1 + Math.cos(t * 0.35) * 0.15;
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#2dd4bf"
          roughness={0.22}
          metalness={0.35}
          transparent
          opacity={0.88}
          emissive="#0f766e"
          emissiveIntensity={0.18}
        />
      </mesh>
      <mesh ref={ring} scale={1.7}>
        <torusGeometry args={[1.28, 0.035, 12, 64]} />
        <meshStandardMaterial
          color="#5eead4"
          metalness={0.55}
          roughness={0.25}
          emissive="#0f766e"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh ref={ringB} scale={1.95}>
        <torusGeometry args={[1.35, 0.018, 10, 48]} />
        <meshStandardMaterial
          color="#7dd3fc"
          metalness={0.4}
          roughness={0.3}
          transparent
          opacity={0.65}
        />
      </mesh>
    </group>
  );
}

function OrbitNodes() {
  const group = useRef<Group>(null);
  const nodes = useMemo(
    () =>
      [
        [1.9, 0.35, 0.2],
        [-1.5, 0.8, 0.5],
        [0.4, -1.4, 0.7],
        [-0.8, 1.45, -0.2],
      ] as const,
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const offset = portfolioScroll.progress;
    group.current.rotation.y = state.clock.elapsedTime * 0.25;
    group.current.position.x = MathUtils.lerp(1.5, 0.2, offset * 0.5);
    group.current.position.z = MathUtils.lerp(0, -7.5, offset);
  });

  return (
    <group ref={group}>
      {nodes.map((position, index) => (
        <mesh key={index} position={position} scale={0.12 + index * 0.015}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#2dd4bf" : "#38bdf8"}
            emissive={index % 2 === 0 ? "#0f766e" : "#0369a1"}
            emissiveIntensity={0.25}
            roughness={0.3}
            metalness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function StageFrames() {
  const group = useRef<Group>(null);
  const frames = useMemo(
    () =>
      Array.from({ length: totalPages }, (_, index) => ({
        index,
        z: -index * 4.2,
        x: index % 2 === 0 ? -1.85 : 1.95,
        rotY: index % 2 === 0 ? 0.28 : -0.28,
      })),
    []
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    const targetZ = portfolioScroll.progress * (totalPages - 1) * 4.2;
    group.current.position.z = MathUtils.damp(
      group.current.position.z,
      targetZ,
      4,
      delta
    );
    group.current.children.forEach((child, index) => {
      child.position.y = Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.08;
    });
  });

  return (
    <group ref={group}>
      {frames.map((frame) => (
        <group
          key={frame.index}
          position={[frame.x, 0.05, frame.z]}
          rotation={[0, frame.rotY, 0]}
        >
          <mesh>
            <planeGeometry args={[3.1, 4.1]} />
            <meshStandardMaterial
              color="#163042"
              roughness={0.4}
              metalness={0.15}
              transparent
              opacity={0.26}
              side={DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <ringGeometry args={[1.75, 1.9, 32]} />
            <meshBasicMaterial color="#2dd4bf" transparent opacity={0.24} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function OrbitDust() {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = -Math.random() * 30;
    }
    geo.setAttribute("position", new BufferAttribute(arr, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.018;
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.028}
        color="#99f6e4"
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </points>
  );
}

function RoadmapSpine() {
  const group = useRef<Group>(null);
  const nodesRef = useRef<Group>(null);
  const milestones = useMemo(
    () =>
      Array.from({ length: totalPages }, (_, index) => ({
        index,
        z: -index * 4.2,
      })),
    []
  );

  useFrame((_, delta) => {
    if (!group.current || !nodesRef.current) return;
    const offset = portfolioScroll.progress;
    const targetZ = offset * (totalPages - 1) * 4.2;
    group.current.position.z = MathUtils.damp(
      group.current.position.z,
      targetZ,
      4,
      delta
    );
    group.current.position.x = MathUtils.damp(
      group.current.position.x,
      MathUtils.lerp(2.25, 1.65, offset),
      3,
      delta
    );

    nodesRef.current.children.forEach((child, index) => {
      const active = Math.abs(offset * (totalPages - 1) - index) < 0.55;
      const mesh = child as Mesh;
      mesh.scale.setScalar(
        MathUtils.damp(mesh.scale.x, active ? 1.35 : 0.85, 6, delta)
      );
      const mat = mesh.material as { emissiveIntensity?: number };
      if (mat?.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = MathUtils.damp(
          mat.emissiveIntensity,
          active ? 0.55 : 0.12,
          6,
          delta
        );
      }
    });
  });

  return (
    <group ref={group} position={[2.25, 0, 0]}>
      <mesh
        position={[0, 0, -((totalPages - 1) * 4.2) / 2]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.018, 0.018, (totalPages - 1) * 4.2, 8]} />
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#0f766e"
          emissiveIntensity={0.25}
          metalness={0.35}
          roughness={0.35}
          transparent
          opacity={0.7}
        />
      </mesh>
      <group ref={nodesRef}>
        {milestones.map((node) => (
          <mesh key={node.index} position={[0, 0, node.z]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial
              color="#5eead4"
              emissive="#14b8a6"
              emissiveIntensity={0.12}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CameraRig() {
  useFrame((state, delta) => {
    const offset = portfolioScroll.progress;
    const camera = state.camera;
    camera.position.z = MathUtils.damp(
      camera.position.z,
      5.5 - offset * 2.0,
      4,
      delta
    );
    camera.position.y = MathUtils.damp(
      camera.position.y,
      0.15 + Math.sin(offset * Math.PI) * 0.12,
      4,
      delta
    );
    camera.lookAt(0, 0, -offset * 7.5);
  });

  return null;
}

export function World() {
  return (
    <>
      <color attach="background" args={["#0a1017"]} />
      <fog attach="fog" args={["#0a1017", 7, 24]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 2]} intensity={1} color="#e2e8f0" />
      <pointLight position={[-3, 2, 2]} intensity={0.75} color="#2dd4bf" />
      <CameraRig />
      <FloatingCore />
      <OrbitNodes />
      <RoadmapSpine />
      <StageFrames />
      <OrbitDust />
    </>
  );
}
