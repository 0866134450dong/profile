/**
 * Audio Manager Module
 * Handles sound effects and ambient audio for the intro
 */

const AudioManager = (function() {
  let ambientAudio = null;
  let whooshAudio = null;
  let toggleButton = null;
  let audioIcon = null;
  let config = {};
  let isMuted = true;
  let isInitialized = false;
  let hasUserInteracted = false;

  /**
   * Initialize audio manager
   * @param {Object} options
   */
  function init(options = {}) {
    config = {
      ...introConfig?.audio,
      ...options
    };

    // Get DOM elements
    toggleButton = document.getElementById('intro-audio-toggle');
    audioIcon = document.getElementById('audio-icon');

    // Set initial muted state
    isMuted = config.defaultMuted !== false;

    // Update UI
    updateToggleUI();

    // Add event listeners
    if (toggleButton) {
      toggleButton.addEventListener('click', toggle);
    }

    // Listen for any user interaction to enable audio
    document.addEventListener('click', onUserInteraction, { once: true });
    document.addEventListener('keydown', onUserInteraction, { once: true });

    if (introConfig?.debug?.enabled) {
      console.log('AudioManager initialized, muted:', isMuted);
    }

    isInitialized = true;
  }

  /**
   * Handle user interaction (enables audio playback)
   */
  function onUserInteraction() {
    hasUserInteracted = true;
    
    if (introConfig?.debug?.enabled) {
      console.log('AudioManager: User interaction detected');
    }
  }

  /**
   * Load audio files
   * @returns {Promise}
   */
  function loadAudio() {
    return new Promise((resolve, reject) => {
      if (!config.enabled) {
        resolve();
        return;
      }

      const sounds = config.sounds || {};
      let loadedCount = 0;
      const totalCount = Object.keys(sounds).length;

      if (totalCount === 0) {
        resolve();
        return;
      }

      // Load ambient audio
      if (sounds.ambient) {
        ambientAudio = new Audio();
        ambientAudio.src = sounds.ambient;
        ambientAudio.loop = true;
        ambientAudio.volume = 0;
        ambientAudio.preload = 'auto';

        ambientAudio.addEventListener('canplaythrough', () => {
          loadedCount++;
          if (loadedCount >= totalCount) resolve();
        }, { once: true });

        ambientAudio.addEventListener('error', (e) => {
          console.warn('AudioManager: Failed to load ambient audio', e);
          loadedCount++;
          if (loadedCount >= totalCount) resolve();
        }, { once: true });
      }

      // Load whoosh audio
      if (sounds.whoosh) {
        whooshAudio = new Audio();
        whooshAudio.src = sounds.whoosh;
        whooshAudio.volume = config.volume || 0.3;
        whooshAudio.preload = 'auto';

        whooshAudio.addEventListener('canplaythrough', () => {
          loadedCount++;
          if (loadedCount >= totalCount) resolve();
        }, { once: true });

        whooshAudio.addEventListener('error', (e) => {
          console.warn('AudioManager: Failed to load whoosh audio', e);
          loadedCount++;
          if (loadedCount >= totalCount) resolve();
        }, { once: true });
      }

      // Timeout fallback
      setTimeout(() => {
        resolve();
      }, 3000);
    });
  }

  /**
   * Play ambient audio
   */
  function playAmbient() {
    if (!config.enabled || !ambientAudio || isMuted) return;

    // Check if we can play
    const playPromise = ambientAudio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Fade in
          fadeIn(ambientAudio, config.volume || 0.3, config.fadeInDuration || 1000);
        })
        .catch(error => {
          // Autoplay was prevented
          if (introConfig?.debug?.enabled) {
            console.log('AudioManager: Autoplay prevented, waiting for user interaction');
          }
        });
    }
  }

  /**
   * Play whoosh sound effect
   */
  function playWhoosh() {
    if (!config.enabled || !whooshAudio || isMuted) return;

    // Reset and play
    whooshAudio.currentTime = 0;
    
    const playPromise = whooshAudio.play();

    if (playPromise !== undefined) {
      playPromise.catch(error => {
        // Silently fail if autoplay prevented
      });
    }
  }

  /**
   * Toggle mute state
   */
  function toggle() {
    if (isMuted) {
      unmute();
    } else {
      mute();
    }
  }

  /**
   * Mute audio
   */
  function mute() {
    isMuted = true;
    
    if (ambientAudio) {
      fadeOut(ambientAudio, config.fadeOutDuration || 500).then(() => {
        ambientAudio.pause();
      });
    }

    updateToggleUI();

    if (introConfig?.debug?.enabled) {
      console.log('AudioManager: Muted');
    }
  }

  /**
   * Unmute audio
   */
  function unmute() {
    isMuted = false;
    
    if (ambientAudio && hasUserInteracted) {
      playAmbient();
    }

    updateToggleUI();

    if (introConfig?.debug?.enabled) {
      console.log('AudioManager: Unmuted');
    }
  }

  /**
   * Update toggle button UI
   */
  function updateToggleUI() {
    if (!toggleButton || !audioIcon) return;

    if (isMuted) {
      audioIcon.className = 'bi bi-volume-mute-fill';
      toggleButton.classList.remove('active');
      toggleButton.title = 'Enable Sound';
    } else {
      audioIcon.className = 'bi bi-volume-up-fill';
      toggleButton.classList.add('active');
      toggleButton.title = 'Mute Sound';
    }
  }

  /**
   * Set volume
   * @param {number} level - Volume level (0-1)
   */
  function setVolume(level) {
    const volume = Math.max(0, Math.min(1, level));
    
    if (ambientAudio) {
      ambientAudio.volume = volume;
    }
    if (whooshAudio) {
      whooshAudio.volume = volume;
    }
  }

  /**
   * Fade in audio
   * @param {HTMLAudioElement} audio
   * @param {number} targetVolume
   * @param {number} duration
   * @returns {Promise}
   */
  function fadeIn(audio, targetVolume, duration) {
    return new Promise(resolve => {
      if (!audio) {
        resolve();
        return;
      }

      audio.volume = 0;
      const startTime = performance.now();

      function fade(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        audio.volume = targetVolume * progress;

        if (progress < 1) {
          requestAnimationFrame(fade);
        } else {
          resolve();
        }
      }

      requestAnimationFrame(fade);
    });
  }

  /**
   * Fade out audio
   * @param {HTMLAudioElement} audio
   * @param {number} duration
   * @returns {Promise}
   */
  function fadeOut(audio, duration) {
    return new Promise(resolve => {
      if (!audio) {
        resolve();
        return;
      }

      const startVolume = audio.volume;
      const startTime = performance.now();

      function fade(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        audio.volume = startVolume * (1 - progress);

        if (progress < 1) {
          requestAnimationFrame(fade);
        } else {
          audio.volume = 0;
          resolve();
        }
      }

      requestAnimationFrame(fade);
    });
  }

  /**
   * Stop all audio
   * @returns {Promise}
   */
  function stopAll() {
    return new Promise(async resolve => {
      if (ambientAudio) {
        await fadeOut(ambientAudio, config.fadeOutDuration || 500);
        ambientAudio.pause();
        ambientAudio.currentTime = 0;
      }

      if (whooshAudio) {
        whooshAudio.pause();
        whooshAudio.currentTime = 0;
      }

      resolve();
    });
  }

  /**
   * Check if audio is muted
   * @returns {boolean}
   */
  function getIsMuted() {
    return isMuted;
  }

  /**
   * Check if audio is enabled
   * @returns {boolean}
   */
  function isEnabled() {
    return config.enabled === true;
  }

  /**
   * Destroy and cleanup
   */
  function destroy() {
    stopAll();

    if (toggleButton) {
      toggleButton.removeEventListener('click', toggle);
    }

    ambientAudio = null;
    whooshAudio = null;
    toggleButton = null;
    audioIcon = null;
    isInitialized = false;
  }

  // Public API
  return {
    init,
    loadAudio,
    playAmbient,
    playWhoosh,
    toggle,
    mute,
    unmute,
    setVolume,
    fadeOut: () => fadeOut(ambientAudio, config.fadeOutDuration || 500),
    stopAll,
    getIsMuted,
    isEnabled,
    destroy
  };
})();
