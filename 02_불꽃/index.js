import CanvasOption from "./js/CanvasOption.js"
import Particle from "./js/Particles.js"
import Tail from "./js/Tail.js"
import { hypotenuse, randomNumBetween } from "./js/utils.js"
import Spark from "./js/Spark.js"

class Canvas extends CanvasOption {
    constructor() {
        super()

        this.Tails = []
        this.Particles = []
        this.Sparks = []

        // 폭죽이 터질 때 배경이 밝아짐 (위 배열들의 길이를 활용)
    }

    init() {
        this.canvasWidth = innerWidth
        this.canvasHeight = innerHeight
        this.canvas.width = this.canvasWidth * this.dpr
        this.canvas.height = this.canvasHeight * this.dpr
        this.ctx.scale(this.dpr, this.dpr)

        this.canvas.style.width = this.canvasWidth + 'px'
        this.canvas.style.height = this.canvasHeight + 'px'

        this.createParticles()
    }
    createTails() {
        const x = randomNumBetween(this.canvasWidth * 0.2 , this.canvasWidth * 0.8) // 화면밖 안보임 방지
        const vy = this.canvasHeight * randomNumBetween(0.01, 0.015) * -1
        // const color = '255, 255, 255'
        const colorDeg = randomNumBetween(0, 360)
        this.Tails.push(new Tail(x, vy, colorDeg))
    }
    createParticles(x, y, colorDeg) {
        const PARTICLE_NUM = 400
        // const x = randomNumBetween(0, this.canvasWidth) // 인자로 넘김
        // const y = randomNumBetween(0, this.canvasHeight) // 인자로 넘김
        for (let i=0; i<PARTICLE_NUM; i++) {
            // const vx = randomNumBetween(-5, 5)
            // const vy = randomNumBetween(-5, 5)
            // 원모양으로 퍼지도록 sin, cos, tan
            const r = randomNumBetween(2, 100) * hypotenuse(innerWidth, innerHeight) * 0.0001 // +반응형크기
            const angle = Math.PI / 180 * randomNumBetween(0, 360)

            const vx = r * Math.cos(angle)
            const vy = r * Math.sin(angle)
            const opacity = randomNumBetween(0.6, 0.9)
            const _colorDeg = randomNumBetween(-29, 20) + colorDeg
            this.Particles.push(new Particle(x,y, vx, vy, opacity, _colorDeg))
        }
    }
    render() {
        let now, delta
        let then = Date.now()

        const frame = () => {
            requestAnimationFrame(frame)
            now = Date.now()
            delta = now - then
            if(delta < this.interval) return
            this.ctx.fillStyle = this.bgColor + '60' // #00000010
            this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight)

            // 배경 밝히기
            this.ctx.fillStyle = `rgba(255,255,255, ${this.Particles.length / 100000})`
            this.ctx.fillRect(0,0, this.canvasWidth, this.canvasHeight)
            
            // test
            // this.ctx.fillRect(100, 100, 200, 200)

            // 꼬리 그리기 - 한번만 실행
            if(Math.random() < 0.03) this.createTails()
            this.Tails.forEach((tail, index) => {
                tail.update()
                tail.draw()

                for(let i=0; i<Math.round(-tail.vy * 0.5); i++) {
                    const vx = randomNumBetween(-5, 5) * 0.05
                    const vy = randomNumBetween(-5, 5) * 0.05
                    const opacity = Math.min(-tail.vy, 0.5)
                    this.Sparks.push(new Spark(tail.x, tail.y, vx, vy, opacity, tail.colorDeg))
                }
                
                if(tail.vy > -0.7) {
                    this.Tails.splice(index, 1)
                    this.createParticles(tail.x, tail.y, tail.colorDeg)
                }
            })
            
            this.Particles.forEach((particle, index) => {
                particle.update()
                particle.draw()

                if(Math.random() < 0.1) {
                    this.Sparks.push(new Spark(particle.x, particle.y, 0, 0, 0.3, 45))
                }

                // 파티클 삭제
                if(particle.opacity < 0) this.Particles.splice(index, 1)
            })

            this.Sparks.forEach((spark, index) => {
                spark.update()
                spark.draw()
                if(spark.opacity < 0) this.Sparks.splice(index, 1)
            })

            then = now - (delta % this.interval)
        }
        requestAnimationFrame(frame)
    
    }
}

const canvas = new Canvas()

window.addEventListener('load', () => {
    canvas.init()
    canvas.render()
})

window.addEventListener('resize', () => {
    canvas.init()
})