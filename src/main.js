import * as THREE from "three";
import { createRenderer } from "./scene/renderer.js";
import { createCamera } from "./scene/camera.js";
import { createScene } from "./scene/setupScene.js";
import { createLights } from "./scene/lights.js";
import { createStars } from "./objects/stars.js";
import { createControls } from "./controls/orbitcontrols.js";
import { createSun } from "./objects/Sun.js";
import { Planet } from "./objects/Planet.js";
import { createOrbitRing } from "./objects/OrbitRing.js";
import { createSaturnRing } from "./objects/SaturnRing.js";
import { createAsteroidBelt } from "./objects/AsteroidBelt.js";







const scene = createScene();
const camera = createCamera();
const renderer = createRenderer();
const controls = createControls(camera, renderer);
const sun = createSun(scene);
const mercury = new Planet(scene, {
  radius: 0.7,
  texture: "/textures/mercury.jpg",
  distance: 12,
  orbitSpeed: 0.02,
  rotationSpeed: 0.01,
  mass: 5
});
createOrbitRing(scene, 12);


const venus = new Planet(scene, {
  radius: 1.1,
  texture: "/textures/venus.jpg",
  distance: 18,
  orbitSpeed: 0.015,
  rotationSpeed: 0.008,
  mass: 8
});
createOrbitRing(scene, 18);

const earth = new Planet(scene, {
  radius: 1.2,
  texture: "/textures/earth.jpg",
  distance: 25,
  orbitSpeed: 0.01,
  rotationSpeed: 0.02,
  mass: 10
});
createOrbitRing(scene, 25);

const mars = new Planet(scene, {
  radius: 0.9,
  texture: "/textures/mars.jpg",
  distance: 32,
  orbitSpeed: 0.008,
  rotationSpeed: 0.018,
  mass: 7
});
createOrbitRing(scene, 32);

const jupiter = new Planet(scene, {
  radius: 3,
  texture: "/textures/jupiter.jpg",
  distance: 45,
  orbitSpeed: 0.005,
  rotationSpeed: 0.04,
  mass: 100
});
createOrbitRing(scene, 45);

const saturn = new Planet(scene, {
  radius: 2.6,
  texture: "/textures/saturn.jpg",
  distance: 60,
  orbitSpeed: 0.003,
  rotationSpeed: 0.025,
  mass: 90
});
createOrbitRing(scene, 60);

const uranus = new Planet(scene, {
  radius: 2.2,
  texture: "/textures/uranus.jpg",
  distance: 75,
  orbitSpeed: 0.002,
  rotationSpeed: 0.02,
  mass: 80
});
createOrbitRing(scene, 75);

const neptune = new Planet(scene, {
  radius: 2.1,
  texture: "/textures/neptune.jpg",
  distance: 90,
  orbitSpeed: 0.0015,
  rotationSpeed: 0.02,
  mass: 75
});
createOrbitRing(scene, 90);


//Moons

import { Moon } from "./objects/Moon.js";

const earthMoon = new Moon(earth.mesh, {
  radius: 0.3,
  texture: "/textures/moon.jpg",
  distance: 3,
  orbitSpeed: 0.03,
  rotationSpeed: 0.01
});

const phobos = new Moon(mars.mesh, {
  radius: 0.2,
  texture: "/textures/phobos.jpg",
  distance: 2,
  orbitSpeed: 0.05,
  rotationSpeed: 0.01
});

const deimos = new Moon(mars.mesh, {
  radius: 0.15,
  texture: "/textures/deimos.jpg",
  distance: 2.8,
  orbitSpeed: 0.03,
  rotationSpeed: 0.01
});

const io = new Moon(jupiter.mesh, {
  radius: 0.35,
  texture: "/textures/io.jpg",
  distance: 4,
  orbitSpeed: 0.04,
  rotationSpeed: 0.01
});


const europa = new Moon(jupiter.mesh, {
  radius: 0.3,
  texture: "/textures/europa.jpg",
  distance: 5,
  orbitSpeed: 0.03,
  rotationSpeed: 0.01
});


const ganymede = new Moon(jupiter.mesh, {
  radius: 0.45,
  texture: "/textures/ganymede.jpg",
  distance: 6.5,
  orbitSpeed: 0.02,
  rotationSpeed: 0.01
});


const callisto = new Moon(jupiter.mesh, {
  radius: 0.4,
  texture: "/textures/callisto.jpg",
  distance: 8,
  orbitSpeed: 0.015,
  rotationSpeed: 0.01
});

const titan = new Moon(saturn.mesh, {
  radius: 0.45,
  texture: "/textures/titan.jpg",
  distance: 6,
  orbitSpeed: 0.02,
  rotationSpeed: 0.01
});

const titania = new Moon(uranus.mesh, {
  radius: 0.35,
  texture: "/textures/titania.jpg",
  distance: 4,
  orbitSpeed: 0.025,
  rotationSpeed: 0.01
});

const triton = new Moon(neptune.mesh, {
  radius: 0.4,
  texture: "/textures/triton.jpg",
  distance: 5,
  orbitSpeed: -0.02,   // retrograde motion
  rotationSpeed: 0.01
});

//Asteroid belt
const asteroidBelt = createAsteroidBelt(scene);









createLights(scene);
createStars(scene);
//createSun(scene);
createSaturnRing(saturn.mesh);






function animate() {
  requestAnimationFrame(animate);

  controls.update();   // required for smooth movement
  renderer.render(scene, camera);
  sun.rotation.y += 0.002;
  mercury.update();
  venus.update();
  earth.update();
  mars.update();
  jupiter.update();
  saturn.update();
  uranus.update();
  neptune.update();
  
  //moons
  earthMoon.update();
  phobos.update();
  deimos.update();
  io.update();
  europa.update();
  ganymede.update();
  callisto.update();
  titan.update();
  titania.update();
  triton.update();

  //Asteroid belt
  asteroidBelt.rotation.y += 0.0005;



}


animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
