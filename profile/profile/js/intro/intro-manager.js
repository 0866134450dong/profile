/**
 * Intro Manager Module
 * Main controller for the 3D intro animation
 */

const IntroManager = (function() {
  let introOverlay, mainContent, skipButton, canvas;
  let config = {};
  let isPlaying = false;
  let isSkipped = false;
  let hasSeenIntro = false;
  let startTime = 0;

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
   * Update intro text from personal data
   */
  function updateIntroText() {
    const personalData = getPersonalData();
    
    // Update name
    const nameEl = document.querySelector('.intro-name');
    if (nameEl && personalData.name) {
      nameEl.textContent = personalData.name;
      nameEl.setAttribute('data-text', personalData.name);
    }
    
    // Update title
    const titleEl = document.querySelector('.intro-title');
    if (titleEl && personalData.title) {
      titleEl.textContent = personalData.title;
    }
  }

  /**
   * Initialize intro manager
   */
  function init() {
    // Get config
    config = {
      timing: introConfig?.timing || {},
      skip: introConfig?.skip || {},
      performance: introConfig?.performance || {}
    };

    // Get DOM elements
    introOverlay = document.getElementById('intro-overlay');
    mainContent = document.getElementById('main-content');
    skipButton = document.getElementById('intro-skip-btn');
    canvas = document.getElementById('intro-canvas');

    if (!introOverlay) {
      console.warn('IntroManager: Intro overlay not found');
      showMainContent();
      return;
    }

    // Update intro text from personal data
    updateIntroText();

    // Check if user has seen intro before
    hasSeenIntro = checkHasSeenIntro();

    // Check for reduced motion preference
    if (config.performance.reducedMotion && DeviceDetection.prefersReducedMotion()) {
      skipIntro();
      return;
    }

    // Check if should use fallback
    if (DeviceDetection.shouldUseFallback()) {
      introOverlay.classList.add('css-fallback');
    }

    // Initialize sub-modules
    initModules();

    // Setup skip functionality
    setupSkip();

    // Start intro
    start();

    if (introConfig?.debug?.enabled) {
      console.log('IntroManager initialized');
      DeviceDetection.logDeviceInfo();
    }
  }

  /**
   * Initialize all sub-modules
   */
  function initModules() {
    // Initialize device detection (already a singleton)
    
    // Initialize progress loader
    ProgressLoader.init();

    // Initialize audio manager
    AudioManager.init();

    // Initialize 3D text
    Text3D.init();

    // Initialize 3D shapes
    Shapes3D.init();

    // Initialize particles (if not using fallback)
    if (!DeviceDetection.shouldUseFallback() && canvas) {
      IntroParticles.init(canvas);
    }
  }

  /**
   * Check if user has seen intro before
   * @returns {boolean}
   */
  function checkHasSeenIntro() {
    const key = config.skip.localStorageKey || 'intro_seen';
    try {
      return localStorage.getItem(key) === 'true';
    } catch (e) {
      return false;
    }
  }

  /**
   * Mark intro as seen
   */
  function markIntroAsSeen() {
    const key = config.skip.localStorageKey || 'intro_seen';
    try {
      localStorage.setItem(key, 'true');
    } catch (e) {
      // localStorage not available
    }
  }

  /**
   * Setup skip functionality
   */
  function setupSkip() {
    if (!config.skip.enabled) return;

    // Show skip button after delay
    const showDelay = config.skip.showDelay || 1000;
    setTimeout(() => {
      if (skipButton && isPlaying) {
        skipButton.classList.add('visible');
        
        // Make prominent for returning visitors
        if (hasSeenIntro && config.skip.prominentForReturning) {
          skipButton.classList.add('prominent');
        }
      }
    }, showDelay);

    // Skip button click
    if (skipButton) {
      skipButton.addEventListener('click', skipIntro);
    }

    // Keyboard shortcut (any key to skip)
    if (config.skip.keyboardShortcut) {
      document.addEventListener('keydown', handleKeyPress);
    }
  }

  /**
   * Handle key press for skip
   * @param {KeyboardEvent} e
   */
  function handleKeyPress(e) {
    // Skip on any key except modifier keys
    if (!e.ctrlKey && !e.altKey && !e.metaKey && isPlaying) {
      skipIntro();
    }
  }

  /**
   * Start the intro animation
   */
  function start() {
    if (isPlaying) return;
    isPlaying = true;
    startTime = performance.now();

    // Hide main content
    if (mainContent) {
      mainContent.classList.add('hidden-during-intro');
    }

    // Start particles
    if (!DeviceDetection.shouldUseFallback()) {
      IntroParticles.start();
    }

    // Start shapes
    Shapes3D.start();

    // Start text animation
    Text3D.startReveal();

    // Load assets and track progress
    const assetsToLoad = getAssetsToLoad();
    
    ProgressLoader.setCallbacks(
      (percent) => {
        // Progress update callback
        if (introConfig?.debug?.enabled) {
          console.log(`Loading: ${percent}%`);
        }
      },
      () => {
        // Complete callback
        onLoadComplete();
      }
    );

    ProgressLoader.loadAssets(assetsToLoad);

    // Play ambient audio (if not muted)
    AudioManager.playAmbient();

    if (introConfig?.debug?.enabled) {
      console.log('Intro started');
    }
  }

  /**
   * Get list of assets to preload
   * @returns {string[]}
   */
  function getAssetsToLoad() {
    const assets = [];

    // Add audio files if enabled
    if (introConfig?.audio?.enabled) {
      const sounds = introConfig.audio.sounds || {};
      if (sounds.ambient) assets.push(sounds.ambient);
      if (sounds.whoosh) assets.push(sounds.whoosh);
    }

    // Add any images that need preloading
    // (Add more assets here as needed)

    return assets;
  }

  /**
   * Called when loading is complete
   */
  function onLoadComplete() {
    if (isSkipped) return;

    // Wait for minimum intro duration
    const elapsed = performance.now() - startTime;
    const minDuration = config.timing.minLoadTime || 2000;
    const remaining = Math.max(0, minDuration - elapsed);

    setTimeout(() => {
      if (!isSkipped) {
        endIntro();
      }
    }, remaining);
  }

  /**
   * Skip the intro immediately
   */
  function skipIntro() {
    if (isSkipped) return;
    isSkipped = true;

    // Play whoosh sound
    AudioManager.playWhoosh();

    // End intro
    endIntro();

    if (introConfig?.debug?.enabled) {
      console.log('Intro skipped');
    }
  }


  /**
   * End the intro and show main content
   */
  function endIntro() {
    isPlaying = false;

    // Remove keyboard listener
    document.removeEventListener('keydown', handleKeyPress);

    // Hide progress bar
    ProgressLoader.hide();

    // Disperse shapes
    Shapes3D.disperse();

    // Transition particles
    if (!DeviceDetection.shouldUseFallback()) {
      IntroParticles.transitionToHero();
    }

    // Fade out text
    Text3D.fadeOut(500);

    // Fade out audio
    AudioManager.fadeOut();

    // Fade out intro overlay
    setTimeout(() => {
      if (introOverlay) {
        introOverlay.classList.add('fade-out');
      }

      // Show main content
      setTimeout(() => {
        showMainContent();
        
        // Mark intro as seen
        markIntroAsSeen();

        // Cleanup
        cleanup();
      }, config.timing.fadeOutDuration || 800);
    }, 300);

    if (introConfig?.debug?.enabled) {
      console.log('Intro ending');
    }
  }

  /**
   * Show main content
   */
  function showMainContent() {
    if (mainContent) {
      mainContent.classList.remove('hidden-during-intro');
      mainContent.classList.add('visible');
    }

    // Hide intro overlay completely
    if (introOverlay) {
      introOverlay.style.display = 'none';
    }
  }

  /**
   * Cleanup resources
   */
  function cleanup() {
    // Destroy sub-modules
    IntroParticles.destroy();
    Shapes3D.destroy();
    Text3D.destroy();
    AudioManager.destroy();
    ProgressLoader.destroy();

    // Remove intro overlay from DOM (optional, for performance)
    // if (introOverlay && introOverlay.parentNode) {
    //   introOverlay.parentNode.removeChild(introOverlay);
    // }

    if (introConfig?.debug?.enabled) {
      console.log('Intro cleanup complete');
    }
  }

  /**
   * Check if intro is currently playing
   * @returns {boolean}
   */
  function getIsPlaying() {
    return isPlaying;
  }

  /**
   * Force show main content (emergency skip)
   */
  function forceShow() {
    isSkipped = true;
    isPlaying = false;
    showMainContent();
    cleanup();
  }

  // Auto-initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // DOM already loaded
    init();
  }

  // Public API
  return {
    init,
    start,
    skipIntro,
    endIntro,
    getIsPlaying,
    forceShow
  };
})();
