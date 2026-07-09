import * as THREE from "three";

/**
 * Procedural planet surface — no texture assets. Per-world params drive a
 * banded / blotchy fbm pattern (gas-giant vs rocky feel); lighting is computed
 * against the Sun at the origin, giving every planet a true day/night
 * terminator, plus a fresnel atmosphere rim in the world's color.
 */
export interface PlanetShaderParams {
  color: string;
  /** 0 = rocky/blotchy · 1 = strongly banded gas giant. */
  banding: number;
  seed: number;
}

export function createPlanetMaterial({ color, banding, seed }: PlanetShaderParams) {
  const base = new THREE.Color(color);
  const dark = base.clone().multiplyScalar(0.22);
  const warm = base.clone().lerp(new THREE.Color("#ffffff"), 0.35);

  return new THREE.ShaderMaterial({
    fog: false,
    uniforms: {
      uColor: { value: base },
      uDark: { value: dark },
      uLight: { value: warm },
      uBand: { value: banding },
      uSeed: { value: seed },
      uTime: { value: 0 },
      uBoost: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vObj;
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vObj = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosW = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform vec3 uDark;
      uniform vec3 uLight;
      uniform float uBand;
      uniform float uSeed;
      uniform float uTime;
      uniform float uBoost;
      varying vec3 vObj;
      varying vec3 vNormalW;
      varying vec3 vPosW;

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
          p *= 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 p = normalize(vObj);

        // Slow longitudinal drift so gas bands feel alive.
        float drift = uTime * 0.02 * uBand;
        vec3 q = vec3(
          p.x * cos(drift) - p.z * sin(drift),
          p.y,
          p.x * sin(drift) + p.z * cos(drift)
        );

        // Surface pattern: latitude bands warped by fbm (gas) vs blotches (rock).
        float turb = fbm(q * (2.2 + uBand * 1.4) + uSeed);
        float bands = sin(q.y * (5.0 + uBand * 9.0) + turb * (2.0 + uBand * 3.0)) * 0.5 + 0.5;
        float blotch = fbm(q * 3.6 + uSeed * 2.0);
        float pattern = mix(blotch, bands, uBand);

        vec3 surface = mix(uDark, uColor, pattern);
        surface = mix(surface, uLight, smoothstep(0.78, 0.98, turb) * 0.35);

        // Sun sits at the origin → per-fragment light direction.
        vec3 N = normalize(vNormalW);
        vec3 L = normalize(-vPosW);
        float diff = max(dot(N, L), 0.0);
        // Soft terminator + gentle ambient so the night side stays readable.
        float lighting = 0.16 + diff * 1.05;

        // Fresnel atmosphere rim, stronger on the lit side.
        vec3 V = normalize(cameraPosition - vPosW);
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
        vec3 atmosphere = uColor * rim * (0.35 + diff * 0.65) * 0.9;

        vec3 col = surface * lighting + atmosphere;
        col *= 1.0 + uBoost * 0.55;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
