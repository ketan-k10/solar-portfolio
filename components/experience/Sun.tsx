"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useSystemStore } from "@/store/useSystemStore";
import { glowTexture } from "@/components/experience/glow";
import type { WorldDef } from "@/types";

/** The Sun = About. A bright unlit core with an additive corona; the scene's light. */
export function Sun({ world }: { world: WorldDef }) {
  const focus = useSystemStore((s) => s.focusWorld);
  const setHover = useSystemStore((s) => s.setHovered);
  const core = useRef<THREE.Mesh>(null);
  const tex = useMemo(() => glowTexture(), []);

  useFrame((_, d) => {
    if (core.current) core.current.rotation.y += world.spin * d;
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
        <meshBasicMaterial color="#ffcf87" toneMapped={false} />
      </mesh>

      {/* Corona */}
      <sprite scale={[world.size * 6.5, world.size * 6.5, 1]}>
        <spriteMaterial
          map={tex}
          color="#ffb347"
          transparent
          opacity={0.6}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      <Html
        center
        position={[0, world.size + 1.1, 0]}
        distanceFactor={18}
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
