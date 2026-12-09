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

    mesh.current.rotation.x = t * 0.25 + offset * Math.PI;
    mesh.current.rotation.y = t * 0.35;
    mesh.current.position.y = Math.sin(t * 0.6) * 0.25;
    mesh.current.position.x = THREE.MathUtils.lerp(1.5, -1.1, offset);
    mesh.current.position.z = THREE.MathUtils.lerp(0.2, -9, offset);
    mesh.current.scale.setScalar(
      THREE.MathUtils.lerp(1.15, 0.72, Math.min(offset * 1.35, 1))
    );

    ring.current.position.copy(mesh.current.position);
    ring.current.rotation.z = t * 0.45;
    ring.current.rotation.x = 0.4 + Math.sin(t * 0.5) * 0.2;
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshPhysicalMaterial
          color="#14a396"
          roughness={0.12}
          metalness={0.15}
          transmission={0.55}
          thickness={1.1}
          transparent
          opacity={0.95}
        />
      </mesh>
      <mesh ref={ring} scale={1.75}>
        <torusGeometry args={[1.25, 0.035, 24, 120]} />
        <meshStandardMaterial
          color="#c9852d"
          metalness={0.7}
          roughness={0.2}
          emissive="#c9852d"
          emissiveIntensity={0.15}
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
        x: index % 2 === 0 ? -1.7 : 1.7,
        rotY: index % 2 === 0 ? 0.26 : -0.26,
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
          speed={1 + frame.index * 0.08}
          rotationIntensity={0.12}
          floatIntensity={0.22}
        >
          <mesh position={[frame.x, 0.05, frame.z]} rotation={[0, frame.rotY, 0]}>
            <planeGeometry args={[3.2, 4.2]} />
            <meshPhysicalMaterial
              color="#102029"
              roughness={0.25}
              metalness={0.2}
              transparent
              opacity={0.32}
              transmission={0.18}
              thickness={0.4}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh
            position={[frame.x, 0.05, frame.z + 0.03]}
            rotation={[0, frame.rotY, 0]}
          >
            <ringGeometry args={[1.85, 2.0, 64]} />
            <meshBasicMaterial color="#c9852d" transparent opacity={0.32} />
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
    const arr = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = -Math.random() * 32;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#9fe8db"
        transparent
        opacity={0.55}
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
      5.5 - offset * 2.2,
      4,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      0.15 + Math.sin(offset * Math.PI) * 0.15,
      4,
      delta
    );
    camera.lookAt(0, 0, -offset * 8);
  });

  return null;
}

export function World() {
  return (
    <>
      <color attach="background" args={["#070b10"]} />
      <fog attach="fog" args={["#070b10", 6, 28]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 2]} intensity={1.2} color="#fff1dc" />
      <pointLight position={[-4, 2, 2]} intensity={1.1} color="#14a396" />
      <pointLight position={[3, -2, -4]} intensity={0.8} color="#c9852d" />
      <CameraRig />
      <FloatingCore />
      <StageFrames />
      <OrbitDust />
    </>
  );
}
