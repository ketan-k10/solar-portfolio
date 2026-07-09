"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

/**
 * The deep-space sky: a huge inward-facing sphere with a fully procedural
 * shader — vertical space gradient, a faint Milky-Way-style galactic band with
 * noisy streaks, and three soft nebula fields (iris / teal / magenta). No
 * texture assets, one draw call, and it ignores scene fog so it stays vivid.
 */
export function SpaceBackground() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {},
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vDir;

          float hash(vec3 p) {
            p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }
          float noise(vec3 x) {
            vec3 i = floor(x);
            vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
                  mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
              mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                  mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
              f.z);
          }
          float fbm(vec3 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * noise(p);
              p *= 2.03;
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec3 p = normalize(vDir);

            // Base: near-black with a whisper of indigo, deepest overhead.
            vec3 col = mix(vec3(0.020, 0.023, 0.045), vec3(0.008, 0.009, 0.018), abs(p.y));

            // Soft horizon glow (light scatter feel).
            col += vec3(0.05, 0.045, 0.10) * pow(max(0.0, 1.0 - abs(p.y)), 3.0) * 0.55;

            // Galactic band: brightening near a tilted great circle, broken by noise.
            vec3 gN = normalize(vec3(0.42, 1.0, 0.18));
            float d = dot(p, gN);
            float band = exp(-d * d * 26.0);
            float streaks = fbm(p * 5.0 + 3.7);
            col += vec3(0.62, 0.66, 0.85) * band * (0.05 + streaks * 0.10);
            // Dust lanes: darker patches inside the band.
            col -= vec3(0.05) * band * smoothstep(0.55, 0.85, fbm(p * 7.5 + 11.0));

            // Nebula fields (kept faint so the system stays the hero).
            float n1 = smoothstep(0.55, 0.85, fbm(p * 2.1 + 7.3));
            col += vec3(0.545, 0.482, 1.0) * n1 * 0.055;            // iris
            float n2 = smoothstep(0.58, 0.88, fbm(p * 2.6 + 23.1));
            col += vec3(0.243, 0.878, 0.902) * n2 * 0.040;          // teal
            float n3 = smoothstep(0.60, 0.90, fbm(p * 1.7 + 41.7));
            col += vec3(0.69, 0.42, 1.0) * n3 * 0.045;              // violet

            // Dither to kill gradient banding.
            col += (hash(vec3(gl_FragCoord.xy, 1.0)) - 0.5) * 0.008;

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    [],
  );

  const geometry = useMemo(() => new THREE.SphereGeometry(320, 48, 32), []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return <mesh geometry={geometry} material={material} renderOrder={-10} />;
}
