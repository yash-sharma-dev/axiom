import * as THREE from 'three'

export class Camera {
  constructor({ sizes, scene }) {
    this.instance = new THREE.PerspectiveCamera(60, sizes.aspect, 0.1, 1000)
    this.instance.position.set(0, 0, 5)
    scene.add(this.instance)

    sizes.onResize(({ aspect }) => {
      this.instance.aspect = aspect
      this.instance.updateProjectionMatrix()
    })
  }
}
