/**
 * Intro Particle System
 * Creates beautiful particle effects for the intro animation
 */

const IntroParticles = (function() {
  let canvas, ctx;
  let particles = [];
  let animationId = null;
  let isRunning = false;
  let mousePos = { x: null, y: null };
  let centerPoint = { x: 0, y: 0 };
  let config = {};

  /**
   * Particle class
   */
  class Particle {
    constructor(options = {}) {
      this.reset(options);
    }

    reset(options = {}) {
      const sizeRange = config.sizeRange || [2, 6];
      const opacityRange = config.opacityRange || [0.3, 1];
      const speedRange = config.speedRange || [0.5, 2];
      const colors = config.colors || ['#a855f7', '#3b82f6', '#06b6d4', '#ec4899'];

      // Position
      if (config.mode === 'convergence') {
        // Start from random edges
        const edge = Math.floor(Math.random() * 4);
        switch (edge) {
          case 0: // Top
            this.x = Math.random() * canvas.width;
            this.y = -50;
            break;
          case 1: // Right
            this.x = canvas.width + 50;
            this.y = Math.random() * canvas.height;
            break;
          case 2: // Bottom
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 50;
            break;
          case 3: // Left
            this.x = -50;
            this.y = Math.random() * canvas.height;
            break;
        }
      } else if (config.mode === 'explosion') {
        // Start from center
        this.x = centerPoint.x;
        this.y = centerPoint.y;
      } else {
        // Random position for swirl
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
      }

      // Size and opacity with variation
      this.size = this.randomInRange(sizeRange[0], sizeRange[1]);
      this.baseOpacity = this.randomInRange(opacityRange[0], opacityRange[1]);
      this.opacity = this.baseOpacity;

      // Color
      this.color = colors[Math.floor(Math.random() * colors.length)];

      // Velocity
      const speed = this.randomInRange(speedRange[0], speedRange[1]);
      if (config.mode === 'convergence') {
        // Move towards center
        const angle = Math.atan2(centerPoint.y - this.y, centerPoint.x - this.x);
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
      } else if (config.mode === 'explosion') {
        // Move outward from center
        const angle = Math.random() * Math.PI * 2;
        this.vx = Math.cos(angle) * speed * 2;
        this.vy = Math.sin(angle) * speed * 2;
      } else {
        // Random direction for swirl
        const angle = Math.random() * Math.PI * 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
      }

      // Physics
      this.acceleration = config.acceleration || 0.98;
      this.friction = config.friction || 0.99;

      // Life
      this.life = 1;
      this.decay = 0.001 + Math.random() * 0.002;

      return this;
    }

    randomInRange(min, max) {
      return min + Math.random() * (max - min);
    }

    update() {
      // Apply friction
      this.vx *= this.friction;
      this.vy *= this.friction;

      // Update position
      this.x += this.vx;
      this.y += this.vy;

      // Mode-specific behavior
      if (config.mode === 'convergence') {
        // Accelerate towards center
        const dx = centerPoint.x - this.x;
        const dy = centerPoint.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 5) {
          this.vx += (dx / dist) * 0.05;
          this.vy += (dy / dist) * 0.05;
        }

        // Fade in as approaching center
        this.opacity = Math.min(this.baseOpacity, this.baseOpacity * (1 - dist / 500));
      } else if (config.mode === 'swirl') {
        // Add swirl motion
        const dx = centerPoint.x - this.x;
        const dy = centerPoint.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Perpendicular force for swirl
        this.vx += dy / dist * 0.02;
        this.vy -= dx / dist * 0.02;
        
        // Slight pull towards center
        this.vx += dx / dist * 0.01;
        this.vy += dy / dist * 0.01;
      }

      // Mouse interaction
      if (config.mouseInteraction && mousePos.x !== null) {
        const dx = mousePos.x - this.x;
        const dy = mousePos.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const mouseRadius = config.mouseRadius || 100;

        if (dist < mouseRadius) {
          const force = (mouseRadius - dist) / mouseRadius;
          this.vx -= (dx / dist) * force * 0.5;
          this.vy -= (dy / dist) * force * 0.5;
        }
      }

      // Update life
      this.life -= this.decay;

      // Reset if dead or out of bounds
      if (this.life <= 0 || this.isOutOfBounds()) {
        this.reset();
      }
    }

    isOutOfBounds() {
      const margin = 100;
      return this.x < -margin || 
             this.x > canvas.width + margin || 
             this.y < -margin || 
             this.y > canvas.height + margin;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.hexToRgba(this.color, this.opacity * this.life);
      ctx.fill();

      // Add glow effect
      ctx.shadowBlur = this.size * 2;
      ctx.shadowColor = this.color;
    }

    hexToRgba(hex, alpha) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }


  /**
   * Initialize particle system
   * @param {HTMLCanvasElement} canvasElement
   * @param {Object} options
   */
  function init(canvasElement, options = {}) {
    canvas = canvasElement;
    ctx = canvas.getContext('2d');
    
    // Merge config
    config = {
      ...introConfig?.particles,
      ...options
    };

    // Set canvas size
    resizeCanvas();

    // Set center point
    centerPoint = {
      x: canvas.width / 2,
      y: canvas.height / 2
    };

    // Get recommended particle count based on device
    const particleCount = DeviceDetection.getRecommendedParticleCount();

    // Create particles
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Add event listeners
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    if (introConfig?.debug?.enabled) {
      console.log(`IntroParticles initialized with ${particleCount} particles`);
    }
  }

  /**
   * Resize canvas to match window
   */
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.scale(dpr, dpr);

    // Update center point
    centerPoint = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    };
  }

  /**
   * Handle mouse movement
   */
  function handleMouseMove(e) {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
  }

  /**
   * Handle mouse leave
   */
  function handleMouseLeave() {
    mousePos.x = null;
    mousePos.y = null;
  }

  /**
   * Draw connections between nearby particles
   */
  function drawConnections() {
    const connectDistance = config.connectDistance || 0;
    if (connectDistance <= 0) return;

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectDistance) {
          const opacity = (1 - dist / connectDistance) * 0.2;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  /**
   * Animation loop
   */
  function animate() {
    if (!isRunning) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Reset shadow for performance
    ctx.shadowBlur = 0;

    // Draw connections first (behind particles)
    drawConnections();

    // Update and draw particles
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });

    animationId = requestAnimationFrame(animate);
  }

  /**
   * Start animation
   */
  function start() {
    if (isRunning) return;
    isRunning = true;
    animate();
  }

  /**
   * Stop animation
   */
  function stop() {
    isRunning = false;
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  /**
   * Transition particles to hero section particle system
   */
  function transitionToHero() {
    // Fade out particles
    particles.forEach(particle => {
      particle.decay = 0.02; // Faster decay
    });

    // Stop after transition
    setTimeout(() => {
      stop();
    }, 1000);
  }

  /**
   * Set particle mode
   * @param {string} mode - 'explosion', 'convergence', or 'swirl'
   */
  function setMode(mode) {
    config.mode = mode;
    // Reset particles with new mode
    particles.forEach(particle => particle.reset());
  }

  /**
   * Get current particle count
   * @returns {number}
   */
  function getParticleCount() {
    return particles.length;
  }

  /**
   * Check if particles have varying properties
   * @returns {Object} - Statistics about particle variation
   */
  function getParticleStats() {
    if (particles.length === 0) return null;

    const sizes = particles.map(p => p.size);
    const opacities = particles.map(p => p.baseOpacity);

    return {
      count: particles.length,
      sizeMin: Math.min(...sizes),
      sizeMax: Math.max(...sizes),
      sizeVariation: Math.max(...sizes) - Math.min(...sizes),
      opacityMin: Math.min(...opacities),
      opacityMax: Math.max(...opacities),
      opacityVariation: Math.max(...opacities) - Math.min(...opacities)
    };
  }

  /**
   * Destroy particle system
   */
  function destroy() {
    stop();
    window.removeEventListener('resize', resizeCanvas);
    if (canvas) {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    }
    particles = [];
    canvas = null;
    ctx = null;
  }

  // Public API
  return {
    init,
    start,
    stop,
    transitionToHero,
    setMode,
    getParticleCount,
    getParticleStats,
    destroy
  };
})();
