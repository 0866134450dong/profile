/* ============================================
   Projects Module
   Utility functions for project rendering
   ============================================ */

/**
 * Render a project card HTML from config
 * @param {Object} project - Project object with title, description, imageUrl, technologies, githubUrl, demoUrl
 * @returns {string} - HTML string for project card
 */
function renderProjectCard(project) {
  if (!project) {
    return '';
  }
  
  const title = project.title || 'Untitled Project';
  const description = project.description || '';
  const imageUrl = project.imageUrl || 'https://via.placeholder.com/400x250/1a1a2e/a855f7?text=Project';
  const technologies = project.technologies || [];
  const githubUrl = project.githubUrl || '#';
  const demoUrl = project.demoUrl || '';
  
  // Generate technology tags
  const tagsHtml = technologies.map(tech => 
    `<span class="project-tag">${tech}</span>`
  ).join('');
  
  // Generate demo link if available
  const demoLinkHtml = demoUrl ? `
    <a href="${demoUrl}" target="_blank" rel="noopener" class="project-link" title="Live Demo">
      <i class="bi bi-box-arrow-up-right"></i>
    </a>
  ` : '';
  
  return `
    <div class="project-card" data-tilt data-tilt-max="8" data-tilt-glare="true" data-tilt-glare-max="0.2">
      <div class="project-image">
        <img src="${imageUrl}" alt="${title}">
        <div class="project-overlay">
          <div class="project-links">
            <a href="${githubUrl}" target="_blank" rel="noopener" class="project-link" title="View Code">
              <i class="bi bi-github"></i>
            </a>
            ${demoLinkHtml}
          </div>
        </div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${title}</h3>
        <p class="project-description">${description}</p>
        <div class="project-tags">
          ${tagsHtml}
        </div>
      </div>
    </div>
  `;
}

/**
 * Render all projects into a container
 * @param {Array} projects - Array of project objects
 * @param {string} containerId - ID of container element
 */
function renderProjects(projects, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(projects)) {
    return;
  }
  
  const projectsHtml = projects.map((project, index) => `
    <div class="col-lg-4 col-md-6">
      <div class="animate-on-scroll fade-in-up stagger-${index % 6}">
        ${renderProjectCard(project)}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = `<div class="row g-4">${projectsHtml}</div>`;
}

// Export for module usage and testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    renderProjectCard,
    renderProjects
  };
}

// Expose to window for browser usage
window.projectsModule = {
  renderProjectCard,
  renderProjects
};
