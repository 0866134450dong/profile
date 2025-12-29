/* ============================================
   3D Tilt Effect Module
   Mouse-following tilt effect for cards
   ============================================ */

/**
 * Calculate tilt rotation values based on cursor position
 * @param {number} cursorX - Cursor X position relative to element
 * @param {number} cursorY - Cursor Y position relative to element
 * @param {number} elementWidth - Element width
 * @param {number} elementHeight - Element height
 * @param {number} maxTilt - Maximum tilt angle in degrees
 * @returns {Object} - { rotateX, rotateY } rotation values
 */
function calculateTilt(cursorX, cursorY, elementWidth, elementHeight, maxTilt = 15) {
  // Calculate center of element
  const centerX = elementWidth / 2;
  const centerY = elementHeight / 2;
  
  // Calculate offset from center (-1 to 1)
  const offsetX = (cursorX - centerX) / centerX;
  const offsetY = (cursorY - centerY) / centerY;
  
  // Calculate rotation (inverted for natural feel)
  // rotateX: positive = tilt top away, negative = tilt top toward
  // rotateY: positive = tilt right side away, negative = tilt right side toward
  const rotateX = -offsetY * maxTilt;
  const rotateY = offsetX * maxTilt;
  
  // Clamp values to max tilt
  return {
    rotateX: Math.max(-maxTilt, Math.min(maxTilt, rotateX)),
    rotateY: Math.max(-maxTilt, Math.min(maxTilt, rotateY))
  };
}

/**
 * TiltEffect class for applying 3D tilt to elements
 */
class TiltEffect {
  constructor(element, options = {}) {
    this.element = element;
    this.config = {
      maxTilt: options.maxTilt || 15,
      perspective: options.perspective || 1000,
      scale: options.scale || 1.02,
      speed: options.speed || 400,
      glare: options.glare || false,
      glareMaxOpacity: options.glareMaxOpacity || 0.3,
      reset: options.reset !== false
    };
    
    this.isActive = true;
    this.init();
  }
  
  init() {
    // Check if touch device - disable tilt on touch
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      this.isActive = false;
      return;
    }
    
    // Set initial styles
    this.element.style.transformStyle = 'preserve-3d';
    this.element.style.transition = `transform ${this.config.speed}ms ease-out`;
    
    // Add glare element if enabled
    if (this.config.glare) {
      this.createGlare();
    }
    
    // Bind events
    this.bindEvents();
  }
  
  createGlare() {
    this.glareElement = document.createElement('div');
    this.glareElement.className = 'tilt-glare';
    this.glareElement.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      border-radius: inherit;
      background: linear-gradient(
        135deg,
        rgba(255, 255, 255, ${this.config.glareMaxOpacity}) 0%,
        rgba(255, 255, 255, 0) 60%
      );
      opacity: 0;
      transition: opacity ${this.config.speed}ms ease-out;
    `;
    this.element.style.position = 'relative';
    this.element.style.overflow = 'hidden';
    this.element.appendChild(this.glareElement);
  }
  
  bindEvents() {
    this.element.addEventListener('mouseenter', () => this.onMouseEnter());
    this.element.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.element.addEventListener('mouseleave', () => this.onMouseLeave());
  }
  
  onMouseEnter() {
    if (!this.isActive) return;
    
    this.element.style.transition = 'none';
    
    if (this.config.scale !== 1) {
      this.element.style.transform = `perspective(${this.config.perspective}px) scale(${this.config.scale})`;
    }
    
    if (this.glareElement) {
      this.glareElement.style.opacity = '1';
    }
  }
  
  onMouseMove(e) {
    if (!this.isActive) return;
    
    const rect = this.element.getBoundingClientRect();
    const cursorX = e.clientX - rect.left;
    const cursorY = e.clientY - rect.top;
    
    const { rotateX, rotateY } = calculateTilt(
      cursorX,
      cursorY,
      rect.width,
      rect.height,
      this.config.maxTilt
    );
    
    this.element.style.transform = `
      perspective(${this.config.perspective}px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(${this.config.scale})
    `;
    
    // Update glare position
    if (this.glareElement) {
      const glareX = (cursorX / rect.width) * 100;
      const glareY = (cursorY / rect.height) * 100;
      this.glareElement.style.background = `
        radial-gradient(
          circle at ${glareX}% ${glareY}%,
          rgba(255, 255, 255, ${this.config.glareMaxOpacity}) 0%,
          rgba(255, 255, 255, 0) 60%
        )
      `;
    }
  }
  
  onMouseLeave() {
    if (!this.isActive) return;
    
    this.element.style.transition = `transform ${this.config.speed}ms ease-out`;
    
    if (this.config.reset) {
      this.element.style.transform = `
        perspective(${this.config.perspective}px)
        rotateX(0deg)
        rotateY(0deg)
        scale(1)
      `;
    }
    
    if (this.glareElement) {
      this.glareElement.style.opacity = '0';
    }
  }
  
  destroy() {
    this.isActive = false;
    this.element.style.transform = '';
    this.element.style.transition = '';
    
    if (this.glareElement) {
      this.glareElement.remove();
    }
  }
}

/**
 * Initialize tilt effect on all elements with [data-tilt] attribute
 */
function initTiltEffects() {
  const tiltElements = document.querySelectorAll('[data-tilt]');
  
  tiltElements.forEach(element => {
    // Parse options from data attributes
    const options = {
      maxTilt: parseFloat(element.dataset.tiltMax) || 15,
      perspective: parseFloat(element.dataset.tiltPerspective) || 1000,
      scale: parseFloat(element.dataset.tiltScale) || 1.02,
      speed: parseFloat(element.dataset.tiltSpeed) || 400,
      glare: element.dataset.tiltGlare === 'true',
      glareMaxOpacity: parseFloat(element.dataset.tiltGlareMax) || 0.3
    };
    
    new TiltEffect(element, options);
  });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initTiltEffects);

// Export for module usage and testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TiltEffect, calculateTilt, initTiltEffects };
}

// Also expose to window for browser usage
window.TiltEffect = TiltEffect;
window.calculateTilt = calculateTilt;
