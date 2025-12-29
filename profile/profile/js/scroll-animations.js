/* ============================================
   Scroll Animations Module
   Intersection Observer based scroll animations
   ============================================ */

/**
 * ScrollAnimations class for handling scroll-triggered animations
 */
class ScrollAnimations {
  constructor(options = {}) {
    this.config = {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px 0px -50px 0px',
      animationClass: options.animationClass || 'animated',
      once: options.once !== false // Only animate once by default
    };
    
    this.observer = null;
    this.init();
  }
  
  /**
   * Initialize the Intersection Observer
   */
  init() {
    // Check for Intersection Observer support
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all elements immediately
      this.showAllElements();
      return;
    }
    
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        threshold: this.config.threshold,
        rootMargin: this.config.rootMargin
      }
    );
    
    this.observeElements();
  }
  
  /**
   * Handle intersection events
   * @param {IntersectionObserverEntry[]} entries
   */
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add animation class
        entry.target.classList.add(this.config.animationClass);
        
        // Trigger skill bar animations if in skills section
        if (entry.target.closest('#skills')) {
          this.animateSkillBars();
        }
        
        // Unobserve if only animating once
        if (this.config.once) {
          this.observer.unobserve(entry.target);
        }
      } else if (!this.config.once) {
        // Remove animation class if not once-only
        entry.target.classList.remove(this.config.animationClass);
      }
    });
  }
  
  /**
   * Start observing all animatable elements
   */
  observeElements() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => this.observer.observe(el));
  }
  
  /**
   * Fallback: show all elements without animation
   */
  showAllElements() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => el.classList.add(this.config.animationClass));
  }
  
  /**
   * Animate skill progress bars
   */
  animateSkillBars() {
    const progressBars = document.querySelectorAll('.skill-progress-bar');
    progressBars.forEach(bar => {
      const progress = bar.dataset.progress || 0;
      // Small delay for visual effect
      setTimeout(() => {
        bar.style.width = `${progress}%`;
      }, 200);
    });
  }
  
  /**
   * Refresh observer (call after dynamic content is added)
   */
  refresh() {
    if (this.observer) {
      this.observeElements();
    }
  }
  
  /**
   * Destroy observer
   */
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}

/**
 * Initialize scroll animations when DOM is ready
 */
let scrollAnimationsInstance = null;

function initScrollAnimations() {
  scrollAnimationsInstance = new ScrollAnimations({
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
  });
  
  // Expose instance to window for other scripts
  window.scrollAnimationsInstance = scrollAnimationsInstance;
  
  return scrollAnimationsInstance;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ScrollAnimations, initScrollAnimations };
}

// Expose to window for browser usage
window.ScrollAnimations = ScrollAnimations;
window.initScrollAnimations = initScrollAnimations;
