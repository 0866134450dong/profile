/**
 * 3D Shapes Animation Module
 * Creates floating 3D geometric shapes for the intro
 */

const Shapes3D = (function() {
  let shapesContainer;
  let shapes = [];
  let animationId = null;
  let isRunning = false;
  let config = {};

  /**
   * Initialize 3D shapes
   * @param {Object} options
   */
  function init(options = {}) {
    config = {
      ...introConfig?.shapes,
      ...options
    };

    shapesContainer = document.querySelector('.intro-shapes');

    if (!shapesContainer) {
      console.warn('Shapes3D: Container not found');
      return;
    }

    // Check if shapes should be enabled
    if (!DeviceDetection.shouldEnableShapes()) {
      shapesContainer.style.display = 'none';
      if (introConfig?.debug?.enabled) {
        console.log('Shapes3D: Disabled for this device');
      }
      return;
    }

    // Get shape elements
    shapes = Array.from(shapesContainer.querySelectorAll('.shape-3d'));

    // Apply initial positions from config
    applyPositions();

    if (introConfig?.debug?.enabled) {
      console.log(`Shapes3D initialized with ${shapes.length} shapes`);
    }
  }

  /**
   * Apply positions from config to shapes
   */
  function applyPositions() {
    const configItems = config.items || [];

    shapes.forEach((shape, index) => {
      const shapeConfig = configItems[index];
      if (!shapeConfig) return;

      // Apply position
      if (shapeConfig.position) {
        shape.style.left = shapeConfig.position.x;
        shape.style.top = shapeConfig.position.y;
      }

      // Apply size
      if (shapeConfig.size) {
        shape.style.width = `${shapeConfig.size}px`;
        shape.style.height = `${shapeConfig.size}px`;
      }

      // Apply color
      if (shapeConfig.color) {
        applyColorToShape(shape, shapeConfig.color);
      }
    });
  }

  /**
   * Apply color to a shape
   * @param {HTMLElement} shape
   * @param {string} color
   */
  function applyColorToShape(shape, color) {
    const shapeType = shape.dataset.shape;

    switch (shapeType) {
      case 'cube':
        const cubeFaces = shape.querySelectorAll('.cube-face');
        cubeFaces.forEach(face => {
          face.style.background = `linear-gradient(135deg, ${hexToRgba(color, 0.3)}, ${hexToRgba(color, 0.1)})`;
          face.style.borderColor = hexToRgba(color, 0.5);
          face.style.boxShadow = `0 0 20px ${hexToRgba(color, 0.3)}, inset 0 0 20px ${hexToRgba(color, 0.1)}`;
        });
        break;

      case 'sphere':
        shape.style.background = `radial-gradient(circle at 30% 30%, 
          ${hexToRgba(color, 0.8)}, 
          ${hexToRgba(color, 0.4)} 50%, 
          ${hexToRgba(color, 0.1)})`;
        shape.style.boxShadow = `
          0 0 30px ${hexToRgba(color, 0.5)},
          0 0 60px ${hexToRgba(color, 0.3)},
          inset -10px -10px 20px rgba(0, 0, 0, 0.3),
          inset 5px 5px 10px rgba(255, 255, 255, 0.1)`;
        break;

      case 'pyramid':
        const pyramidFaces = shape.querySelectorAll('.pyramid-face');
        pyramidFaces.forEach(face => {
          face.style.borderBottomColor = hexToRgba(color, 0.4);
          face.style.filter = `drop-shadow(0 0 10px ${hexToRgba(color, 0.5)})`;
        });
        break;
    }
  }

  /**
   * Convert hex color to rgba
   * @param {string} hex
   * @param {number} alpha
   * @returns {string}
   */
  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  /**
   * Start shape animations
   */
  function start() {
    if (isRunning || shapes.length === 0) return;
    isRunning = true;

    // CSS animations are already running via CSS
    // This method can be used for additional JS-based animations

    if (introConfig?.debug?.enabled) {
      console.log('Shapes3D animations started');
    }
  }

  /**
   * Stop shape animations
   */
  function stop() {
    isRunning = false;
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  /**
   * Disperse shapes outward (end animation)
   * @returns {Promise}
   */
  function disperse() {
    return new Promise(resolve => {
      if (!config.disperseOnEnd || shapes.length === 0) {
        resolve();
        return;
      }

      shapes.forEach((shape, index) => {
        // Add disperse class with stagger
        setTimeout(() => {
          shape.classList.add('disperse');
        }, index * 100);
      });

      // Resolve after all shapes have dispersed
      const duration = config.disperseDuration || 1000;
      setTimeout(resolve, duration + shapes.length * 100);
    });
  }

  /**
   * Converge shapes to center
   * @returns {Promise}
   */
  function converge() {
    return new Promise(resolve => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      shapes.forEach((shape, index) => {
        shape.style.transition = 'all 1s ease-in-out';
        shape.style.left = `${centerX}px`;
        shape.style.top = `${centerY}px`;
        shape.style.transform = 'scale(0)';
        shape.style.opacity = '0';
      });

      setTimeout(resolve, 1000);
    });
  }

  /**
   * Set visibility of shapes
   * @param {boolean} visible
   */
  function setVisible(visible) {
    if (shapesContainer) {
      shapesContainer.style.opacity = visible ? '1' : '0';
      shapesContainer.style.transition = 'opacity 0.5s ease';
    }
  }

  /**
   * Add glow pulse effect to all shapes
   */
  function pulseGlow() {
    shapes.forEach(shape => {
      shape.classList.add('glow-pulse');
    });
  }

  /**
   * Check if shapes are within viewport bounds
   * @returns {boolean}
   */
  function areShapesInBounds() {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    return shapes.every(shape => {
      const rect = shape.getBoundingClientRect();
      return rect.left >= -rect.width &&
             rect.right <= viewportWidth + rect.width &&
             rect.top >= -rect.height &&
             rect.bottom <= viewportHeight + rect.height;
    });
  }

  /**
   * Get shape count
   * @returns {number}
   */
  function getShapeCount() {
    return shapes.length;
  }

  /**
   * Destroy and cleanup
   */
  function destroy() {
    stop();
    shapes = [];
    shapesContainer = null;
  }

  // Public API
  return {
    init,
    start,
    stop,
    disperse,
    converge,
    setVisible,
    pulseGlow,
    areShapesInBounds,
    getShapeCount,
    destroy
  };
})();
