/* ============================================
   Skills Module
   Utility functions for skills rendering
   ============================================ */

/**
 * Group skills array by category
 * @param {Array} skills - Array of skill objects with category property
 * @returns {Object} - Object with category keys and skill arrays
 * 
 * Example:
 * Input: [
 *   { name: 'HTML', level: 90, category: 'frontend' },
 *   { name: 'Node.js', level: 85, category: 'backend' }
 * ]
 * Output: {
 *   frontend: [{ name: 'HTML', level: 90, category: 'frontend' }],
 *   backend: [{ name: 'Node.js', level: 85, category: 'backend' }]
 * }
 */
function groupSkillsByCategory(skills) {
  if (!Array.isArray(skills)) {
    return {};
  }
  
  return skills.reduce((grouped, skill) => {
    const category = skill.category || 'other';
    
    if (!grouped[category]) {
      grouped[category] = [];
    }
    
    grouped[category].push(skill);
    return grouped;
  }, {});
}

/**
 * Render a single skill item HTML
 * @param {Object} skill - Skill object with name, icon, and level
 * @returns {string} - HTML string for skill item
 */
function renderSkillItem(skill) {
  if (!skill || !skill.name) {
    return '';
  }
  
  const name = skill.name || 'Unknown';
  const level = Math.min(100, Math.max(0, skill.level || 0));
  const icon = skill.icon || '';
  
  return `
    <div class="skill-item">
      <div class="skill-info">
        ${icon ? `<i class="${icon} me-2"></i>` : ''}
        <span class="skill-name">${name}</span>
        <span class="skill-percent">${level}%</span>
      </div>
      <div class="skill-progress">
        <div class="skill-progress-bar" data-progress="${level}"></div>
      </div>
    </div>
  `;
}

/**
 * Render a skill card for a category
 * @param {string} category - Category name
 * @param {Array} skills - Array of skills in this category
 * @param {Object} options - Rendering options
 * @returns {string} - HTML string for skill card
 */
function renderSkillCard(category, skills, options = {}) {
  const icons = {
    frontend: 'bi bi-palette-fill',
    backend: 'bi bi-server',
    tools: 'bi bi-tools',
    other: 'bi bi-code-slash'
  };
  
  const titles = {
    frontend: 'Frontend',
    backend: 'Backend',
    tools: 'Tools & DevOps',
    other: 'Other Skills'
  };
  
  const icon = icons[category] || icons.other;
  const title = titles[category] || category;
  const skillsHtml = skills.map(renderSkillItem).join('');
  
  return `
    <div class="skill-card" data-tilt data-tilt-max="10">
      <div class="skill-card-header">
        <div class="skill-card-icon">
          <i class="${icon}"></i>
        </div>
        <h3 class="skill-card-title">${title}</h3>
      </div>
      <div class="skill-card-body">
        ${skillsHtml}
      </div>
    </div>
  `;
}

/**
 * Initialize skill progress bar animations
 * Called when skills section enters viewport
 */
function animateSkillBars() {
  const progressBars = document.querySelectorAll('.skill-progress-bar');
  
  progressBars.forEach(bar => {
    const progress = bar.dataset.progress || 0;
    bar.style.width = `${progress}%`;
  });
}

/**
 * Reset skill progress bars (for re-animation)
 */
function resetSkillBars() {
  const progressBars = document.querySelectorAll('.skill-progress-bar');
  
  progressBars.forEach(bar => {
    bar.style.width = '0%';
  });
}

// Export for module usage and testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    groupSkillsByCategory,
    renderSkillItem,
    renderSkillCard,
    animateSkillBars,
    resetSkillBars
  };
}

// Expose to window for browser usage
window.skillsModule = {
  groupSkillsByCategory,
  renderSkillItem,
  renderSkillCard,
  animateSkillBars,
  resetSkillBars
};
