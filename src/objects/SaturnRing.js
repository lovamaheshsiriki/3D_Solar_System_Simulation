import * as THREE from "three";

export function createSaturnRing(saturnMesh) {
  const textureLoader = new THREE.TextureLoader();

  const ringTexture = textureLoader.load("/textures/saturn_ring.png");

  const geometry = new THREE.RingGeometry(3.5, 5, 64);

  const material = new THREE.MeshBasicMaterial({
  map: ringTexture,
  side: THREE.DoubleSide,
  transparent: true,
  alphaTest: 0.15
});

  const ring = new THREE.Mesh(geometry, material);

  ring.rotation.x = Math.PI / 2;
  //ring.rotation.z = 0.4;
  ring.rotation.z = THREE.MathUtils.degToRad(26.7);

  saturnMesh.add(ring);
}
