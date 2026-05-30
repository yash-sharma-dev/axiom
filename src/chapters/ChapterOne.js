import * as THREE from 'three'
import vertexShader from '../shaders/particle.vert?raw'
import fragmentShader from '../shaders/particle.frag?raw'

const PARTICLE_COUNT = 3000

export class ChapterOne {
  constructor({ scene, sizes }) {
    this.scene = scene
    this.sizes = sizes
    this.mesh = null
    this._build(sizes)
  }

  _build(sizes) {
    const geometry = new THREE.BufferGeometry()

    const positions  = new Float32Array(PARTICLE_COUNT * 3)
    const scales     = new Float32Array(PARTICLE_COUNT)
    const radii      = new Float32Array(PARTICLE_COUNT)
    const phases     = new Float32Array(PARTICLE_COUNT)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3

      const r     = Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)

      positions[i3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = r * Math.cos(phi)

      const radiusNorm = r / 4.0
      scales[i] = (1.0 - radiusNorm * 0.7) * (Math.random() * 1.2 + 0.4)
      radii[i]  = r
      phases[i] = Math.random() * Math.PI * 2
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aScale',   new THREE.BufferAttribute(scales, 1))
    geometry.setAttribute('aRadius',  new THREE.BufferAttribute(radii, 1))
    geometry.setAttribute('aPhase',   new THREE.BufferAttribute(phases, 1))

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime:           { value: 0 },
        uScrollProgress: { value: 0 },
        uSize:           { value: 30 * sizes.pixelRatio },
      },
      transparent: true,
      depthWrite:  false,
      blending:    THREE.AdditiveBlending,
    })

    this.mesh = new THREE.Points(geometry, material)
    this.scene.add(this.mesh)
  }

  tick({ elapsed, scroll }) {
    const mat = this.mesh.material

    mat.uniforms.uTime.value = elapsed

    // normalize scroll progress to [0, 0.25] window for chapter one
    const progress = Math.min(scroll.progress / 0.25, 1.0)
    mat.uniforms.uScrollProgress.value = progress

    // rotation eases in as chapter emerges
    this.mesh.rotation.y = elapsed * 0.05 + progress * 0.3
  }

  destroy() {
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
    this.scene.remove(this.mesh)
  }
}
