/**
 * Progress Loader Module
 * Tracks asset loading and displays progress
 */

const ProgressLoader = (function() {
  let progressBar, progressText;
  let config = {};
  let loadedCount = 0;
  let totalCount = 0;
  let currentPercent = 0;
  let onProgressCallback = null;
  let onCompleteCallback = null;

  /**
   * Initialize progress loader
   * @param {Object} options
   */
  function init(options = {}) {
    config = {
      ...introConfig?.progress,
      ...options
    };

    progressBar = document.getElementById('intro-progress');
    progressText = document.getElementById('intro-progress-text');

    if (!progressBar) {
      console.warn('ProgressLoader: Progress bar element not found');
    }

    // Reset state
    loadedCount = 0;
    totalCount = 0;
    currentPercent = 0;
    updateDisplay(0);

    if (introConfig?.debug?.enabled) {
      console.log('ProgressLoader initialized');
    }
  }

  /**
   * Set progress callbacks
   * @param {Function} onProgress - Called on each progress update
   * @param {Function} onComplete - Called when loading completes
   */
  function setCallbacks(onProgress, onComplete) {
    onProgressCallback = onProgress;
    onCompleteCallback = onComplete;
  }

  /**
   * Start loading assets
   * @param {string[]} assets - Array of asset URLs to preload
   * @returns {Promise}
   */
  function loadAssets(assets = []) {
    return new Promise((resolve, reject) => {
      if (!assets || assets.length === 0) {
        // No assets to load, simulate progress
        simulateProgress().then(resolve);
        return;
      }

      totalCount = assets.length;
      loadedCount = 0;

      const promises = assets.map(url => loadAsset(url));

      Promise.allSettled(promises).then(results => {
        // All assets attempted (some may have failed)
        const successful = results.filter(r => r.status === 'fulfilled').length;
        
        if (introConfig?.debug?.enabled) {
          console.log(`ProgressLoader: ${successful}/${totalCount} assets loaded`);
        }

        // Ensure we reach 100%
        updateProgress(100);
        
        if (onCompleteCallback) {
          onCompleteCallback();
        }

        resolve(results);
      });
    });
  }

  /**
   * Load a single asset
   * @param {string} url
   * @returns {Promise}
   */
  function loadAsset(url) {
    return new Promise((resolve, reject) => {
      const timeout = 5000; // 5 second timeout
      let timeoutId;

      // Determine asset type
      const extension = url.split('.').pop().toLowerCase();

      if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(extension)) {
        // Image
        const img = new Image();
        
        timeoutId = setTimeout(() => {
          reject(new Error(`Timeout loading: ${url}`));
        }, timeout);

        img.onload = () => {
          clearTimeout(timeoutId);
          onAssetLoaded();
          resolve(url);
        };

        img.onerror = () => {
          clearTimeout(timeoutId);
          onAssetLoaded(); // Still count as "loaded" to not block
          reject(new Error(`Failed to load: ${url}`));
        };

        img.src = url;

      } else if (['mp3', 'wav', 'ogg', 'webm'].includes(extension)) {
        // Audio
        const audio = new Audio();
        
        timeoutId = setTimeout(() => {
          reject(new Error(`Timeout loading: ${url}`));
        }, timeout);

        audio.oncanplaythrough = () => {
          clearTimeout(timeoutId);
          onAssetLoaded();
          resolve(url);
        };

        audio.onerror = () => {
          clearTimeout(timeoutId);
          onAssetLoaded();
          reject(new Error(`Failed to load: ${url}`));
        };

        audio.src = url;
        audio.load();

      } else {
        // Other (fetch)
        timeoutId = setTimeout(() => {
          reject(new Error(`Timeout loading: ${url}`));
        }, timeout);

        fetch(url)
          .then(response => {
            clearTimeout(timeoutId);
            if (response.ok) {
              onAssetLoaded();
              resolve(url);
            } else {
              onAssetLoaded();
              reject(new Error(`Failed to load: ${url}`));
            }
          })
          .catch(err => {
            clearTimeout(timeoutId);
            onAssetLoaded();
            reject(err);
          });
      }
    });
  }

  /**
   * Called when an asset finishes loading
   */
  function onAssetLoaded() {
    loadedCount++;
    const percent = Math.round((loadedCount / totalCount) * 100);
    updateProgress(percent);
  }

  /**
   * Update progress
   * @param {number} percent - Progress percentage (0-100)
   */
  function updateProgress(percent) {
    // Ensure monotonic increase (never decrease)
    if (percent < currentPercent) return;
    
    currentPercent = percent;

    if (config.smoothAnimation) {
      animateProgress(percent);
    } else {
      updateDisplay(percent);
    }

    if (onProgressCallback) {
      onProgressCallback(percent);
    }
  }

  /**
   * Animate progress bar smoothly
   * @param {number} targetPercent
   */
  function animateProgress(targetPercent) {
    const duration = config.animationDuration || 300;
    const startPercent = parseFloat(progressBar?.style.width) || 0;
    const startTime = performance.now();

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentPercent = startPercent + (targetPercent - startPercent) * eased;

      updateDisplay(currentPercent);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }

  /**
   * Update display elements
   * @param {number} percent
   */
  function updateDisplay(percent) {
    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }

    if (progressText && config.showPercentage) {
      progressText.textContent = `${Math.round(percent)}%`;
    }
  }

  /**
   * Simulate progress for when there are no assets to load
   * @returns {Promise}
   */
  function simulateProgress() {
    return new Promise(resolve => {
      const minLoadTime = introConfig?.timing?.minLoadTime || 2000;
      const steps = 20;
      const stepTime = minLoadTime / steps;
      let currentStep = 0;

      function step() {
        currentStep++;
        const percent = Math.min((currentStep / steps) * 100, 100);
        
        // Add some randomness to make it feel more natural
        const jitter = Math.random() * 5;
        updateProgress(Math.min(percent + jitter, 100));

        if (currentStep < steps) {
          setTimeout(step, stepTime + Math.random() * 100);
        } else {
          updateProgress(100);
          if (onCompleteCallback) {
            onCompleteCallback();
          }
          resolve();
        }
      }

      step();
    });
  }

  /**
   * Get current progress
   * @returns {Object}
   */
  function getProgress() {
    return {
      loaded: loadedCount,
      total: totalCount,
      percent: currentPercent
    };
  }

  /**
   * Check if loading is complete
   * @returns {boolean}
   */
  function isComplete() {
    return currentPercent >= 100;
  }

  /**
   * Reset progress
   */
  function reset() {
    loadedCount = 0;
    totalCount = 0;
    currentPercent = 0;
    updateDisplay(0);
  }

  /**
   * Hide progress bar
   */
  function hide() {
    const container = document.querySelector('.intro-progress-container');
    if (container) {
      container.style.opacity = '0';
      container.style.transition = 'opacity 0.3s ease';
    }
  }

  /**
   * Show progress bar
   */
  function show() {
    const container = document.querySelector('.intro-progress-container');
    if (container) {
      container.style.opacity = '1';
    }
  }

  /**
   * Destroy and cleanup
   */
  function destroy() {
    progressBar = null;
    progressText = null;
    onProgressCallback = null;
    onCompleteCallback = null;
    reset();
  }

  // Public API
  return {
    init,
    setCallbacks,
    loadAssets,
    updateProgress,
    getProgress,
    isComplete,
    reset,
    hide,
    show,
    destroy
  };
})();
