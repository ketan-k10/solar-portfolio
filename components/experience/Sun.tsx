"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useSystemStore } from "@/store/useSystemStore";
import { glowTexture } from "@/components/experience/glow";
import { SunFlares } from "@/components/experience/staging";
import type { WorldDef } from "@/types";

/**
 * The Sun = About. A bright unlit core with a two-layer breathing corona —
 * the scene's light source and centerpiece.
 */
export function Sun({ world }: { world: WorldDef }) {
  const focus = useSystemStore((s) => s.focusWorld);
  const setHover = useSystemStore((s) => s.setHovered);
  const core = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.SpriteMaterial>(null);
  const outer = useRef<THREE.SpriteMaterial>(null);
  const tex = useMemo(() => glowTexture(), []);

  useFrame((state, d) => {
    if (core.current) core.current.rotation.y += world.spin * d;
    // Gentle solar breathing.
    const t = state.clock.elapsedTime;
    if (inner.current) inner.current.opacity = 0.58 + Math.sin(t * 1.1) * 0.07;
    if (outer.current) outer.current.opacity = 0.22 + Math.sin(t * 0.7 + 1.7) * 0.05;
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
    <group
      onClick={(e) => {
        e.stopPropagation();
        focus(world.id);
      }}
      onPointerOver={over}
      onPointerOut={out}
    >
      <mesh ref={core}>
        <sphereGeometry args={[world.size, 48, 48]} />
        <meshBasicMaterial color="#ffd9a0" toneMapped={false} />
      </mesh>

      {/* Inner corona */}
      <sprite scale={[world.size * 5.5, world.size * 5.5, 1]}>
        <spriteMaterial
          ref={inner}
          map={tex}
          color="#ffb347"
          transparent
          opacity={0.58}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      {/* Orbiting flare motes — one per core strength */}
      <SunFlares sunSize={world.size} />

      {/* Wide outer halo */}
      <sprite scale={[world.size * 11, world.size * 11, 1]}>
        <spriteMaterial
          ref={outer}
          map={tex}
          color="#ff9a3d"
          transparent
          opacity={0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      <Html
        center
        position={[0, world.size + 1.1, 0]}
        distanceFactor={18}
        zIndexRange={[15, 10]}
        style={{ pointerEvents: "none" }}
      >
        <div
          className="select-none whitespace-nowrap font-mono text-[12px] tracking-wide text-solar"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.85)" }}
        >
          {world.label}
        </div>
      </Html>
    </group>
  );
}
