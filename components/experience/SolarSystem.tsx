"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { worlds } from "@/data/worlds";
import { useSystemStore } from "@/store/useSystemStore";
import { orbitPosition } from "@/lib/space";
import { Sun } from "@/components/experience/Sun";
import { Planet } from "@/components/experience/Planet";
import { OrbitRing } from "@/components/experience/OrbitRing";
import { Starfield } from "@/components/experience/Starfield";
import { SpaceBackground } from "@/components/experience/SpaceBackground";
import { CameraRig } from "@/components/experience/CameraRig";
import type { DeviceQuality } from "@/lib/useDeviceTier";

/**
 * Assembles the system: Sun at the center, planets on circular orbits, a star
 * shell, lighting, and the camera rig. A single frame loop advances the orbits
 * (paused while a world is focused) and records live body positions for the rig.
 */
export function SolarSystem({ quality }: { quality: DeviceQuality }) {
  const planets = useMemo(() => worlds.filter((w) => w.kind !== "sun"), []);
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const angles = useRef<number[]>(planets.map((w) => w.angle));
  // Positions indexed to the *global* worlds array (Sun stays at origin).
  const positions = useRef<THREE.Vector3[]>(worlds.map(() => new THREE.Vector3()));

  useFrame((_, delta) => {
    const paused = useSystemStore.getState().activeWorld !== null;
    planets.forEach((w, i) => {
      if (!paused) angles.current[i] += w.speed * delta;
      const pos = orbitPosition(w.orbit, angles.current[i]);
      const g = groupRefs.current[i];
      if (g) g.position.copy(pos);
      const globalIdx = worlds.findIndex((x) => x.id === w.id);
      positions.current[globalIdx].copy(pos);
    });
  });

  return (
    <>
      <ambientLight intensity={0.16} />
      <pointLight position={[0, 0, 0]} intensity={3} distance={140} decay={1.15} color="#fff2d6" />

      <SpaceBackground />
      <Starfield count={quality.starCount} />
      <Sun world={worlds[0]} />

      {planets.map((w, i) => (
        <group key={w.id}>
          <OrbitRing radius={w.orbit} color={w.color} />
          <group ref={(el) => { groupRefs.current[i] = el; }}>
            <Planet world={w} />
          </group>
        </group>
      ))}

      <CameraRig positions={positions} />
    </>
  );
}
