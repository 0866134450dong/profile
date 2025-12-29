/* ============================================
   Authentication Module
   Handles login/logout and session management
   ============================================ */

const Auth = (function() {
  // Storage keys
  const STORAGE_KEYS = {
    CREDENTIALS: 'portfolio_admin_credentials',
    SESSION: 'portfolio_admin_session',
    REMEMBER: 'portfolio_admin_remember'
  };

  // Default credentials (should be changed on first login)
  const DEFAULT_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
  };

  // Session duration (24 hours in milliseconds)
  const SESSION_DURATION = 24 * 60 * 60 * 1000;
  
  // Remember me duration (30 days)
  const REMEMBER_DURATION = 30 * 24 * 60 * 60 * 1000;

  /**
   * Initialize auth system
   */
  function init() {
    // Ensure credentials exist
    if (!getCredentials()) {
      setCredentials(DEFAULT_CREDENTIALS);
    }
  }

  /**
   * Get stored credentials
   * @returns {Object|null}
   */
  function getCredentials() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CREDENTIALS);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  /**
   * Set credentials
   * @param {Object} credentials - { username, password }
   */
  function setCredentials(credentials) {
    try {
      // Simple hash for password (not secure for production, but ok for client-side demo)
      const hashed = {
        username: credentials.username,
        password: simpleHash(credentials.password)
      };
      localStorage.setItem(STORAGE_KEYS.CREDENTIALS, JSON.stringify(hashed));
      return true;
    } catch (e) {
      console.error('Could not save credentials:', e);
      return false;
    }
  }

  /**
   * Simple hash function (for demo purposes only)
   * In production, use proper server-side authentication
   * @param {string} str
   * @returns {string}
   */
  function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString(36);
  }

  /**
   * Validate login credentials
   * @param {string} username
   * @param {string} password
   * @returns {boolean}
   */
  function validateCredentials(username, password) {
    const stored = getCredentials();
    if (!stored) return false;

    const hashedPassword = simpleHash(password);
    return stored.username === username && stored.password === hashedPassword;
  }

  /**
   * Login user
   * @param {string} username
   * @param {string} password
   * @param {boolean} remember - Remember login
   * @returns {Object} - { success, message }
   */
  function login(username, password, remember = false) {
    // Validate inputs
    if (!username || !password) {
      return { success: false, message: 'Vui lòng nhập đầy đủ thông tin' };
    }

    // Check credentials
    if (!validateCredentials(username, password)) {
      return { success: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng' };
    }

    // Create session
    const session = {
      username: username,
      loginTime: Date.now(),
      expiresAt: Date.now() + (remember ? REMEMBER_DURATION : SESSION_DURATION)
    };

    try {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
      
      if (remember) {
        localStorage.setItem(STORAGE_KEYS.REMEMBER, 'true');
      } else {
        localStorage.removeItem(STORAGE_KEYS.REMEMBER);
      }

      return { success: true, message: 'Đăng nhập thành công' };
    } catch (e) {
      return { success: false, message: 'Lỗi hệ thống, vui lòng thử lại' };
    }
  }

  /**
   * Logout user
   */
  function logout() {
    try {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      localStorage.removeItem(STORAGE_KEYS.REMEMBER);
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Check if user is logged in
   * @returns {boolean}
   */
  function isLoggedIn() {
    try {
      const sessionData = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!sessionData) return false;

      const session = JSON.parse(sessionData);
      
      // Check if session expired
      if (Date.now() > session.expiresAt) {
        logout();
        return false;
      }

      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Get current session info
   * @returns {Object|null}
   */
  function getSession() {
    try {
      const sessionData = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!sessionData) return null;

      const session = JSON.parse(sessionData);
      
      if (Date.now() > session.expiresAt) {
        logout();
        return null;
      }

      return session;
    } catch (e) {
      return null;
    }
  }

  /**
   * Change password
   * @param {string} currentPassword
   * @param {string} newPassword
   * @returns {Object} - { success, message }
   */
  function changePassword(currentPassword, newPassword) {
    const stored = getCredentials();
    if (!stored) {
      return { success: false, message: 'Lỗi hệ thống' };
    }

    // Verify current password
    if (simpleHash(currentPassword) !== stored.password) {
      return { success: false, message: 'Mật khẩu hiện tại không đúng' };
    }

    // Validate new password
    if (!newPassword || newPassword.length < 6) {
      return { success: false, message: 'Mật khẩu mới phải có ít nhất 6 ký tự' };
    }

    // Update password
    const success = setCredentials({
      username: stored.username,
      password: newPassword
    });

    if (success) {
      return { success: true, message: 'Đổi mật khẩu thành công' };
    } else {
      return { success: false, message: 'Lỗi khi lưu mật khẩu mới' };
    }
  }

  /**
   * Change username
   * @param {string} newUsername
   * @param {string} password - Current password for verification
   * @returns {Object} - { success, message }
   */
  function changeUsername(newUsername, password) {
    const stored = getCredentials();
    if (!stored) {
      return { success: false, message: 'Lỗi hệ thống' };
    }

    // Verify password
    if (simpleHash(password) !== stored.password) {
      return { success: false, message: 'Mật khẩu không đúng' };
    }

    // Validate new username
    if (!newUsername || newUsername.length < 3) {
      return { success: false, message: 'Tên đăng nhập phải có ít nhất 3 ký tự' };
    }

    // Update credentials (keep hashed password)
    try {
      const updated = {
        username: newUsername,
        password: stored.password // Already hashed
      };
      localStorage.setItem(STORAGE_KEYS.CREDENTIALS, JSON.stringify(updated));
      
      // Update session
      const session = getSession();
      if (session) {
        session.username = newUsername;
        localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
      }

      return { success: true, message: 'Đổi tên đăng nhập thành công' };
    } catch (e) {
      return { success: false, message: 'Lỗi khi lưu thông tin' };
    }
  }

  /**
   * Require authentication - redirect to login if not logged in
   * @param {string} redirectUrl - URL to redirect after login
   */
  function requireAuth(redirectUrl = 'admin.html') {
    if (!isLoggedIn()) {
      // Store intended destination
      sessionStorage.setItem('auth_redirect', redirectUrl);
      window.location.href = 'login.html';
      return false;
    }
    return true;
  }

  /**
   * Get redirect URL after login
   * @returns {string}
   */
  function getRedirectUrl() {
    const redirect = sessionStorage.getItem('auth_redirect');
    sessionStorage.removeItem('auth_redirect');
    return redirect || 'admin.html';
  }

  // Initialize on load
  init();

  // Public API
  return {
    login,
    logout,
    isLoggedIn,
    getSession,
    changePassword,
    changeUsername,
    requireAuth,
    getRedirectUrl
  };
})();

/* ============================================
   Login Page Handler
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return; // Not on login page

  // If already logged in, redirect to admin
  if (Auth.isLoggedIn()) {
    window.location.href = Auth.getRedirectUrl();
    return;
  }

  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const rememberCheckbox = document.getElementById('rememberMe');
  const togglePassword = document.getElementById('togglePassword');
  const toggleIcon = document.getElementById('toggleIcon');
  const errorMessage = document.getElementById('errorMessage');
  const errorText = document.getElementById('errorText');
  const loginBtn = document.getElementById('loginBtn');
  const setupNotice = document.getElementById('setupNotice');

  // Check if credentials have been changed from default
  // Hide setup notice if custom credentials exist
  try {
    const creds = localStorage.getItem('portfolio_admin_credentials');
    if (creds) {
      const parsed = JSON.parse(creds);
      // Check if it's not the default (hashed) password
      if (parsed.username !== 'admin') {
        setupNotice.style.display = 'none';
      }
    }
  } catch (e) {}

  // Toggle password visibility
  togglePassword?.addEventListener('click', function() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    toggleIcon.className = type === 'password' ? 'bi bi-eye-fill' : 'bi bi-eye-slash-fill';
  });

  // Clear error on input
  [usernameInput, passwordInput].forEach(input => {
    input?.addEventListener('input', function() {
      errorMessage.classList.remove('show');
    });
  });

  // Handle form submit
  loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    const remember = rememberCheckbox?.checked || false;

    // Show loading state
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;
    errorMessage.classList.remove('show');

    // Simulate network delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    // Attempt login
    const result = Auth.login(username, password, remember);

    if (result.success) {
      // Success - redirect to admin
      window.location.href = Auth.getRedirectUrl();
    } else {
      // Failed - show error
      errorText.textContent = result.message;
      errorMessage.classList.add('show');
      loginBtn.classList.remove('loading');
      loginBtn.disabled = false;
      
      // Shake password field
      passwordInput.value = '';
      passwordInput.focus();
    }
  });

  // Focus username on load
  usernameInput?.focus();
});
