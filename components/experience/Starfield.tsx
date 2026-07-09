"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { glowTexture } from "@/components/experience/glow";

const TINTS = [
  new THREE.Color("#ffffff"),
  new THREE.Color("#cdd3ff"), // blue-white
  new THREE.Color("#aab8ff"), // blue
  new THREE.Color("#ffe3c2"), // warm
];

/**
 * Two-layer star shell around the system: thousands of tinted pinprick stars
 * plus a sparse layer of bright "hero" stars with a soft glow. Both ignore fog
 * so the sky stays crisp at any camera distance.
 */
export function Starfield({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null);

  const { baseGeo, brightGeo } = useMemo(() => {
    const make = (n: number, rMin: number, rMax: number) => {
      const pos = new Float32Array(n * 3);
      const col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const r = rMin + Math.random() * (rMax - rMin);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i * 3 + 2] = r * Math.cos(phi);
        const tint = TINTS[Math.floor(Math.random() * TINTS.length)];
        const dim = 0.55 + Math.random() * 0.45;
        col[i * 3] = tint.r * dim;
        col[i * 3 + 1] = tint.g * dim;
        col[i * 3 + 2] = tint.b * dim;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      return g;
    };
    return {
      baseGeo: make(count, 90, 280),
      brightGeo: make(Math.max(40, Math.round(count * 0.015)), 100, 240),
    };
  }, [count]);

  const baseMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.55,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        fog: false,
      }),
    [],
  );

  const brightMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        map: glowTexture(),
        size: 3.2,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
    [],
  );

  useEffect(
    () => () => {
      baseGeo.dispose();
      brightGeo.dispose();
      baseMat.dispose();
      brightMat.dispose();
    },
    [baseGeo, brightGeo, baseMat, brightMat],
  );

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.004;
  });

  return (
    <group ref={group}>
      <points geometry={baseGeo} material={baseMat} />
      <points geometry={brightGeo} material={brightMat} />
    </group>
  );
}
