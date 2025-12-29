/**
 * 3D Intro Animation Configuration
 * Customize all intro animation settings here
 */

const introConfig = {
  // ========================================
  // Timing Settings
  // ========================================
  timing: {
    duration: 4000,           // Total intro duration (ms)
    skipDelay: 1000,          // Delay before showing skip button (ms)
    fadeOutDuration: 800,     // Fade out animation duration (ms)
    minLoadTime: 2000,        // Minimum time to show intro even if loaded
  },

  // ========================================
  // 3D Text Settings
  // ========================================
  text3d: {
    // Name and title will be loaded from localStorage/portfolioConfig
    name: null, // Will be set dynamically
    title: null, // Will be set dynamically
    perspective: 1000,        // CSS perspective value (px)
    rotationDuration: 2000,   // Text reveal rotation duration (ms)
    material: 'metallic',     // 'metallic', 'glass', or 'neon'
    colors: {
      primary: '#ffffff',
      accent: '#a855f7',
      secondary: '#3b82f6'
    }
  },

  // ========================================
  // 3D Shapes Settings
  // ========================================
  shapes: {
    enabled: true,
    items: [
      {
        type: 'cube',
        size: 60,
        color: '#a855f7',
        position: { x: '15%', y: '20%' },
        rotationSpeed: { x: 1, y: 1, z: 1 },
        floatAmplitude: 20,
        floatSpeed: 4
      },
      {
        type: 'sphere',
        size: 50,
        color: '#3b82f6',
        position: { x: '80%', y: '30%' },
        pulseSpeed: 3,
        floatAmplitude: 15,
        floatSpeed: 5
      },
      {
        type: 'pyramid',
        size: 55,
        color: '#06b6d4',
        position: { x: '50%', y: '75%' },
        rotationSpeed: { y: 0.5 },
        floatAmplitude: 25,
        floatSpeed: 6
      }
    ],
    disperseOnEnd: true,      // Animate shapes away when intro ends
    disperseDuration: 1000    // Disperse animation duration (ms)
  },

  // ========================================
  // Particle System Settings
  // ========================================
  particles: {
    enabled: true,
    count: 150,               // Number of particles (min 100)
    mode: 'convergence',      // 'explosion', 'convergence', or 'swirl'
    colors: ['#a855f7', '#3b82f6', '#06b6d4', '#ec4899'],
    sizeRange: [2, 6],        // [min, max] particle size
    opacityRange: [0.3, 1],   // [min, max] opacity
    speedRange: [0.5, 2],     // [min, max] movement speed
    acceleration: 0.98,       // Acceleration factor
    friction: 0.99,           // Friction/drag factor
    connectDistance: 100,     // Distance to draw connections (0 to disable)
    mouseInteraction: true,   // Particles react to mouse
    mouseRadius: 100          // Mouse influence radius
  },

  // ========================================
  // Audio Settings
  // ========================================
  audio: {
    enabled: true,            // Enable audio system
    autoplay: false,          // Don't autoplay (respect browser policies)
    defaultMuted: true,       // Start muted by default
    volume: 0.3,              // Default volume (0-1)
    fadeInDuration: 1000,     // Audio fade in duration (ms)
    fadeOutDuration: 500,     // Audio fade out duration (ms)
    sounds: {
      ambient: 'assets/audio/intro-ambient.mp3',
      whoosh: 'assets/audio/whoosh.mp3'
    }
  },

  // ========================================
  // Progress Bar Settings
  // ========================================
  progress: {
    enabled: true,
    showPercentage: true,
    smoothAnimation: true,
    animationDuration: 300    // Progress bar animation duration (ms)
  },

  // ========================================
  // Skip Button Settings
  // ========================================
  skip: {
    enabled: true,
    showDelay: 1000,          // Delay before showing skip button (ms)
    keyboardShortcut: true,   // Allow any key to skip
    prominentForReturning: true, // Show prominent skip for returning visitors
    localStorageKey: 'intro_seen'
  },

  // ========================================
  // Responsive Settings
  // ========================================
  responsive: {
    mobile: {
      breakpoint: 768,
      particleCount: 50,      // Reduced particles on mobile
      shapesEnabled: false,   // Disable 3D shapes on mobile
      simplifiedText: true    // Use simpler text animation
    },
    tablet: {
      breakpoint: 1024,
      particleCount: 100,
      shapesEnabled: true
    }
  },

  // ========================================
  // Performance & Fallback Settings
  // ========================================
  performance: {
    targetFPS: 60,
    fpsThreshold: 30,         // Switch to fallback if FPS drops below this
    monitorDuration: 500,     // Time to monitor FPS before deciding (ms)
    webglFallback: true,      // Use CSS fallback if WebGL unavailable
    reducedMotion: true       // Respect prefers-reduced-motion
  },

  // ========================================
  // Debug Settings
  // ========================================
  debug: {
    enabled: false,
    showFPS: false,
    logEvents: false
  }
};

// Freeze config to prevent accidental modifications
Object.freeze(introConfig);
Object.freeze(introConfig.timing);
Object.freeze(introConfig.text3d);
Object.freeze(introConfig.shapes);
Object.freeze(introConfig.particles);
Object.freeze(introConfig.audio);
Object.freeze(introConfig.progress);
Object.freeze(introConfig.skip);
Object.freeze(introConfig.responsive);
Object.freeze(introConfig.performance);
Object.freeze(introConfig.debug);
