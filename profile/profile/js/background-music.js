/**
 * Background Music Player
 * Plays ambient music throughout the website
 * Supports both MP3 files and SoundCloud embeds
 */

const BackgroundMusic = (function() {
  let audio = null;
  let soundcloudWidget = null;
  let soundcloudContainer = null;
  let toggleButton = null;
  let isPlaying = false;
  let isMuted = true;
  let config = {};
  let hasUserInteracted = false;
  let usingSoundCloud = false;

  const STORAGE_KEY = 'portfolio_music';
  const MUSIC_PREFS_KEY = 'portfolio_music_prefs';

  /**
   * Initialize background music
   */
  function init() {
    // Get music config from localStorage
    loadConfig();

    // Create audio element or SoundCloud widget
    if (config.soundcloudUrl) {
      createSoundCloudWidget();
      usingSoundCloud = true;
    } else {
      createAudioElement();
      usingSoundCloud = false;
    }

    // Create floating music button
    createMusicButton();

    // Load user preferences
    loadPreferences();

    // Listen for user interaction
    document.addEventListener('click', onUserInteraction, { once: true });
    document.addEventListener('keydown', onUserInteraction, { once: true });

    console.log('BackgroundMusic initialized', { usingSoundCloud });
  }

  /**
   * Load music config from localStorage
   */
  function loadConfig() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Validate the parsed config
        config = {
          enabled: parsed.enabled !== false,
          url: (typeof parsed.url === 'string') ? parsed.url : '',
          soundcloudUrl: (typeof parsed.soundcloudUrl === 'string') ? parsed.soundcloudUrl : '',
          volume: (typeof parsed.volume === 'number') ? parsed.volume : 0.3,
          autoplay: parsed.autoplay === true
        };
        console.log('BackgroundMusic: Config loaded', { 
          enabled: config.enabled, 
          hasUrl: !!config.url, 
          hasSoundCloud: !!config.soundcloudUrl,
          volume: config.volume 
        });
      } else {
        // Default config
        config = {
          enabled: true,
          url: '',
          soundcloudUrl: '',
          volume: 0.3,
          autoplay: false
        };
        console.log('BackgroundMusic: No config found, using defaults');
      }
    } catch (e) {
      console.error('BackgroundMusic: Error loading config', e);
      config = {
        enabled: true,
        url: '',
        soundcloudUrl: '',
        volume: 0.3,
        autoplay: false
      };
    }
  }

  /**
   * Save music config to localStorage
   */
  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      console.warn('Could not save music config');
    }
  }

  /**
   * Load user preferences (muted state)
   */
  function loadPreferences() {
    try {
      const prefs = localStorage.getItem(MUSIC_PREFS_KEY);
      if (prefs) {
        const parsed = JSON.parse(prefs);
        isMuted = parsed.muted !== false;
      }
    } catch (e) {
      isMuted = true;
    }
  }

  /**
   * Save user preferences
   */
  function savePreferences() {
    try {
      localStorage.setItem(MUSIC_PREFS_KEY, JSON.stringify({ muted: isMuted }));
    } catch (e) {
      console.warn('Could not save music preferences');
    }
  }

  /**
   * Create audio element
   */
  function createAudioElement() {
    audio = document.createElement('audio');
    audio.id = 'background-music';
    audio.loop = true;
    audio.volume = config.volume || 0.3;
    audio.preload = 'auto';
    
    if (config.url) {
      audio.src = config.url;
    }

    document.body.appendChild(audio);
  }

  /**
   * Create SoundCloud widget (hidden)
   */
  function createSoundCloudWidget() {
    // Create hidden container for SoundCloud widget
    soundcloudContainer = document.createElement('div');
    soundcloudContainer.id = 'soundcloud-widget-container';
    soundcloudContainer.style.cssText = 'position: fixed; bottom: -1000px; left: -1000px; width: 1px; height: 1px; overflow: hidden; pointer-events: none;';
    
    const iframe = document.createElement('iframe');
    iframe.id = 'soundcloud-widget';
    iframe.width = '100%';
    iframe.height = '166';
    iframe.scrolling = 'no';
    iframe.frameBorder = 'no';
    iframe.allow = 'autoplay';
    
    const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(config.soundcloudUrl)}&color=%23a855f7&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;
    iframe.src = embedUrl;
    
    soundcloudContainer.appendChild(iframe);
    document.body.appendChild(soundcloudContainer);
    
    // Load SoundCloud Widget API
    loadSoundCloudAPI().then(() => {
      soundcloudWidget = SC.Widget(iframe);
      
      soundcloudWidget.bind(SC.Widget.Events.READY, function() {
        console.log('SoundCloud widget ready');
        soundcloudWidget.setVolume(config.volume * 100);
      });
      
      soundcloudWidget.bind(SC.Widget.Events.FINISH, function() {
        // Loop the track
        soundcloudWidget.seekTo(0);
        soundcloudWidget.play();
      });
      
      soundcloudWidget.bind(SC.Widget.Events.PLAY, function() {
        isPlaying = true;
        updateButtonState();
      });
      
      soundcloudWidget.bind(SC.Widget.Events.PAUSE, function() {
        isPlaying = false;
        updateButtonState();
      });
    });
  }

  /**
   * Load SoundCloud Widget API
   */
  function loadSoundCloudAPI() {
    return new Promise((resolve, reject) => {
      if (window.SC && window.SC.Widget) {
        resolve();
        return;
      }
      
      const script = document.createElement('script');
      script.src = 'https://w.soundcloud.com/player/api.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  /**
   * Create floating music button
   */
  function createMusicButton() {
    // Check if button already exists
    if (document.getElementById('music-toggle-btn')) return;

    toggleButton = document.createElement('button');
    toggleButton.id = 'music-toggle-btn';
    toggleButton.className = 'music-toggle-btn';
    toggleButton.innerHTML = '<i class="bi bi-volume-mute-fill"></i>';
    toggleButton.title = 'Toggle Background Music';
    toggleButton.setAttribute('aria-label', 'Toggle Background Music');

    // Add styles
    const styles = `
      .music-toggle-btn {
        position: fixed;
        bottom: 30px;
        left: 30px;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #a1a1aa;
        font-size: 1.2rem;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(10px);
      }
      
      .music-toggle-btn:hover {
        background: rgba(168, 85, 247, 0.2);
        border-color: #a855f7;
        color: #a855f7;
        box-shadow: 0 0 15px rgba(168, 85, 247, 0.3);
      }
      
      .music-toggle-btn.playing {
        animation: musicPulse 2s ease-in-out infinite;
        background: rgba(168, 85, 247, 0.2);
        border-color: #a855f7;
        color: #a855f7;
      }
      
      .music-toggle-btn.muted {
        opacity: 0.7;
      }
      
      @keyframes musicPulse {
        0%, 100% { box-shadow: 0 0 5px rgba(168, 85, 247, 0.3); }
        50% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.5); }
      }
      
      /* Hide during intro */
      body:has(#intro-overlay:not(.fade-out):not([style*="display: none"])) .music-toggle-btn {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      
      /* Toast animation */
      @keyframes slideIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes slideOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(10px); }
      }
    `;

    // Add styles to head
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);

    // Add click handler
    toggleButton.addEventListener('click', toggle);

    document.body.appendChild(toggleButton);

    // Update button state
    updateButtonState();
  }

  /**
   * Handle user interaction
   */
  function onUserInteraction() {
    hasUserInteracted = true;
    
    // Auto-play if enabled and not muted
    if (config.autoplay && !isMuted && config.url) {
      play();
    }
  }

  /**
   * Update button visual state
   */
  function updateButtonState() {
    if (!toggleButton) return;

    // Always show button, even without music URL
    toggleButton.classList.remove('no-music');

    if (isPlaying && !isMuted) {
      toggleButton.classList.add('playing');
      toggleButton.classList.remove('muted');
      toggleButton.innerHTML = '<i class="bi bi-volume-up-fill"></i>';
      toggleButton.title = 'Tắt nhạc';
    } else {
      toggleButton.classList.remove('playing');
      toggleButton.classList.add('muted');
      toggleButton.innerHTML = '<i class="bi bi-volume-mute-fill"></i>';
      toggleButton.title = 'Bật nhạc';
    }
  }

  /**
   * Toggle music playback
   */
  function toggle() {
    // Always reload config from localStorage to get latest music URL from admin
    loadConfig();
    
    // Check if we need to switch between SoundCloud and regular audio
    const shouldUseSoundCloud = !!config.soundcloudUrl;
    if (shouldUseSoundCloud !== usingSoundCloud) {
      // Recreate the player
      if (audio) {
        audio.pause();
        audio.remove();
        audio = null;
      }
      if (soundcloudContainer) {
        soundcloudContainer.remove();
        soundcloudContainer = null;
        soundcloudWidget = null;
      }
      
      if (shouldUseSoundCloud) {
        createSoundCloudWidget();
      } else {
        createAudioElement();
      }
      usingSoundCloud = shouldUseSoundCloud;
    }
    
    console.log('BackgroundMusic: Toggle clicked', { 
      hasUrl: !!config.url, 
      hasSoundCloud: !!config.soundcloudUrl,
      usingSoundCloud,
      isPlaying, 
      isMuted,
      enabled: config.enabled
    });
    
    if (!config.url && !config.soundcloudUrl) {
      showNoMusicMessage();
      return;
    }

    if (!config.enabled) {
      showToastMessage('Nhạc nền đã bị tắt trong Admin.', 'bi-volume-mute');
      return;
    }

    if (isPlaying && !isMuted) {
      pause();
      isMuted = true;
    } else {
      isMuted = false;
      play();
    }

    savePreferences();
    updateButtonState();
  }

  /**
   * Play music
   */
  function play() {
    // Always reload config to get the latest music URL from admin
    loadConfig();
    
    if (!config.url && !config.soundcloudUrl) {
      console.warn('BackgroundMusic: No music URL configured');
      showNoMusicMessage();
      return;
    }

    console.log('BackgroundMusic: Attempting to play', { usingSoundCloud });

    if (usingSoundCloud && soundcloudWidget) {
      soundcloudWidget.play();
      isPlaying = true;
      updateButtonState();
    } else if (audio) {
      // Set source if changed or not set
      if (!audio.src || audio.src !== config.url) {
        audio.src = config.url;
        audio.load();
        console.log('BackgroundMusic: Source updated and loaded');
      }

      // Set volume before playing
      audio.volume = 0;

      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            isPlaying = true;
            fadeIn();
            updateButtonState();
            console.log('BackgroundMusic: Playing successfully');
          })
          .catch(error => {
            console.error('BackgroundMusic: Play failed', error);
            isPlaying = false;
            updateButtonState();
            
            // Show user-friendly message
            if (error.name === 'NotAllowedError') {
              console.log('BackgroundMusic: Autoplay blocked, waiting for user interaction');
            } else if (error.name === 'NotSupportedError' || error.name === 'AbortError') {
              showErrorMessage('Không thể phát nhạc. Định dạng không được hỗ trợ hoặc file bị lỗi.');
            } else {
              showErrorMessage('Lỗi phát nhạc: ' + error.message);
            }
          });
      }
    }
  }

  /**
   * Pause music
   */
  function pause() {
    if (usingSoundCloud && soundcloudWidget) {
      soundcloudWidget.pause();
      isPlaying = false;
      updateButtonState();
    } else if (audio) {
      fadeOut().then(() => {
        audio.pause();
        isPlaying = false;
        updateButtonState();
      });
    }
  }

  /**
   * Stop music
   */
  function stop() {
    if (usingSoundCloud && soundcloudWidget) {
      soundcloudWidget.pause();
      soundcloudWidget.seekTo(0);
      isPlaying = false;
      updateButtonState();
    } else if (audio) {
      audio.pause();
      audio.currentTime = 0;
      isPlaying = false;
      updateButtonState();
    }
  }

  /**
   * Fade in audio
   */
  function fadeIn(duration = 1000) {
    if (!audio) return;

    audio.volume = 0;
    const targetVolume = config.volume || 0.3;
    const startTime = performance.now();

    function fade(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      audio.volume = targetVolume * progress;

      if (progress < 1) {
        requestAnimationFrame(fade);
      }
    }

    requestAnimationFrame(fade);
  }

  /**
   * Fade out audio
   */
  function fadeOut(duration = 500) {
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
          resolve();
        }
      }

      requestAnimationFrame(fade);
    });
  }

  /**
   * Set music URL
   * @param {string} url
   */
  function setUrl(url) {
    config.url = url;
    saveConfig();
    
    if (audio) {
      audio.src = url;
    }

    updateButtonState();
  }

  /**
   * Set volume
   * @param {number} volume - 0 to 1
   */
  function setVolume(volume) {
    config.volume = Math.max(0, Math.min(1, volume));
    saveConfig();

    if (usingSoundCloud && soundcloudWidget) {
      soundcloudWidget.setVolume(config.volume * 100);
    } else if (audio) {
      audio.volume = config.volume;
    }
  }

  /**
   * Enable/disable music
   * @param {boolean} enabled
   */
  function setEnabled(enabled) {
    config.enabled = enabled;
    saveConfig();

    if (!enabled) {
      stop();
    }

    updateButtonState();
  }

  /**
   * Show message when no music is configured
   */
  function showNoMusicMessage() {
    showToastMessage('Chưa có nhạc nền. Vào Admin để thêm nhạc!', 'bi-music-note-beamed');
  }

  /**
   * Show error message
   */
  function showErrorMessage(message) {
    showToastMessage(message, 'bi-exclamation-triangle');
  }

  /**
   * Show toast message
   */
  function showToastMessage(message, icon) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.music-toast');
    if (existingToast) existingToast.remove();

    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'music-toast';
    toast.innerHTML = `
      <i class="bi ${icon} me-2"></i>
      ${message}
    `;
    toast.style.cssText = `
      position: fixed;
      bottom: 90px;
      left: 30px;
      background: rgba(168, 85, 247, 0.9);
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      font-size: 0.9rem;
      z-index: 1001;
      animation: slideIn 0.3s ease;
      backdrop-filter: blur(10px);
      max-width: 300px;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /**
   * Get current config
   * @returns {Object}
   */
  function getConfig() {
    return { ...config };
  }

  /**
   * Check if music is playing
   * @returns {boolean}
   */
  function getIsPlaying() {
    return isPlaying && !isMuted;
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Public API
  return {
    init,
    play,
    pause,
    stop,
    toggle,
    setUrl,
    setVolume,
    setEnabled,
    getConfig,
    getIsPlaying,
    loadConfig
  };
})();
