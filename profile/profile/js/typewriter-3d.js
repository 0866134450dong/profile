/**
 * 3D Typewriter Effect
 * Creates a typing animation that types forward, pauses, deletes backward, and repeats
 */

const Typewriter3D = (function() {
  const text = "👋 Xin chào, tôi là";
  let element = null;
  let currentText = "";
  let isDeleting = false;
  let isPaused = false;
  
  // Timing settings (in ms)
  const TYPING_SPEED = 100;
  const DELETING_SPEED = 60;
  const PAUSE_AFTER_TYPING = 2000;
  const PAUSE_AFTER_DELETING = 500;
  
  function init() {
    element = document.getElementById('typewriterText');
    if (!element) {
      // Retry after a short delay if element not found
      setTimeout(init, 100);
      return;
    }
    
    // Start the animation
    type();
  }
  
  function type() {
    if (!element) return;
    
    if (isPaused) return;
    
    if (!isDeleting) {
      // Typing forward
      if (currentText.length < text.length) {
        currentText = text.substring(0, currentText.length + 1);
        element.textContent = currentText;
        element.classList.add('typing');
        element.classList.remove('deleting', 'paused');
        setTimeout(type, TYPING_SPEED);
      } else {
        // Finished typing, pause then start deleting
        element.classList.remove('typing');
        element.classList.add('paused');
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
          type();
        }, PAUSE_AFTER_TYPING);
      }
    } else {
      // Deleting backward
      if (currentText.length > 0) {
        currentText = text.substring(0, currentText.length - 1);
        element.textContent = currentText;
        element.classList.add('deleting');
        element.classList.remove('typing', 'paused');
        setTimeout(type, DELETING_SPEED);
      } else {
        // Finished deleting, pause then start typing again
        element.classList.remove('deleting');
        element.classList.add('paused');
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = false;
          type();
        }, PAUSE_AFTER_DELETING);
      }
    }
  }
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
  return { init };
})();
