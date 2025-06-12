const canvas = document.querySelector('canvas');

const ctx = canvas.getContext('2d')
const dpr = window.devicePixelRatio;

const canavsWidth = innerWidth;
const canvasHeight = innerHeight;

canvas.style.width = canavsWidth + 'px'
canvas.style.height = canavsWidth + 'px'

canvas.width = canavsWidth
canvas.height = canavsWidth

//ctx.scale(dpr, dpr)

// 사각형 그리기
// ctx.fillRect(10, 10, 50, 50)



// 파티클 만들기 => class로 관리하기
class Particle {
    constructor(x, y, radius, vy) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.vy = vy
    }
    // 떨어지는 속도 랜덤하게 
    update() {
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


// const x = 100;
// const y = 100;
// const radius = 50;
// const particle = new Particle(x, y, radius);
// 여러개 원 만들기
const TOTAL = 10;
const randomNumBetween = (min, max) => {
    return Math.random() * (max - min + 1) + min
}
let particles = []
for (let i = 0; i < TOTAL; i++) {
    const x = randomNumBetween(0, canavsWidth)
    const y = randomNumBetween(0, canvasHeight)
    const radius = randomNumBetween(50, 100)
    const vy= randomNumBetween(1,5)
    const particle = new Particle(x, y, radius, vy)
    particles.push(particle)
}
// particle.draw(); // 이동

let interval = 1000 / 60
let now, delta
let then = Date.now();

// 애니메이션
function animate() {
    window.requestAnimationFrame(animate)
    now = Date.now();
    delta = now - then
    
    if(delta < interval) return

    ctx.clearRect(0, 0, canavsWidth, canvasHeight); // 지우고 다시 그리기
    
    // particle.y += 1
    // particle.draw();
    particles.forEach(particle => {
        particle.update()
        particle.draw()

        // 하단에서 사라지면 다시 위에 생기도록
        if(particle.y - particle.radius > canvasHeight) {
            particle.y = -particle.radius
            x = randomNumBetween(0, canavsWidth)
            radius = randomNumBetween(50, 100)
            vy = randomNumBetween(1,5)
        }
    })


    then = now - (delta % interval)
    
    //console.log(1)
}
animate();

















