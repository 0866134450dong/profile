/* ============================================
   Branding Loader
   Loads logo, favicon, title from localStorage
   ============================================ */

(function() {
  const BRANDING_KEY = 'portfolio_branding';

  function loadBranding() {
    try {
      const data = localStorage.getItem(BRANDING_KEY);
      if (!data) return;

      const branding = JSON.parse(data);

      // Update navbar logo
      updateNavbarLogo(branding);

      // Update favicon (backup, in case head script didn't run)
      if (branding.faviconUrl) {
        const favicon = document.querySelector('link[rel="icon"]');
        if (favicon) favicon.href = branding.faviconUrl;
      }

      // Update title (backup)
      if (branding.siteTitle) {
        document.title = branding.siteTitle;
      }

    } catch (e) {
      console.warn('Could not load branding:', e);
    }
  }

  function updateNavbarLogo(branding) {
    const navbarBrand = document.querySelector('.navbar-brand');
    if (!navbarBrand) return;

    // Check if using image logo AND has valid URL
    if (branding.logoType === 'image' && branding.logoUrl && branding.logoUrl.trim() !== '') {
      // Image logo - larger size
      navbarBrand.innerHTML = `<img src="${branding.logoUrl}" alt="Logo" style="height: 50px; max-width: 200px; object-fit: contain;" onerror="this.style.display='none'; this.parentElement.innerHTML='&lt;Dev /&gt;';">`;
    } else if (branding.logoText && branding.logoText.trim() !== '') {
      // Text logo
      navbarBrand.textContent = branding.logoText;
    }
    // If neither, keep default HTML
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadBranding);
  } else {
    loadBranding();
  }
})();
