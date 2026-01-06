const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

class Firework {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.particles = [];

    for (let i = 0; i < 80; i++) {
      this.particles.push({
        x: this.x,
        y: this.y,
        angle: Math.random() * 2 * Math.PI,
        speed: Math.random() * 6 + 2,
        alpha: 1,
        color: `hsl(${Math.random() * 360},100%,60%)`
      });
    }
  }

  update() {
    this.particles.forEach(p => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.alpha -= 0.015;
    });
  }

  draw() {
    this.particles.forEach(p => {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
}

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((f, i) => {
    f.update();
    f.draw();
    if (f.particles[0].alpha <= 0) fireworks.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

setInterval(() => {
  fireworks.push(
    new Firework(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.6
    )
  );
}, 800);

animate();
