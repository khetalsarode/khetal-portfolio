"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh, Points } from "three";
import {
  MathUtils,
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
} from "three";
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

    // Keep the 3D core clear of the intro hero orbit
    const intro = MathUtils.smoothstep(offset, 0.04, 0.18);
    mesh.current.rotation.x = t * 0.22 + offset * Math.PI * 0.6;
    mesh.current.rotation.y = t * 0.32;
    mesh.current.position.y = Math.sin(t * 0.55) * 0.22;
    mesh.current.position.x = MathUtils.lerp(5.2, -0.2, Math.max(intro, offset * 0.55));
    mesh.current.position.z = MathUtils.lerp(-5.5, -8.5, offset);
    mesh.current.scale.setScalar(
      MathUtils.lerp(0.55, 0.85, intro)
    );
    const mat = mesh.current.material as unknown as { opacity: number };
    mat.opacity = 0.12 + intro * 0.78;
    mesh.current.visible = mat.opacity > 0.14;

    ring.current.visible = mesh.current.visible;
    ring.current.position.copy(mesh.current.position);
    ring.current.rotation.z = t * 0.4;
    ring.current.rotation.x = 0.35 + Math.sin(t * 0.45) * 0.2;
    ring.current.scale.setScalar(1.7 * MathUtils.lerp(0.6, 1, intro));

    ringB.current.visible = mesh.current.visible;
    ringB.current.position.copy(mesh.current.position);
    ringB.current.rotation.y = t * 0.28;
    ringB.current.rotation.x = 1.1 + Math.cos(t * 0.35) * 0.15;
    ringB.current.scale.setScalar(1.95 * MathUtils.lerp(0.6, 1, intro));
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          roughness={0.22}
          metalness={0.4}
          transparent
          opacity={0.9}
          emissive="#6b21a8"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh ref={ring} scale={1.7}>
        <torusGeometry args={[1.28, 0.035, 12, 64]} />
        <meshStandardMaterial
          color="#e879f9"
          metalness={0.55}
          roughness={0.25}
          emissive="#a21caf"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh ref={ringB} scale={1.95}>
        <torusGeometry args={[1.35, 0.018, 10, 48]} />
        <meshStandardMaterial
          color="#22d3ee"
          metalness={0.4}
          roughness={0.3}
          transparent
          opacity={0.7}
          emissive="#0891b2"
          emissiveIntensity={0.25}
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
        [1.2, -0.9, -0.4],
        [-1.8, -0.3, 0.3],
      ] as const,
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const offset = portfolioScroll.progress;
    const intro = MathUtils.smoothstep(offset, 0.04, 0.18);
    group.current.rotation.y = state.clock.elapsedTime * 0.25;
    group.current.position.x = MathUtils.lerp(4.8, 0.2, Math.max(intro, offset * 0.5));
    group.current.position.z = MathUtils.lerp(-4.5, -7.5, offset);
    group.current.visible = intro > 0.12;
  });

  return (
    <group ref={group}>
      {nodes.map((position, index) => (
        <mesh key={index} position={position} scale={0.12 + index * 0.012}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#c084fc" : "#22d3ee"}
            emissive={index % 2 === 0 ? "#7e22ce" : "#0e7490"}
            emissiveIntensity={0.4}
            roughness={0.25}
            metalness={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}

function NeonGrid() {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const offset = portfolioScroll.progress;
    mesh.current.position.z = MathUtils.lerp(0, 6, offset * 0.4);
    mesh.current.material &&
      ((mesh.current.material as { opacity: number }).opacity =
        0.55 - offset * 0.25);
  });

  return (
    <mesh
      ref={mesh}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -2.4, -4]}
    >
      <planeGeometry args={[28, 28, 28, 28]} />
      <meshBasicMaterial
        color="#a855f7"
        wireframe
        transparent
        opacity={0.35}
        side={DoubleSide}
      />
    </mesh>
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
    const offset = portfolioScroll.progress;
    const intro = MathUtils.smoothstep(offset, 0.05, 0.2);
    group.current.visible = intro > 0.08;
    const targetZ = offset * (totalPages - 1) * 4.2;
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
              color="#2a1548"
              roughness={0.4}
              metalness={0.2}
              transparent
              opacity={0.28}
              side={DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <ringGeometry args={[1.75, 1.9, 32]} />
            <meshBasicMaterial color="#e879f9" transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CodeDust() {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = -Math.random() * 34;
    }
    geo.setAttribute("position", new BufferAttribute(arr, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const offset = portfolioScroll.progress;
    points.current.rotation.y = state.clock.elapsedTime * 0.02;
    points.current.position.z = offset * 4;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.032}
        color="#c084fc"
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

function WarpBurst() {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.2 + Math.random() * 6;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
      arr[i * 3 + 2] = -Math.random() * 12 - 1;
    }
    geo.setAttribute("position", new BufferAttribute(arr, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const offset = portfolioScroll.progress;
    const intensity = Math.sin(Math.min(offset, 1) * Math.PI);
    points.current.position.z = offset * 10;
    points.current.rotation.z = state.clock.elapsedTime * 0.08;
    const mat = points.current.material as unknown as {
      opacity: number;
      size: number;
    };
    mat.opacity = 0.15 + intensity * 0.55;
    mat.size = 0.04 + intensity * 0.06;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        color="#22d3ee"
        transparent
        opacity={0.35}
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
    const intro = MathUtils.smoothstep(offset, 0.05, 0.2);
    group.current.visible = intro > 0.08;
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
          active ? 0.65 : 0.15,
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
          color="#c084fc"
          emissive="#7e22ce"
          emissiveIntensity={0.35}
          metalness={0.4}
          roughness={0.3}
          transparent
          opacity={0.75}
        />
      </mesh>
      <group ref={nodesRef}>
        {milestones.map((node) => (
          <mesh key={node.index} position={[0, 0, node.z]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial
              color="#e879f9"
              emissive="#a21caf"
              emissiveIntensity={0.18}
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
      <color attach="background" args={["#05010d"]} />
      <fog attach="fog" args={["#05010d", 7, 26]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 2]} intensity={0.85} color="#f5f3ff" />
      <pointLight position={[-3, 2, 2]} intensity={1.1} color="#a855f7" />
      <pointLight position={[3, -1, -2]} intensity={0.7} color="#22d3ee" />
      <CameraRig />
      <NeonGrid />
      <FloatingCore />
      <OrbitNodes />
      <RoadmapSpine />
      <StageFrames />
      <CodeDust />
      <WarpBurst />
    </>
  );
}
