import Particle from "./js/Particle.js"

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const dpr = window.devicePixelRatio
let canvasWidth = innerWidth
let canvasHeight = innerHeight

const interval = 1000 / 60 // 1 초마다 실행

const Particles = []

function init() {
    canvasWidth = innerWidth
    canvasHeight = innerHeight
    // 선명도
    canvas.style.width = canvasWidth + 'px'
    canvas.style.height = canvasHeight + 'px'
    canvas.width = canvasWidth * dpr
    canvas.height = canvasHeight * dpr
    ctx.scale(dpr, dpr)
}

function createRing() {
    const PARTICLE_NUM = 500
    for(let i=0; i<PARTICLE_NUM; i++) {
        Particles.push(new Particle())
    }
}

function render() {
    // fps 적용
    let now, delta
    let then = Date.now()

    const frame = () => {
        requestAnimationFrame(frame) // 재귀로 매 프레임 실행
            now = Date.now()
            delta = now - then
            if(delta < interval) return
            ctx.clearRect(0,0, canvasWidth, canvasHeight)


            // forEach는 깜빡거리는 사이드이펙트가 생김(배열직접수정) -> for문을 거꾸로 순회시키는 방법으로 사이드이펙트 제거 
            // Particles.forEach((particle, index) => { 
            //     particle.update()
            //     particle.draw(ctx)

            //     if(particle.opacity < 0) Particles.slice(index, 1)
            // })

            for (let i=Particles.length -1; i>=0; i--) {
                Particles[i].update()
                Particles[i].draw(ctx)

                if(Particles[i].opacity < 0) Particles.slice(i, 1)
            }

            then = now - (delta % interval)
    }

    requestAnimationFrame(frame)
}


window.addEventListener('load', () => {
    init()
    render()
})

window.addEventListener('click', () => {
    const texts = document.querySelectorAll('span')
    const countDownOption =  {opacity:1, scale:1, duration:0.4, ease: 'Power4.easeOut'}
    gsap.fromTo(texts[0], {opacity:0, scale:5}, {...countDownOption})
    gsap.fromTo(texts[1], {opacity:0, scale:5}, {...countDownOption, delay:1, onStart: ()=> texts[0]. style.opacity = 0})
    gsap.fromTo(texts[2], {opacity:0, scale:5}, {...countDownOption, delay:2, onStart: ()=> texts[1]. style.opacity = 0})
    gsap.fromTo(texts[3], {opacity:0, scale:5}, {...countDownOption, delay:3, onStart: ()=> {
        texts[2]. style.opacity = 0
        createRing()
    }})

})