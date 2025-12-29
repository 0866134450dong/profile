/* ============================================
   Timeline Module
   Utility functions for experience timeline rendering
   ============================================ */

/**
 * Render a timeline item HTML from config
 * @param {Object} experience - Experience object with company, position, period, description
 * @param {number} index - Index for alternating layout
 * @returns {string} - HTML string for timeline item
 */
function renderTimelineItem(experience, index = 0) {
  if (!experience) {
    return '';
  }
  
  const company = experience.company || 'Company Name';
  const position = experience.position || 'Position';
  const period = experience.period || '';
  const description = experience.description || '';
  const technologies = experience.technologies || [];
  const isCurrent = experience.isCurrent || false;
  const isEducation = experience.isEducation || false;
  
  // Generate technology tags
  const tagsHtml = technologies.map(tech => 
    `<span class="timeline-tag">${tech}</span>`
  ).join('');
  
  // Badge HTML
  let badgeHtml = '';
  if (isCurrent) {
    badgeHtml = '<span class="timeline-badge">Current</span>';
  } else if (isEducation) {
    badgeHtml = '<span class="timeline-badge timeline-badge-education">Education</span>';
  }
  
  // Icon for company/education
  const icon = isEducation ? 'bi-mortarboard' : 'bi-building';
  
  // Marker class
  const markerClass = isEducation ? 'timeline-marker timeline-marker-education' : 'timeline-marker';
  
  // Animation direction (alternating)
  const animationClass = index % 2 === 0 ? 'fade-in-left' : 'fade-in-right';
  
  return `
    <div class="timeline-item animate-on-scroll ${animationClass}">
      <div class="${markerClass}"></div>
      <div class="timeline-content">
        <div class="timeline-header">
          <span class="timeline-date">
            <i class="bi bi-calendar3 me-2"></i>${period}
          </span>
          ${badgeHtml}
        </div>
        <h3 class="timeline-title">${position}</h3>
        <h4 class="timeline-company">
          <i class="bi ${icon} me-2"></i>${company}
        </h4>
        <p class="timeline-description">${description}</p>
        ${technologies.length > 0 ? `
          <div class="timeline-tags">
            ${tagsHtml}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Render all timeline items into a container
 * @param {Array} experiences - Array of experience objects
 * @param {string} containerId - ID of container element
 */
function renderTimeline(experiences, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(experiences)) {
    return;
  }
  
  const timelineHtml = experiences.map((exp, index) => 
    renderTimelineItem(exp, index)
  ).join('');
  
  container.innerHTML = `<div class="timeline">${timelineHtml}</div>`;
}

// Export for module usage and testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    renderTimelineItem,
    renderTimeline
  };
}

// Expose to window for browser usage
window.timelineModule = {
  renderTimelineItem,
  renderTimeline
};
