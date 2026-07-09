"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useSystemStore } from "@/store/useSystemStore";
import { glowTexture } from "@/components/experience/glow";
import { createPlanetMaterial } from "@/components/experience/planetMaterial";
import { worldIndex } from "@/data/worlds";
import type { WorldDef } from "@/types";

/** Orbiting moons for a planet (e.g. the three project moons). */
function Moons({ count, planetSize, color }: { count: number; planetSize: number; color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += 0.14 * d;
  });
  const moons = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        r: planetSize * 1.9 + i * 0.55,
        a: (i / count) * Math.PI * 2,
        y: (i - (count - 1) / 2) * 0.2,
        s: planetSize * 0.2,
      })),
    [count, planetSize],
  );
  return (
    <group ref={ref}>
      {moons.map((m, i) => (
        <mesh key={i} position={[Math.cos(m.a) * m.r, m.y, Math.sin(m.a) * m.r]}>
          <sphereGeometry args={[m.s, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/** A planet body (a section) with a procedural, Sun-lit surface. */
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
    // Smoothly ease the hover brightness in/out.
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

      {world.moons ? <Moons count={world.moons} planetSize={world.size} color={world.color} /> : null}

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
