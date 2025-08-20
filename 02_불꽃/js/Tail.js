import CanvasOption from "./CanvasOption.js"
import { randomNumBetween } from "./utils.js"

export default class Tail extends CanvasOption {
    // 꼬리에 들어가는 값은, y값은 아래로 고정되기 때문에 x, vy값만 받아옴
    constructor(x, vy, colorDeg) {
        super()
        this.x = x
        this.y = this.canvasHeight
        this.vy = vy
        this.colorDeg = colorDeg
        this.friction = 0.985

        // 좌우 
        this.angle = randomNumBetween(0, 2)
    }
    update() {
        this.vy *= this.friction
        this.y += this.vy
        this.opacity = -this.vy * 0.1

        // 좌우
        this.angle += 1
        this.x += Math.cos(this.angle) * this.vy * 0.1
    }
    draw() {
        // this.ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`
        this.ctx.fillStyle = `hsla(${this.colorDeg}, 100%, 65%, ${this.opacity})`
        this.ctx.beginPath()
        this.ctx.arc(this.x, this.y, 1, 0, Math.PI * 2)
        this.ctx.fill()
        this.ctx.closePath()
    }
}