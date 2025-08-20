import CanvasOption from "./CanvasOption.js"

export default class Particle extends CanvasOption {
    constructor(x,y, vx, vy, opacity, colorDeg) {
        super()
        this.x = x
        this.y = y
        this.vx = vx
        this.vy = vy
        this.opacity = opacity
        this.gravity = 0.12
        this.friction = 0.93
        this.colorDeg = colorDeg
    }
    update() {
        this.vy += this.gravity
        this.vx *= this.friction
        this.vy *= this.friction
        // this.y += 1
        // 한 점에서 퍼지기
        this.x += this.vx
        this.y += this.vy

        // 투명하게 사라지기 + cpu에서 없애기(배열에서 삭제)
        this.opacity -= 0.01  // 모두 같은 시간에 사라짐 this.opacity도 random값으로 넘김
    }
    draw() {
        // 원그리기 시작
        // this.ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`
        this.ctx.fillStyle = `hsla(${this.colorDeg}, 100%, 65%, ${this.opacity})`
        this.ctx.beginPath()
        this.ctx.arc(this.x, this.y, 2, 0, Math.PI * 2)
        this.ctx.fill()
        this.ctx.closePath()
        // 원그리기 끝
    }
}