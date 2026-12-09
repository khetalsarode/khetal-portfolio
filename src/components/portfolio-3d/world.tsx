"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import * as THREE from "three";
import { totalPages } from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

function FloatingCore() {
  const mesh = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const offset = portfolioScroll.progress;
    if (!mesh.current || !ring.current) return;

    mesh.current.rotation.x = t * 0.12 + offset * 0.8;
    mesh.current.rotation.y = t * 0.18;
    mesh.current.position.y = Math.sin(t * 0.4) * 0.12;
    mesh.current.position.x = THREE.MathUtils.lerp(2.2, 1.6, offset);
    mesh.current.position.z = THREE.MathUtils.lerp(-0.4, -7.5, offset);
    mesh.current.scale.setScalar(
      THREE.MathUtils.lerp(0.85, 0.55, Math.min(offset * 1.2, 1))
    );

    ring.current.position.copy(mesh.current.position);
    ring.current.rotation.z = t * 0.22;
    ring.current.rotation.x = 0.55 + Math.sin(t * 0.3) * 0.08;
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshPhysicalMaterial
          color="#2dd4bf"
          roughness={0.25}
          metalness={0.1}
          transmission={0.35}
          thickness={0.8}
          transparent
          opacity={0.35}
        />
      </mesh>
      <mesh ref={ring} scale={1.55}>
        <torusGeometry args={[1.2, 0.02, 24, 100]} />
        <meshStandardMaterial
          color="#7dd3fc"
          metalness={0.4}
          roughness={0.35}
          transparent
          opacity={0.35}
        />
      </mesh>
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
        x: 2.35,
        rotY: -0.18,
      })),
    []
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    const targetZ = portfolioScroll.progress * (totalPages - 1) * 4.2;
    group.current.position.z = THREE.MathUtils.damp(
      group.current.position.z,
      targetZ,
      4,
      delta
    );
  });

  return (
    <group ref={group}>
      {frames.map((frame) => (
        <Float
          key={frame.index}
          speed={0.8}
          rotationIntensity={0.05}
          floatIntensity={0.1}
        >
          <mesh position={[frame.x, 0.1, frame.z]} rotation={[0, frame.rotY, 0]}>
            <planeGeometry args={[2.4, 3.2]} />
            <meshPhysicalMaterial
              color="#152033"
              roughness={0.4}
              metalness={0.15}
              transparent
              opacity={0.18}
              transmission={0.08}
              thickness={0.25}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function OrbitDust() {
  const points = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(220 * 3);
    for (let i = 0; i < 220; i += 1) {
      arr[i * 3] = 0.5 + Math.random() * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 2] = -Math.random() * 28;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        color="#94a3b8"
        transparent
        opacity={0.28}
        depthWrite={false}
      />
    </points>
  );
}

function CameraRig() {
  useFrame((state, delta) => {
    const offset = portfolioScroll.progress;
    const camera = state.camera;
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      5.4 - offset * 1.4,
      4,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.12, 4, delta);
    camera.lookAt(-0.4, 0, -offset * 6);
  });

  return null;
}

export function World() {
  return (
    <>
      <color attach="background" args={["#0a1017"]} />
      <fog attach="fog" args={["#0a1017", 8, 26]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 5, 2]} intensity={0.75} color="#e2e8f0" />
      <pointLight position={[4, 1, -2]} intensity={0.45} color="#2dd4bf" />
      <CameraRig />
      <FloatingCore />
      <StageFrames />
      <OrbitDust />
    </>
  );
}
