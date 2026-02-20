import * as THREE from "three";

export function createLights(scene) {
  const ambient = new THREE.AmbientLight(0xffffff, 0.2);
  scene.add(ambient);

  const sunLight = new THREE.PointLight(0xffffff, 2, 300);
  scene.add(sunLight);

  return { ambient, sunLight };
}
