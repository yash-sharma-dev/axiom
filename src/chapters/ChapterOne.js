import * as THREE from 'three'
import vertexShader from '../shaders/particle.vert?raw'
import fragmentShader from '../shaders/particle.frag?raw'

const PARTICLE_COUNT = 3000

export class ChapterOne {
  constructor({ scene, sizes }) {
    this.scene = scene
    this.mesh = null
    this._build(sizes)
  }

  _build(sizes) {
    const geometry = new THREE.BufferGeometry()

    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const scales = new Float32Array(PARTICLE_COUNT)
    const colors = new Float32Array(PARTICLE_COUNT * 3)

    const color = new THREE.Color()

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      const r = Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = r * Math.cos(phi)

      scales[i] = Math.random() * 2 + 0.5

      color.setHSL(0.6 + Math.random() * 0.1, 0.8, 0.7 + Math.random() * 0.3)
      colors[i3]     = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uSize: { value: 30 * sizes.pixelRatio },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    })

    this.mesh = new THREE.Points(geometry, material)
    this.scene.add(this.mesh)
  }

  tick({ elapsed, scroll }) {
    const mat = this.mesh.material
    mat.uniforms.uTime.value = elapsed
    mat.uniforms.uScroll.value = scroll.y
    this.mesh.rotation.y = elapsed * 0.05
  }

  destroy() {
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
    this.scene.remove(this.mesh)
  }
}
