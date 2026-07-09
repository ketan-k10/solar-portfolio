"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useSystemStore } from "@/store/useSystemStore";
import { glowTexture } from "@/components/experience/glow";
import { createPlanetMaterial } from "@/components/experience/planetMaterial";
import { MetricRings, TrophyStars, AsteroidBelt, BeaconPulse } from "@/components/experience/staging";
import { worldIndex } from "@/data/worlds";
import { projects } from "@/data/projects";
import type { WorldDef } from "@/types";

/** Per-project moon tints (projects world) — cyan / iris / ember. */
const PROJECT_MOON_COLORS = ["#3ee0e6", "#8b7bff", "#ff7a59"];

/**
 * Orbiting moons. On the Projects world each moon represents a project and
 * lights up when its page is open in the log — flip to Smart-Ride and the
 * second moon glows.
 */
function Moons({ world }: { world: WorldDef }) {
  const count = world.moons ?? 0;
  const isProjects = world.id === "projects";
  const active = useSystemStore((s) => s.activeWorld);
  const spreadIdx = useSystemStore((s) => s.spreadIdx);
  const highlight = isProjects && active === world.id ? spreadIdx : -1;

  const ref = useRef<THREE.Group>(null);
  const tex = useMemo(() => glowTexture(), []);

  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += 0.14 * d;
  });

  const moons = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        r: world.size * 1.9 + i * 0.55,
        a: (i / count) * Math.PI * 2,
        y: (i - (count - 1) / 2) * 0.2,
        s: world.size * 0.2,
        color: isProjects ? PROJECT_MOON_COLORS[i % PROJECT_MOON_COLORS.length] : world.color,
        label: isProjects ? projects[i]?.title : undefined,
      })),
    [count, world.size, world.color, isProjects],
  );

  if (count === 0) return null;

  return (
    <group ref={ref}>
      {moons.map((m, i) => {
        const lit = i === highlight;
        return (
          <group key={i} position={[Math.cos(m.a) * m.r, m.y, Math.sin(m.a) * m.r]}>
            <mesh>
              <sphereGeometry args={[m.s, 16, 16]} />
              <meshStandardMaterial
                color={m.color}
                emissive={m.color}
                emissiveIntensity={lit ? 1.25 : 0.25}
                roughness={0.6}
              />
            </mesh>
            {lit && (
              <sprite scale={[m.s * 7, m.s * 7, 1]}>
                <spriteMaterial
                  map={tex}
                  color={m.color}
                  transparent
                  opacity={0.75}
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                  toneMapped={false}
                />
              </sprite>
            )}
          </group>
        );
      })}
    </group>
  );
}

/** A planet body (a section) with a procedural, Sun-lit surface + its staging. */
export function Planet({ world }: { world: WorldDef }) {
  const focus = useSystemStore((s) => s.focusWorld);
  const setHover = useSystemStore((s) => s.setHovered);
  const hovered = useSystemStore((s) => s.hoveredWorld === world.id);
  const body = useRef<THREE.Mesh>(null);
  const tex = useMemo(() => glowTexture(), []);

  // Ringed worlds read as gas giants (strong banding); plain ones as rocky.
  const material = useMemo(
    () =>
      createPlanetMaterial({
        color: world.color,
        banding: world.hasRing ? 0.85 : world.kind === "beacon" ? 0.15 : 0.35,
        seed: worldIndex(world.id) * 13.7 + 3.1,
      }),
    [world],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state, d) => {
    if (body.current) body.current.rotation.y += world.spin * d;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    const target = hovered ? 1 : 0;
    material.uniforms.uBoost.value += (target - material.uniforms.uBoost.value) * Math.min(1, d * 8);
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHover(world.id);
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    setHover(null);
    document.body.style.cursor = "auto";
  };

  return (
    <group onClick={(e) => { e.stopPropagation(); focus(world.id); }} onPointerOver={over} onPointerOut={out}>
      <mesh ref={body} material={material}>
        <sphereGeometry args={[world.size, 48, 48]} />
      </mesh>

      {/* Soft ambient glow (kept subtle — the shader's rim does the real work). */}
      <sprite scale={[world.size * 3.2, world.size * 3.2, 1]}>
        <spriteMaterial
          map={tex}
          color={world.color}
          transparent
          opacity={hovered ? 0.34 : 0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      {/* Saturn-style ring */}
      {world.hasRing && (
        <mesh rotation={[Math.PI / 2 - 0.42, 0, 0]}>
          <ringGeometry args={[world.size * 1.5, world.size * 2.5, 72]} />
          <meshBasicMaterial color={world.color} transparent opacity={0.3} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}

      <Moons world={world} />

      {/* Per-world staging — each world's living identity. */}
      {world.id === "experience" && <MetricRings size={world.size} color={world.color} />}
      {world.id === "competitive" && <TrophyStars size={world.size} />}
      {world.id === "skills" && <AsteroidBelt size={world.size} color={world.color} />}
      {world.id === "contact" && <BeaconPulse size={world.size} color={world.color} />}

      <Html
        center
        position={[0, world.size + 0.85, 0]}
        distanceFactor={16}
        zIndexRange={[15, 10]}
        style={{ pointerEvents: "none" }}
      >
        <div
          className="select-none whitespace-nowrap font-mono text-[11px] tracking-wide text-ink"
          style={{ textShadow: "0 1px 6px rgba(0,0,0,0.85)", opacity: hovered ? 1 : 0.75 }}
        >
          {world.label}
        </div>
      </Html>
    </group>
  );
}
