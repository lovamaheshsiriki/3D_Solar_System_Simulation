import * as THREE from "three";

export function createScene() {
  const scene = new THREE.Scene();

  const textureLoader = new THREE.TextureLoader();
  const starTexture = textureLoader.load("/textures/stars.jpg");
  starTexture.mapping = THREE.EquirectangularReflectionMapping;
  starTexture.colorSpace = THREE.SRGBColorSpace;

  scene.background = new THREE.Color("black");


  return scene;
}
