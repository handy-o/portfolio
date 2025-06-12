const canvas = document.querySelector('canvas');

const ctx = canvas.getContext('2d')
const dpr = window.devicePixelRatio;
let canvasWidth;
let canvasHeight;
let particles

function init() {
    canvasWidth = innerWidth;
    canvasHeight = innerHeight;

    canvas.style.width = canvasWidth + 'px'
    canvas.style.height = canvasHeight + 'px'

    canvas.width = canvasWidth * dpr
    canvas.height = canvasHeight * dpr
    ctx.scale(dpr, dpr)

    const TOTAL = canvasWidth / 100; 
    particles = []
    for (let i = 0; i < TOTAL; i++) {
        const x = randomNumBetween(0, canvasWidth)
        const y = randomNumBetween(0, canvasHeight)
        const radius = randomNumBetween(50, 100)
        const vy = randomNumBetween(1, 5)
        const particle = new Particle(x, y, radius, vy)
        particles.push(particle)
    }   
}

//dot-gui
const feGaussianBlur = document.querySelector('feGaussianBlur')
const feColorMatrix = document.querySelector('feColorMatrix')
const controls = new function() {
    this.blurValue = 40
    this.alphaChannel = 100
    this.alphaOffset = -23
    this.acc = 1.03
}
let gui = new dat.GUI() // 상단에 패널 생김

const f1 = gui.addFolder('Gooey Effect')
f1.open()
f1.add(controls, 'blurValue', 0, 100).onChange(value =>{
    feGaussianBlur.setAttribute('stdDeviation', value)
}) // 4가지 인자 1.함수 2.함수안변수이름스트링 3.테스트해볼 최소값 4.최대값
f1.add(controls, 'alphaChannel', 1, 200).onChange(value =>{
    feColorMatrix.setAttribute('values', `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${value} ${controls.alphaOffset}`)
})
f1.add(controls, 'alphaOffset', -40, 40).onChange(value => {
    feColorMatrix.setAttribute('values', `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${controls.alphaChannel} ${value}`)
})
f1.add(controls, 'acc', 1, 1.5, 0.01).onChange(value =>{ // 1.함수 2.string 3.최소 4.최대 5.스텝(얼마만큼씩변화를줄지)
    particles.forEach(particle => particle.acc = value)
})

const f2 = gui.addFolder('Particle Property')


// 파티클 만들기 => class로 관리하기
class Particle {
    constructor(x, y, radius, vy) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.vy = vy
        this.acc = 1.03
    }
    // 떨어지는 속도 랜덤하게 
    update() {
        this.vy *= this.acc
        this.y += this.vy
    }
    draw() {
        // 원그리기
        ctx.beginPath(); // 원 그리기 시작할 때 필요
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI / 180 * 360) // 라디안 단위여서 1도는 Math.PI/180과 같다. 1*360
        ctx.fillStyle = 'red'
        ctx.fill()
        ctx.closePath(); // 원 그리기 끝날 때 필요
    }
}

// 여러개 원 만들기
const randomNumBetween = (min, max) => {
    return Math.random() * (max - min + 1) + min
}

let interval = 1000 / 60
let now, delta
let then = Date.now();

// 애니메이션
function animate() {
    window.requestAnimationFrame(animate)
    now = Date.now();
    delta = now - then
    
    if(delta < interval) return

    ctx.clearRect(0, 0, canvasWidth, canvasHeight); // 지우고 다시 그리기

    particles.forEach(particle => {
        particle.update()
        particle.draw()

        // 하단에서 사라지면 다시 위에 생기도록
        if(particle.y - particle.radius > canvasHeight) {
            particle.y = -particle.radius
            particle.x = randomNumBetween(0, canvasWidth)
            particle.radius = randomNumBetween(50, 100)
            particle.vy = randomNumBetween(1, 5)
        }
    })

    then = now - (delta % interval)
}
window.addEventListener('load', () => {
    init()
    animate()
})

window.addEventListener('resize', () => { 
    init()
})

















