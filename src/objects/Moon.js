import * as THREE from "three";

export class Moon {
  constructor(planetMesh, options) {
    const textureLoader = new THREE.TextureLoader();

    this.geometry = new THREE.SphereGeometry(options.radius, 32, 32);

    this.material = new THREE.MeshStandardMaterial({
      map: textureLoader.load(options.texture)
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);

    // Moon pivot around planet
    this.pivot = new THREE.Object3D();
    planetMesh.add(this.pivot);

    this.mesh.position.x = options.distance;
    this.pivot.add(this.mesh);

    this.orbitSpeed = options.orbitSpeed;
    this.rotationSpeed = options.rotationSpeed;
  }

  update() {
    this.pivot.rotation.y += this.orbitSpeed;
    this.mesh.rotation.y += this.rotationSpeed;
  }
}
