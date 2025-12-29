/**
 * Device Detection Module
 * Detects device capabilities for optimal intro animation experience
 */

const DeviceDetection = (function() {
  // Cache detection results
  let _cache = {};

  /**
   * Check if WebGL is supported
   * @returns {boolean}
   */
  function isWebGLSupported() {
    if (_cache.webgl !== undefined) return _cache.webgl;
    
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      _cache.webgl = !!gl;
      
      if (gl) {
        // Clean up
        const ext = gl.getExtension('WEBGL_lose_context');
        if (ext) ext.loseContext();
      }
    } catch (e) {
      _cache.webgl = false;
    }
    
    return _cache.webgl;
  }

  /**
   * Check if device is mobile
   * @returns {boolean}
   */
  function isMobile() {
    if (_cache.mobile !== undefined) return _cache.mobile;
    
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isSmallScreen = window.innerWidth < (introConfig?.responsive?.mobile?.breakpoint || 768);
    
    _cache.mobile = mobileRegex.test(userAgent.toLowerCase()) || (isTouchDevice && isSmallScreen);
    return _cache.mobile;
  }

  /**
   * Check if device is tablet
   * @returns {boolean}
   */
  function isTablet() {
    if (_cache.tablet !== undefined) return _cache.tablet;
    
    const width = window.innerWidth;
    const mobileBreakpoint = introConfig?.responsive?.mobile?.breakpoint || 768;
    const tabletBreakpoint = introConfig?.responsive?.tablet?.breakpoint || 1024;
    
    _cache.tablet = width >= mobileBreakpoint && width < tabletBreakpoint;
    return _cache.tablet;
  }

  /**
   * Check if device is desktop
   * @returns {boolean}
   */
  function isDesktop() {
    return !isMobile() && !isTablet();
  }

  /**
   * Check if user prefers reduced motion
   * @returns {boolean}
   */
  function prefersReducedMotion() {
    if (_cache.reducedMotion !== undefined) return _cache.reducedMotion;
    
    _cache.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return _cache.reducedMotion;
  }

  /**
   * Check if device is touch-enabled
   * @returns {boolean}
   */
  function isTouchDevice() {
    if (_cache.touch !== undefined) return _cache.touch;
    
    _cache.touch = 'ontouchstart' in window || 
                   navigator.maxTouchPoints > 0 || 
                   navigator.msMaxTouchPoints > 0;
    return _cache.touch;
  }

  /**
   * Get device pixel ratio
   * @returns {number}
   */
  function getPixelRatio() {
    return window.devicePixelRatio || 1;
  }

  /**
   * Estimate device performance score (0-100)
   * Higher score = better performance
   * @returns {number}
   */
  function getPerformanceScore() {
    if (_cache.performanceScore !== undefined) return _cache.performanceScore;
    
    let score = 100;
    
    // Reduce score for mobile devices
    if (isMobile()) score -= 30;
    else if (isTablet()) score -= 15;
    
    // Reduce score if no WebGL
    if (!isWebGLSupported()) score -= 25;
    
    // Reduce score for high pixel ratio (more pixels to render)
    const pixelRatio = getPixelRatio();
    if (pixelRatio > 2) score -= 10;
    
    // Reduce score for small memory (if available)
    if (navigator.deviceMemory && navigator.deviceMemory < 4) {
      score -= (4 - navigator.deviceMemory) * 10;
    }
    
    // Reduce score for slow connection (if available)
    if (navigator.connection) {
      const effectiveType = navigator.connection.effectiveType;
      if (effectiveType === '2g') score -= 20;
      else if (effectiveType === '3g') score -= 10;
    }
    
    // Ensure score is within bounds
    _cache.performanceScore = Math.max(0, Math.min(100, score));
    return _cache.performanceScore;
  }

  /**
   * Determine if we should use simplified/fallback mode
   * @returns {boolean}
   */
  function shouldUseFallback() {
    const config = introConfig?.performance || {};
    
    // Use fallback if reduced motion is preferred
    if (config.reducedMotion && prefersReducedMotion()) return true;
    
    // Use fallback if WebGL not supported and fallback enabled
    if (config.webglFallback && !isWebGLSupported()) return true;
    
    // Use fallback if performance score is too low
    const threshold = config.fpsThreshold || 30;
    if (getPerformanceScore() < threshold) return true;
    
    return false;
  }

  /**
   * Get recommended particle count based on device
   * @returns {number}
   */
  function getRecommendedParticleCount() {
    const config = introConfig?.particles || {};
    const baseCount = config.count || 150;
    
    if (isMobile()) {
      return introConfig?.responsive?.mobile?.particleCount || Math.floor(baseCount * 0.33);
    }
    
    if (isTablet()) {
      return introConfig?.responsive?.tablet?.particleCount || Math.floor(baseCount * 0.66);
    }
    
    return baseCount;
  }

  /**
   * Check if 3D shapes should be enabled
   * @returns {boolean}
   */
  function shouldEnableShapes() {
    if (isMobile()) {
      return introConfig?.responsive?.mobile?.shapesEnabled ?? false;
    }
    
    if (isTablet()) {
      return introConfig?.responsive?.tablet?.shapesEnabled ?? true;
    }
    
    return introConfig?.shapes?.enabled ?? true;
  }

  /**
   * Get all device info as an object
   * @returns {Object}
   */
  function getDeviceInfo() {
    return {
      isMobile: isMobile(),
      isTablet: isTablet(),
      isDesktop: isDesktop(),
      isTouchDevice: isTouchDevice(),
      webglSupported: isWebGLSupported(),
      prefersReducedMotion: prefersReducedMotion(),
      pixelRatio: getPixelRatio(),
      performanceScore: getPerformanceScore(),
      shouldUseFallback: shouldUseFallback(),
      recommendedParticleCount: getRecommendedParticleCount(),
      shapesEnabled: shouldEnableShapes(),
      screenWidth: window.innerWidth,
      screenHeight: window.innerHeight
    };
  }

  /**
   * Clear cached values (useful for testing or window resize)
   */
  function clearCache() {
    _cache = {};
  }

  /**
   * Log device info to console (for debugging)
   */
  function logDeviceInfo() {
    console.group('🔍 Device Detection');
    const info = getDeviceInfo();
    Object.entries(info).forEach(([key, value]) => {
      console.log(`${key}: ${value}`);
    });
    console.groupEnd();
  }

  // Listen for window resize to clear cache
  window.addEventListener('resize', () => {
    // Only clear size-dependent cache
    delete _cache.mobile;
    delete _cache.tablet;
  });

  // Public API
  return {
    isWebGLSupported,
    isMobile,
    isTablet,
    isDesktop,
    prefersReducedMotion,
    isTouchDevice,
    getPixelRatio,
    getPerformanceScore,
    shouldUseFallback,
    getRecommendedParticleCount,
    shouldEnableShapes,
    getDeviceInfo,
    clearCache,
    logDeviceInfo
  };
})();
