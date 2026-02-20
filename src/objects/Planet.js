import * as THREE from "three";

export class Planet {
  constructor(scene, options) {
    const textureLoader = new THREE.TextureLoader();

    this.geometry = new THREE.SphereGeometry(options.radius, 32, 32);

    this.material = new THREE.MeshStandardMaterial({
      map: textureLoader.load(options.texture)
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);

    // Orbit pivot (important trick)
    this.pivot = new THREE.Object3D();
    scene.add(this.pivot);

    this.mesh.position.x = options.distance;
    this.pivot.add(this.mesh);

    this.orbitSpeed = options.orbitSpeed;
    this.rotationSpeed = options.rotationSpeed;

    this.mesh.userData.mass = options.mass;
  }

  update() {
    this.pivot.rotation.y += this.orbitSpeed;
    this.mesh.rotation.y += this.rotationSpeed;
  }
}
