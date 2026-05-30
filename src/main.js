import * as THREE from 'three'
import { Sizes } from './utils/sizes.js'
import { Renderer } from './core/Renderer.js'
import { Camera } from './core/Camera.js'
import { Scroll } from './core/Scroll.js'
import { ChapterOne } from './chapters/ChapterOne.js'

const canvas = document.getElementById('canvas')

const sizes = new Sizes()
const scene = new THREE.Scene()
const camera = new Camera({ sizes, scene })
const renderer = new Renderer({ canvas, sizes })
const scroll = new Scroll()

const chapterOne = new ChapterOne({ scene, sizes })

const clock = new THREE.Clock()

const tick = (time) => {
  scroll.tick(time)

  const elapsed = clock.getElapsedTime()

  chapterOne.tick({ elapsed, scroll })

  renderer.render(scene, camera)

  requestAnimationFrame(tick)
}

requestAnimationFrame(tick)
