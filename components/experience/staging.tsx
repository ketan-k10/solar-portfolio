"use client";

/**
 * Per-world 3D staging — the living identity of each world:
 *  - SunFlares      (about)       warm motes orbiting the Sun, one per core strength
 *  - MetricRings    (experience)  luminous telemetry rings with orbiting data beads
 *  - TrophyStars    (competitive) three platform stars in their brand colors, pulsing
 *  - AsteroidBelt   (skills)      an instanced rock belt circling the planet
 *  - BeaconPulse    (contact)     radar-ping rings + a light pillar
 * All of it is cheap: sprites, thin toruses, one instanced mesh, no textures.
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { glowTexture } from "@/components/experience/glow";
import { profile } from "@/data/profile";
import { cpPlatforms } from "@/data/competitive";

/* ------------------------------------------------------------------ */
/*  About — solar flare motes                                          */
/* ------------------------------------------------------------------ */

export function SunFlares({ sunSize }: { sunSize: number }) {
  const count = profile.coreStrengths.length;
  const refs = useRef<(THREE.Group | null)[]>([]);
  const tex = useMemo(() => glowTexture(), []);

  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        r: sunSize * (1.7 + (i % 3) * 0.28),
        tilt: (i / count) * 0.9 - 0.45,
        phase: (i / count) * Math.PI * 2,
        speed: 0.25 + (i % 3) * 0.07,
      })),
    [count, sunSize],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    motes.forEach((m, i) => {
      const g = refs.current[i];
      if (!g) return;
      const a = m.phase + t * m.speed;
      g.position.set(Math.cos(a) * m.r, Math.sin(a * 0.9) * m.r * 0.22 + Math.sin(m.tilt) * 0.4, Math.sin(a) * m.r);
    });
  });

  return (
    <group>
      {motes.map((_, i) => (
        <group key={i} ref={(el) => { refs.current[i] = el; }}>
          <sprite scale={[0.5, 0.5, 1]}>
            <spriteMaterial
              map={tex}
              color="#ffd9a0"
              transparent
              opacity={0.85}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </sprite>
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Experience — telemetry rings + data beads                          */
/* ------------------------------------------------------------------ */

export function MetricRings({ size, color }: { size: number; color: string }) {
  const beadsA = useRef<THREE.Group>(null);
  const beadsB = useRef<THREE.Group>(null);
  const tex = useMemo(() => glowTexture(), []);

  useFrame((_, d) => {
    if (beadsA.current) beadsA.current.rotation.z += d * 0.5;
    if (beadsB.current) beadsB.current.rotation.z -= d * 0.34;
  });

  const ringA = size * 1.85;
  const ringB = size * 2.35;

  const bead = (r: number, n: number, phase = 0) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + phase;
      return [Math.cos(a) * r, Math.sin(a) * r, 0] as [number, number, number];
    });

  return (
    <group>
      {/* Ring A + beads */}
      <group rotation={[Math.PI / 2 + 0.32, 0, 0.15]}>
        <mesh>
          <torusGeometry args={[ringA, 0.008, 8, 96]} />
          <meshBasicMaterial color={color} transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
        <group ref={beadsA}>
          {bead(ringA, 4).map((p, i) => (
            <sprite key={i} position={p} scale={[0.34, 0.34, 1]}>
              <spriteMaterial map={tex} color="#ffffff" transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
            </sprite>
          ))}
        </group>
      </group>

      {/* Ring B + beads */}
      <group rotation={[Math.PI / 2 - 0.22, 0.1, -0.3]}>
        <mesh>
          <torusGeometry args={[ringB, 0.006, 8, 96]} />
          <meshBasicMaterial color={color} transparent opacity={0.32} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
        <group ref={beadsB}>
          {bead(ringB, 3, 1.1).map((p, i) => (
            <sprite key={i} position={p} scale={[0.26, 0.26, 1]}>
              <spriteMaterial map={tex} color={color} transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
            </sprite>
          ))}
        </group>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Competitive — three trophy stars in platform colors                */
/* ------------------------------------------------------------------ */

export function TrophyStars({ size }: { size: number }) {
  const refs = useRef<(THREE.Sprite | null)[]>([]);
  const tex = useMemo(() => glowTexture(), []);

  const stars = useMemo(
    () =>
      cpPlatforms.map((p, i) => ({
        color: p.color,
        r: size * (2.7 + i * 0.4),
        phase: (i / cpPlatforms.length) * Math.PI * 2,
        speed: 0.3 - i * 0.06,
        tilt: 0.35 - i * 0.3,
      })),
    [size],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    stars.forEach((s, i) => {
      const spr = refs.current[i];
      if (!spr) return;
      const a = s.phase + t * s.speed;
      spr.position.set(Math.cos(a) * s.r, Math.sin(a) * s.r * Math.sin(s.tilt), Math.sin(a) * s.r * Math.cos(s.tilt));
      const pulse = 0.62 + Math.sin(t * 2 + i * 2.1) * 0.12;
      spr.scale.setScalar(pulse);
    });
  });

  return (
    <group>
      {stars.map((s, i) => (
        <sprite key={i} ref={(el) => { refs.current[i] = el; }}>
          <spriteMaterial map={tex} color={s.color} transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </sprite>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Skills — instanced asteroid belt                                   */
/* ------------------------------------------------------------------ */

const ROCK_COUNT = 84;

export function AsteroidBelt({ size, color }: { size: number; color: string }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);

  const rocks = useMemo(
    () =>
      Array.from({ length: ROCK_COUNT }, () => ({
        r: size * (2.0 + Math.random() * 0.9),
        a: Math.random() * Math.PI * 2,
        y: (Math.random() - 0.5) * size * 0.35,
        s: size * (0.03 + Math.random() * 0.05),
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
      })),
    [size],
  );

  useLayoutEffect(() => {
    const inst = mesh.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    rocks.forEach((rk, i) => {
      dummy.position.set(Math.cos(rk.a) * rk.r, rk.y, Math.sin(rk.a) * rk.r);
      dummy.rotation.set(rk.rot[0], rk.rot[1], rk.rot[2]);
      dummy.scale.setScalar(rk.s);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
  }, [rocks]);

  useFrame((_, d) => {
    if (group.current) group.current.rotation.y += d * 0.055;
  });

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[undefined, undefined, ROCK_COUNT]} frustumCulled={false}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} emissive={color} emissiveIntensity={0.08} />
      </instancedMesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact — beacon ping + light pillar                               */
/* ------------------------------------------------------------------ */

const PINGS = 3;

export function BeaconPulse({ size, color }: { size: number; color: string }) {
  const rings = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < PINGS; i++) {
      const m = rings.current[i];
      if (!m) continue;
      const phase = (t * 0.42 + i / PINGS) % 1;
      const scale = size * (1.25 + phase * 2.6);
      m.scale.setScalar(scale);
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * 0.42;
    }
  });

  return (
    <group>
      {Array.from({ length: PINGS }, (_, i) => (
        <mesh key={i} ref={(el) => { rings.current[i] = el; }} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.92, 1, 64]} />
          <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
      {/* Light pillar */}
      <mesh>
        <cylinderGeometry args={[0.02, 0.09, size * 7, 12, 1, true]} />
        <meshBasicMaterial color={color} transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}
