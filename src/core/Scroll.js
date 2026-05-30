import Lenis from '@studio-freight/lenis'

export class Scroll {
  constructor() {
    this.progress = 0
    this.y = 0

    this.lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    this.lenis.on('scroll', ({ scroll, progress }) => {
      this.y = scroll
      this.progress = progress
    })
  }

  tick(time) {
    this.lenis.raf(time)
  }

  destroy() {
    this.lenis.destroy()
  }
}
