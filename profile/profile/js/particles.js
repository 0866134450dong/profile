/* ============================================
   Particle Background Effect
   Canvas-based particle system for Hero section
   ============================================ */

class ParticleSystem {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 150 };
    
    // Configuration with defaults
    this.config = {
      particleCount: options.particleCount || 80,
      particleColor: options.particleColor || 'rgba(168, 85, 247, 0.6)',
      lineColor: options.lineColor || 'rgba(168, 85, 247, 0.15)',
      particleRadius: options.particleRadius || { min: 1, max: 3 },
      speed: options.speed || 0.5,
      connectionDistance: options.connectionDistance || 120,
      mouseInteraction: options.mouseInteraction !== false
    };
    
    this.init();
  }
  
  /* Initialize the particle system */
  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate();
  }
  
  /* Set canvas size to match window */
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  /* Create particle objects */
  createParticles() {
    this.particles = [];
    
    for (let i = 0; i < this.config.particleCount; i++) {
      const radius = Math.random() * 
        (this.config.particleRadius.max - this.config.particleRadius.min) + 
        this.config.particleRadius.min;
      
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: radius,
        baseRadius: radius,
        vx: (Math.random() - 0.5) * this.config.speed,
        vy: (Math.random() - 0.5) * this.config.speed,
        opacity: Math.random() * 0.5 + 0.3
      });
    }
  }
  
  /* Bind event listeners */
  bindEvents() {
    // Resize handler with debounce
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.resize();
        this.createParticles();
      }, 200);
    });
    
    // Mouse move handler
    if (this.config.mouseInteraction) {
      window.addEventListener('mousemove', (e) => {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
      });
      
      window.addEventListener('mouseout', () => {
        this.mouse.x = null;
        this.mouse.y = null;
      });
    }
  }
  
  /* Update particle positions */
  update() {
    this.particles.forEach(particle => {
      // Move particle
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Bounce off edges
      if (particle.x < 0 || particle.x > this.canvas.width) {
        particle.vx *= -1;
      }
      if (particle.y < 0 || particle.y > this.canvas.height) {
        particle.vy *= -1;
      }
      
      // Keep within bounds
      particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
      particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
      
      // Mouse interaction - particles move away from cursor
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = particle.x - this.mouse.x;
        const dy = particle.y - this.mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < this.mouse.radius) {
          const force = (this.mouse.radius - distance) / this.mouse.radius;
          const angle = Math.atan2(dy, dx);
          particle.x += Math.cos(angle) * force * 2;
          particle.y += Math.sin(angle) * force * 2;
          
          // Increase size when near mouse
          particle.radius = particle.baseRadius * (1 + force * 0.5);
        } else {
          particle.radius = particle.baseRadius;
        }
      }
    });
  }
  
  /* Draw particles and connections */
  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw connections between nearby particles
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < this.config.connectionDistance) {
          const opacity = 1 - (distance / this.config.connectionDistance);
          this.ctx.beginPath();
          this.ctx.strokeStyle = this.config.lineColor.replace('0.15', (0.15 * opacity).toFixed(2));
          this.ctx.lineWidth = 1;
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
    
    // Draw particles
    this.particles.forEach(particle => {
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = this.config.particleColor.replace('0.6', particle.opacity.toFixed(2));
      this.ctx.fill();
    });
  }
  
  /* Animation loop */
  animate() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.animate());
  }
}

/* Initialize particle system when DOM is ready */
document.addEventListener('DOMContentLoaded', () => {
  // Only initialize if canvas exists and not on touch device
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    // Reduce particles on mobile for performance
    const isMobile = window.innerWidth < 768;
    
    new ParticleSystem('particleCanvas', {
      particleCount: isMobile ? 40 : 80,
      connectionDistance: isMobile ? 80 : 120,
      mouseInteraction: !('ontouchstart' in window)
    });
  }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ParticleSystem;
}
