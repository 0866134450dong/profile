/**
 * 3D Text Animation Module
 * Creates impressive 3D text effects for the intro
 */

const Text3D = (function() {
  let nameElement, titleElement, container;
  let config = {};
  let isAnimating = false;

  /**
   * Get personal data from localStorage or config
   * @returns {Object}
   */
  function getPersonalData() {
    // Try localStorage first (from admin)
    try {
      const stored = localStorage.getItem('portfolio_personal');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read from localStorage');
    }
    
    // Fallback to portfolioConfig
    if (typeof portfolioConfig !== 'undefined' && portfolioConfig.personal) {
      return portfolioConfig.personal;
    }
    
    // Default fallback
    return {
      name: 'Your Name',
      title: 'Full-Stack Developer'
    };
  }

  /**
   * Initialize 3D text
   * @param {Object} options
   */
  function init(options = {}) {
    // Get personal data
    const personalData = getPersonalData();
    
    config = {
      ...introConfig?.text3d,
      ...options,
      name: personalData.name || 'Your Name',
      title: personalData.title || 'Full-Stack Developer'
    };

    // Get DOM elements
    container = document.querySelector('.intro-text-container');
    nameElement = document.querySelector('.intro-name');
    titleElement = document.querySelector('.intro-title');

    if (!container || !nameElement) {
      console.warn('Text3D: Required elements not found');
      return;
    }

    // Set text content from config
    if (config.name) {
      nameElement.textContent = config.name;
      nameElement.setAttribute('data-text', config.name);
    }

    if (config.title && titleElement) {
      titleElement.textContent = config.title;
    }

    // Apply perspective
    container.style.perspective = `${config.perspective || 1000}px`;

    // Apply material style
    applyMaterial(config.material || 'metallic');

    if (introConfig?.debug?.enabled) {
      console.log('Text3D initialized');
    }
  }

  /**
   * Apply material effect to text
   * @param {string} material - 'metallic', 'glass', or 'neon'
   */
  function applyMaterial(material) {
    if (!nameElement) return;

    // Remove existing material classes
    nameElement.classList.remove('material-metallic', 'material-glass', 'material-neon');

    switch (material) {
      case 'metallic':
        applyMetallicEffect();
        break;
      case 'glass':
        applyGlassEffect();
        break;
      case 'neon':
        applyNeonEffect();
        break;
      default:
        applyMetallicEffect();
    }
  }

  /**
   * Apply metallic material effect
   */
  function applyMetallicEffect() {
    const colors = config.colors || {};
    const primary = colors.primary || '#ffffff';
    const accent = colors.accent || '#a855f7';
    const secondary = colors.secondary || '#3b82f6';

    nameElement.style.background = `linear-gradient(
      135deg,
      ${primary} 0%,
      ${accent} 25%,
      ${primary} 50%,
      ${secondary} 75%,
      ${primary} 100%
    )`;
    nameElement.style.backgroundSize = '200% 200%';
    nameElement.style.webkitBackgroundClip = 'text';
    nameElement.style.webkitTextFillColor = 'transparent';
    nameElement.style.backgroundClip = 'text';
    nameElement.style.animation = 'metallicShine 3s ease-in-out infinite';
  }

  /**
   * Apply glass material effect
   */
  function applyGlassEffect() {
    const accent = config.colors?.accent || '#a855f7';
    
    nameElement.style.background = `linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.9) 0%,
      rgba(255, 255, 255, 0.6) 50%,
      rgba(255, 255, 255, 0.9) 100%
    )`;
    nameElement.style.backgroundSize = '200% 200%';
    nameElement.style.webkitBackgroundClip = 'text';
    nameElement.style.webkitTextFillColor = 'transparent';
    nameElement.style.backgroundClip = 'text';
    nameElement.style.textShadow = `0 0 30px ${accent}`;
    nameElement.style.animation = 'metallicShine 4s ease-in-out infinite';
  }

  /**
   * Apply neon material effect
   */
  function applyNeonEffect() {
    const accent = config.colors?.accent || '#a855f7';
    
    nameElement.style.color = accent;
    nameElement.style.webkitTextFillColor = accent;
    nameElement.style.textShadow = `
      0 0 5px ${accent},
      0 0 10px ${accent},
      0 0 20px ${accent},
      0 0 40px ${accent},
      0 0 80px ${accent}
    `;
    nameElement.style.animation = 'neonPulse 2s ease-in-out infinite';
  }

  /**
   * Start the reveal animation
   */
  function startReveal() {
    if (isAnimating) return;
    isAnimating = true;

    const textWrapper = document.querySelector('.intro-text-3d');
    if (textWrapper) {
      textWrapper.style.animationPlayState = 'running';
    }

    // Trigger title animation after name
    if (titleElement) {
      titleElement.style.animationPlayState = 'running';
    }
  }

  /**
   * Apply 3D rotation effect
   * @param {number} rotateX - X-axis rotation in degrees
   * @param {number} rotateY - Y-axis rotation in degrees
   * @param {number} rotateZ - Z-axis rotation in degrees
   */
  function rotate(rotateX = 0, rotateY = 0, rotateZ = 0) {
    if (!nameElement) return;

    nameElement.style.transform = `
      perspective(${config.perspective || 1000}px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      rotateZ(${rotateZ}deg)
    `;
  }

  /**
   * Animate rotation over time
   * @param {Object} options
   */
  function animateRotation(options = {}) {
    const duration = options.duration || 2000;
    const fromX = options.fromX || -90;
    const toX = options.toX || 0;
    const fromY = options.fromY || 0;
    const toY = options.toY || 0;
    const easing = options.easing || 'easeOutBack';

    const startTime = performance.now();

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = applyEasing(progress, easing);

      const currentX = fromX + (toX - fromX) * easedProgress;
      const currentY = fromY + (toY - fromY) * easedProgress;

      rotate(currentX, currentY, 0);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }

  /**
   * Apply easing function
   * @param {number} t - Progress (0-1)
   * @param {string} type - Easing type
   * @returns {number}
   */
  function applyEasing(t, type) {
    switch (type) {
      case 'easeOutBack':
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      case 'easeOutElastic':
        const c4 = (2 * Math.PI) / 3;
        return t === 0 ? 0 : t === 1 ? 1 :
          Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
      case 'easeOutCubic':
        return 1 - Math.pow(1 - t, 3);
      case 'easeInOutQuad':
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      default:
        return t;
    }
  }

  /**
   * Fade out text
   * @param {number} duration - Duration in ms
   * @returns {Promise}
   */
  function fadeOut(duration = 500) {
    return new Promise(resolve => {
      if (!container) {
        resolve();
        return;
      }

      container.style.transition = `opacity ${duration}ms ease`;
      container.style.opacity = '0';

      setTimeout(resolve, duration);
    });
  }

  /**
   * Update text content
   * @param {string} name
   * @param {string} title
   */
  function updateText(name, title) {
    if (nameElement && name) {
      nameElement.textContent = name;
      nameElement.setAttribute('data-text', name);
    }
    if (titleElement && title) {
      titleElement.textContent = title;
    }
  }

  /**
   * Destroy and cleanup
   */
  function destroy() {
    isAnimating = false;
    container = null;
    nameElement = null;
    titleElement = null;
  }

  // Public API
  return {
    init,
    applyMaterial,
    startReveal,
    rotate,
    animateRotation,
    fadeOut,
    updateText,
    destroy
  };
})();
