import * as THREE from "three";

export function createOrbitRing(scene, radius) {
  const geometry = new THREE.RingGeometry(radius - 0.05, radius + 0.05, 64);

  const material = new THREE.MeshBasicMaterial({
    color: 0x444444,
    side: THREE.DoubleSide
  });

  const ring = new THREE.Mesh(geometry, material);
  ring.rotation.x = Math.PI / 2;

  scene.add(ring);
}
