import * as THREE from "three";

/** Ecliptic-plane position for a body at `radius` and `angle` (XZ plane). */
export function orbitPosition(radius: number, angle: number): THREE.Vector3 {
  return new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
}

/**
 * Camera placement for focusing a body: pull back radially from the Sun and
 * lift slightly, framing the body with the system behind it. Distance scales
 * with the body's size so big planets don't clip.
 */
export function focusCamera(
  bodyPos: THREE.Vector3,
  bodySize: number,
): { pos: THREE.Vector3; target: THREE.Vector3 } {
  const radial = bodyPos.clone().normalize();
  const dist = bodySize * 3 + 4.2;
  const pos = bodyPos
    .clone()
    .add(radial.multiplyScalar(dist))
    .add(new THREE.Vector3(0, bodySize * 1.3 + 1.4, 0));
  return { pos, target: bodyPos.clone() };
}

/** Default overview camera looking down at the whole system from an angle. */
export const OVERVIEW = {
  pos: new THREE.Vector3(0, 14, 27),
  target: new THREE.Vector3(0, 0, 0),
};
