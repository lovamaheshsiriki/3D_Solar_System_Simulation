import * as THREE from 'three'

export function createSpaceTimeGrid(size=50, divisions=50) {
  const grid = new THREE.GridHelper(size, divisions, 0x444444, 0x222222)
  grid.rotation.x = Math.PI / 2
  return grid
}
