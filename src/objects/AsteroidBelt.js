import * as THREE from "three";

export function createAsteroidBelt(scene) {
  const asteroidCount = 1500;

  const geometry = new THREE.DodecahedronGeometry(0.15, 0);

  const material = new THREE.MeshStandardMaterial({
    color: 0x888888
  });

  const pivot = new THREE.Object3D();
  scene.add(pivot);

  for (let i = 0; i < asteroidCount; i++) {
    const asteroid = new THREE.Mesh(geometry, material);

    const angle = Math.random() * Math.PI * 2;
    const radius = THREE.MathUtils.randFloat(35, 42);

    asteroid.position.set(
      Math.cos(angle) * radius,
      THREE.MathUtils.randFloatSpread(1.5),
      Math.sin(angle) * radius
    );

    const scale = THREE.MathUtils.randFloat(0.5, 1.5);
    asteroid.scale.set(scale, scale, scale);

    pivot.add(asteroid);
  }

  return pivot;
}
