import * as THREE from "three";

export function createSun(scene) {
  const textureLoader = new THREE.TextureLoader();

  const sunTexture = textureLoader.load("/textures/sun.jpg");

  const geometry = new THREE.SphereGeometry(5, 64, 64);

  const material = new THREE.MeshBasicMaterial({
    map: sunTexture
  });

  const sun = new THREE.Mesh(geometry, material);

  scene.add(sun);

  // 🌞 Light source
  const sunLight = new THREE.PointLight(0xffffff, 3, 500);
  scene.add(sunLight);

  // Store mass for future curvature
  sun.userData.mass = 1000;

  return sun;
}
