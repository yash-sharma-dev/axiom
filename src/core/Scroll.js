import Lenis from '@studio-freight/lenis'

export class Scroll {
  constructor() {
    this.y = 0

    this.lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    this.lenis.on('scroll', ({ scroll }) => {
      this.y = scroll
    })
  }

  get progress() {
    const max = document.body.scrollHeight - window.innerHeight
    return max > 0 ? this.y / max : 0
  }

  tick(time) {
    this.lenis.raf(time)
  }

  destroy() {
    this.lenis.destroy()
  }
}
