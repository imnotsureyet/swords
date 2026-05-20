export function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let particles = [];
  
  // Mouse position
  let mouse = { x: -1000, y: -1000 };
  let scrollY = window.scrollY;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initParticles();
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('scroll', () => {
    const deltaY = window.scrollY - scrollY;
    scrollY = window.scrollY;
    // Parallax effect on scroll
    particles.forEach(p => {
      p.y -= deltaY * p.parallaxFactor;
    });
  });

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * height; // initial random distribution
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 200; // spawn below screen
      this.size = Math.random() * 8 + 2;
      this.speedY = -(Math.random() * 0.5 + 0.1); // float upwards
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.parallaxFactor = Math.random() * 0.4 + 0.1;
      
      // 70% spheres (resin), 30% shards (swords)
      this.type = Math.random() > 0.3 ? 'sphere' : 'shard';
      
      // Color: shades of black/grey/silver
      const shade = Math.floor(Math.random() * 100 + 50);
      this.color = `rgba(${shade}, ${shade}, ${shade}, ${Math.random() * 0.4 + 0.1})`;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;

      // Mouse repulsion
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const repulsionRadius = 150;

      if (distance < repulsionRadius) {
        const force = (repulsionRadius - distance) / repulsionRadius;
        this.x -= (dx / distance) * force * 2;
        this.y -= (dy / distance) * force * 2;
      }

      // Reset if off screen top
      if (this.y < -50) {
        this.reset();
      }
      // Wrap horizontally
      if (this.x < -50) this.x = width + 50;
      if (this.x > width + 50) this.x = -50;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.fillStyle = this.color;

      if (this.type === 'sphere') {
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Add a subtle highlight for a liquid resin feel
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.arc(-this.size/3, -this.size/3, this.size/4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Draw sharp geometric shard
        ctx.beginPath();
        ctx.moveTo(0, -this.size * 2);
        ctx.lineTo(this.size * 0.5, 0);
        ctx.lineTo(0, this.size * 1.5);
        ctx.lineTo(-this.size * 0.5, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function initParticles() {
    particles = [];
    const numParticles = Math.min(window.innerWidth / 15, 100); // responsive count
    for (let i = 0; i < numParticles; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  resize();
  animate();
}
