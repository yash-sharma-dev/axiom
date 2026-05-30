export class Sizes {
  constructor() {
    this.width = window.innerWidth
    this.height = window.innerHeight
    this.pixelRatio = Math.min(window.devicePixelRatio, 2)
    this.aspect = this.width / this.height

    this._callbacks = []

    window.addEventListener('resize', () => {
      this.width = window.innerWidth
      this.height = window.innerHeight
      this.pixelRatio = Math.min(window.devicePixelRatio, 2)
      this.aspect = this.width / this.height
      this._callbacks.forEach(cb => cb(this))
    })
  }

  onResize(cb) {
    this._callbacks.push(cb)
  }
}
