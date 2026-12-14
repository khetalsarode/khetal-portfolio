"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh, Points } from "three";
import {
  MathUtils,
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
} from "three";
import { totalPages } from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

function readCssVar(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return value || fallback;
}

function useSceneTheme() {
  const [palette, setPalette] = useState({
    scene: "#05010d",
    grid: "#a855f7",
    core: "#a855f7",
    emissive: "#6b21a8",
    cyan: "#22d3ee",
  });

  useEffect(() => {
    const sync = () => {
      setPalette({
        scene: readCssVar("--pf-scene", "#05010d"),
        grid: readCssVar("--pf-grid", "#a855f7"),
        core: readCssVar("--pf-core", "#a855f7"),
        emissive: readCssVar("--pf-core-emissive", "#6b21a8"),
        cyan: readCssVar("--pf-cyan", "#22d3ee"),
      });
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return palette;
}

function FloatingCore({
  color,
  emissive,
  cyan,
}: {
  color: string;
  emissive: string;
  cyan: string;
}) {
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
          color={color}
          roughness={0.22}
          metalness={0.4}
          transparent
          opacity={0.9}
          emissive={emissive}
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh ref={ring} scale={1.7}>
        <torusGeometry args={[1.28, 0.035, 12, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.55}
          roughness={0.25}
          emissive={emissive}
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh ref={ringB} scale={1.95}>
        <torusGeometry args={[1.35, 0.018, 10, 48]} />
        <meshStandardMaterial
          color={cyan}
          metalness={0.4}
          roughness={0.3}
          transparent
          opacity={0.7}
          emissive={cyan}
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  );
}

function OrbitNodes({ core, cyan }: { core: string; cyan: string }) {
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
            color={index % 2 === 0 ? core : cyan}
            emissive={index % 2 === 0 ? core : cyan}
            emissiveIntensity={0.4}
            roughness={0.25}
            metalness={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}

function NeonGrid({ color }: { color: string }) {
  const mesh = useRef<Mesh>(null);

  useFrame(() => {
    if (!mesh.current) return;
    const offset = portfolioScroll.progress;
    const light =
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("light");
    const base = light ? 0.22 : 0.55;
    mesh.current.position.z = MathUtils.lerp(0, 6, offset * 0.4);
    mesh.current.material &&
      ((mesh.current.material as { opacity: number }).opacity =
        base - offset * (light ? 0.1 : 0.25));
  });

  return (
    <mesh
      ref={mesh}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -2.4, -4]}
    >
      <planeGeometry args={[28, 28, 28, 28]} />
      <meshBasicMaterial
        color={color}
        wireframe
        transparent
        opacity={0.35}
        side={DoubleSide}
      />
    </mesh>
  );
}

function StageFrames({ accent }: { accent: string }) {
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
              color={accent}
              roughness={0.4}
              metalness={0.2}
              transparent
              opacity={0.12}
              side={DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <ringGeometry args={[1.75, 1.9, 32]} />
            <meshBasicMaterial color={accent} transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CodeDust({ color }: { color: string }) {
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
    const warp = portfolioScroll.warping;
    points.current.rotation.y = state.clock.elapsedTime * (0.02 + warp * 0.2);
    points.current.position.z = offset * 4 + warp * 3.2;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.032}
        color={color}
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

function WarpBurst({ color }: { color: string }) {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.15 + Math.random() * 7;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 5;
      arr[i * 3 + 2] = -Math.random() * 16 - 0.5;
    }
    geo.setAttribute("position", new BufferAttribute(arr, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const offset = portfolioScroll.progress;
    const warp = portfolioScroll.warping;
    const intensity = Math.sin(Math.min(offset, 1) * Math.PI);
    const boost = 1 + warp * 2.4;
    points.current.position.z = offset * 10 + warp * 4.5;
    points.current.rotation.z =
      state.clock.elapsedTime * (0.08 + warp * 0.55);
    points.current.scale.setScalar(1 + warp * 0.35);
    const mat = points.current.material as unknown as {
      opacity: number;
      size: number;
    };
    mat.opacity = 0.12 + intensity * 0.45 + warp * 0.55;
    mat.size = (0.04 + intensity * 0.06 + warp * 0.1) * boost;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        color={color}
        transparent
        opacity={0.35}
        depthWrite={false}
      />
    </points>
  );
}

function RoadmapSpine({
  color,
  emissive,
}: {
  color: string;
  emissive: string;
}) {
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
          color={color}
          emissive={emissive}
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
              color={color}
              emissive={emissive}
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
    const warp = portfolioScroll.warping;
    const camera = state.camera;
    const damp = 4 + warp * 6;
    camera.position.z = MathUtils.damp(
      camera.position.z,
      5.5 - offset * 2.0 - warp * 1.4,
      damp,
      delta
    );
    camera.position.y = MathUtils.damp(
      camera.position.y,
      0.15 + Math.sin(offset * Math.PI) * 0.12 + warp * 0.08,
      damp,
      delta
    );
    camera.position.x = MathUtils.damp(
      camera.position.x,
      Math.sin(offset * Math.PI * 2) * 0.08 * (1 + warp),
      damp,
      delta
    );
    camera.lookAt(0, 0, -offset * 7.5 - warp * 2);
  });

  return null;
}

function ThemeSync() {
  const palette = useSceneTheme();
  const { scene } = useThree();

  useEffect(() => {
    scene.background = new Color(palette.scene);
    scene.fog = null;
  }, [palette.scene, scene]);

  return (
    <>
      <color attach="background" args={[palette.scene]} />
      <fog attach="fog" args={[palette.scene, 7, 26]} />
      <ambientLight intensity={palette.scene.startsWith("#f") || palette.scene.startsWith("#e") ? 0.75 : 0.45} />
      <directionalLight
        position={[4, 6, 2]}
        intensity={palette.scene.startsWith("#f") || palette.scene.startsWith("#e") ? 1.05 : 0.85}
        color={palette.scene.startsWith("#f") || palette.scene.startsWith("#e") ? "#ffffff" : "#f5f3ff"}
      />
      <pointLight position={[-3, 2, 2]} intensity={1.1} color={palette.core} />
      <pointLight position={[3, -1, -2]} intensity={0.7} color={palette.cyan} />
    </>
  );
}

export function World() {
  const palette = useSceneTheme();

  return (
    <>
      <ThemeSync />
      <CameraRig />
      <NeonGrid color={palette.grid} />
      <FloatingCore color={palette.core} emissive={palette.emissive} cyan={palette.cyan} />
      <OrbitNodes core={palette.core} cyan={palette.cyan} />
      <RoadmapSpine color={palette.core} emissive={palette.emissive} />
      <StageFrames accent={palette.core} />
      <CodeDust color={palette.core} />
      <WarpBurst color={palette.cyan} />
    </>
  );
}
