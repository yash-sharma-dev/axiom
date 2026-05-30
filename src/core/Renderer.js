import * as THREE from 'three'

export class Renderer {
  constructor({ canvas, sizes }) {
    this.instance = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    })

    this.instance.setSize(sizes.width, sizes.height)
    this.instance.setPixelRatio(sizes.pixelRatio)
    this.instance.setClearColor(0x000000, 1)
    this.instance.outputColorSpace = THREE.SRGBColorSpace
    this.instance.toneMapping = THREE.ACESFilmicToneMapping
    this.instance.toneMappingExposure = 1.2

    sizes.onResize(({ width, height, pixelRatio }) => {
      this.instance.setSize(width, height)
      this.instance.setPixelRatio(pixelRatio)
    })
  }

  render(scene, camera) {
    this.instance.render(scene, camera.instance)
  }

  dispose() {
    this.instance.dispose()
  }
}
