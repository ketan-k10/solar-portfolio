"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { CameraControls } from "@react-three/drei";
import * as THREE from "three";
import { useSystemStore } from "@/store/useSystemStore";
import { worldById, worldIndex } from "@/data/worlds";
import { focusCamera, OVERVIEW } from "@/lib/space";

type Controls = React.ElementRef<typeof CameraControls>;

/**
 * Owns the camera. On overview it frames the whole system; when a world is
 * focused it flies (smoothly) to that body. Orbit motion is paused while
 * focused (see SolarSystem), so the target position is stable during the flight.
 */
export function CameraRig({ positions }: { positions: MutableRefObject<THREE.Vector3[]> }) {
  const controls = useRef<Controls>(null);
  const activeWorld = useSystemStore((s) => s.activeWorld);

  useEffect(() => {
    const c = controls.current;
    if (!c) return;

    if (!activeWorld) {
      c.setLookAt(OVERVIEW.pos.x, OVERVIEW.pos.y, OVERVIEW.pos.z, 0, 0, 0, true);
      return;
    }

    const world = worldById(activeWorld);
    if (!world) return;

    if (world.kind === "sun") {
      const dist = world.size * 4 + 4;
      c.setLookAt(0, world.size * 1.6 + 2, dist, 0, 0, 0, true);
      return;
    }

    const bodyPos = positions.current[worldIndex(activeWorld)] ?? new THREE.Vector3();
    const { pos, target } = focusCamera(bodyPos, world.size);
    c.setLookAt(pos.x, pos.y, pos.z, target.x, target.y, target.z, true);
  }, [activeWorld, positions]);

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={2.5}
      maxDistance={130}
      dollySpeed={0.5}
      // Slower damping = a more cinematic glide on warp flights.
      smoothTime={0.55}
    />
  );
}
