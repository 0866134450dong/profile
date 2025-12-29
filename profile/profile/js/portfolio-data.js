/* Portfolio Data Loader */

document.addEventListener('DOMContentLoaded', function() {
  console.log('=== Portfolio Data Loader Started ===');
  loadPersonalData();
  loadProjectsData();
  loadExperienceData();
  console.log('=== Portfolio Data Loader Finished ===');
});

function loadPersonalData() {
  var data = localStorage.getItem('portfolio_personal');
  if (!data) return;
  
  try {
    var personal = JSON.parse(data);
    
    var heroName = document.querySelector('.hero-name .text-gradient');
    if (heroName && personal.name) heroName.textContent = personal.name;
    
    var heroTitle = document.querySelector('.hero-title');
    if (heroTitle && personal.title) heroTitle.textContent = personal.title;
    
    var heroDesc = document.querySelector('.hero-description');
    if (heroDesc && personal.bio) heroDesc.textContent = personal.bio;
    
    var heroAvatar = document.querySelector('.hero-avatar-img');
    if (heroAvatar && personal.avatar) heroAvatar.src = personal.avatar;
    
    var aboutName = document.querySelector('.about-content h3 .text-gradient');
    if (aboutName && personal.name) aboutName.textContent = personal.name;
    
    var aboutImg = document.querySelector('.about-image');
    if (aboutImg && personal.avatar) aboutImg.src = personal.avatar;
    
  } catch(e) { console.log('Personal error:', e); }
}

function loadProjectsData() {
  var container = document.querySelector('#projects .row.g-4');
  if (!container) {
    console.log('Projects container not found!');
    return;
  }
  
  var data = localStorage.getItem('portfolio_projects');
  console.log('Projects localStorage:', data ? 'EXISTS' : 'EMPTY');
  
  var projects = [];
  if (data) {
    try {
      projects = JSON.parse(data);
      console.log('Loaded', projects.length, 'projects from localStorage');
    } catch(e) {
      console.log('Projects parse error:', e);
    }
  }
  
  // Nếu không có dữ liệu từ Admin, không render gì cả (giữ nguyên HTML mặc định)
  if (!projects || projects.length === 0) {
    console.log('No projects in localStorage, keeping default HTML');
    return;
  }
  
  console.log('Rendering', projects.length, 'projects from Admin');
  
  var html = '';
  for (var i = 0; i < projects.length; i++) {
    var p = projects[i];
    var title = p.title || p.name || '';
    var description = p.description || '';
    var imageUrl = p.imageUrl || p.image || '';
    
    if (!title) continue;
    
    var tags = '';
    var techs = p.technologies || p.tech || [];
    if (techs && techs.length) {
      for (var j = 0; j < techs.length; j++) {
        tags += '<span class="project-tag">' + techs[j] + '</span>';
      }
    }
    
    var links = '';
    if (p.githubUrl || p.github) links += '<a href="' + (p.githubUrl || p.github) + '" target="_blank" class="project-link"><i class="bi bi-github"></i></a>';
    if (p.demoUrl || p.demo) links += '<a href="' + (p.demoUrl || p.demo) + '" target="_blank" class="project-link"><i class="bi bi-box-arrow-up-right"></i></a>';
    
    var staggerClass = 'stagger-' + (i % 6);
    var imgTag = imageUrl ? '<img src="' + imageUrl + '" alt="' + title + '">' : '<div style="height:150px;background:#1a1a2e;display:flex;align-items:center;justify-content:center;color:#a855f7;">No Image</div>';
    
    html += '<div class="col-lg-4 col-md-6">' +
      '<div class="project-card animate-on-scroll fade-in-up ' + staggerClass + '">' +
        '<div class="project-image">' +
          imgTag +
          '<div class="project-overlay"><div class="project-links">' + links + '</div></div>' +
        '</div>' +
        '<div class="project-content">' +
          '<h3 class="project-title">' + title + '</h3>' +
          '<p class="project-description">' + description + '</p>' +
          '<div class="project-tags">' + tags + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
  
  if (html) {
    container.innerHTML = html;
    console.log('Projects rendered from Admin data!');
    // Refresh scroll animations để các element mới được observe
    if (window.scrollAnimationsInstance) {
      window.scrollAnimationsInstance.refresh();
    }
  }
}

function loadExperienceData() {
  var container = document.querySelector('#experience .timeline');
  if (!container) {
    console.log('Timeline container not found!');
    return;
  }
  
  var data = localStorage.getItem('portfolio_experience');
  console.log('Experience localStorage:', data ? 'EXISTS' : 'EMPTY');
  
  var experience = [];
  if (data) {
    try {
      experience = JSON.parse(data);
      console.log('Loaded', experience.length, 'experience from localStorage');
    } catch(e) {
      console.log('Experience parse error:', e);
    }
  }
  
  // Nếu không có dữ liệu từ Admin, không render gì cả (giữ nguyên HTML mặc định)
  if (!experience || experience.length === 0) {
    console.log('No experience in localStorage, keeping default HTML');
    return;
  }
  
  console.log('Rendering', experience.length, 'experience from Admin');
  
  var html = '';
  for (var i = 0; i < experience.length; i++) {
    var exp = experience[i];
    var position = exp.position || exp.title || '';
    var company = exp.company || '';
    var period = exp.period || '';
    var description = exp.description || '';
    
    if (!position && !company) continue;
    
    var tags = '';
    if (exp.technologies) {
      for (var j = 0; j < exp.technologies.length; j++) {
        tags += '<span class="timeline-tag">' + exp.technologies[j] + '</span>';
      }
    }
    
    var badges = '';
    if (exp.isCurrent) badges += '<span class="timeline-badge">Current</span>';
    if (exp.isEducation) badges += '<span class="timeline-badge timeline-badge-education">Education</span>';
    
    var icon = exp.isEducation ? 'bi-mortarboard' : 'bi-building';
    var markerClass = exp.isEducation ? 'timeline-marker-education' : '';
    var animClass = (i % 2 === 0) ? 'fade-in-left' : 'fade-in-right';
    
    html += '<div class="timeline-item animate-on-scroll ' + animClass + '">' +
      '<div class="timeline-marker ' + markerClass + '"></div>' +
      '<div class="timeline-content">' +
        '<div class="timeline-header">' +
          '<span class="timeline-date"><i class="bi bi-calendar3 me-2"></i>' + period + '</span>' +
          badges +
        '</div>' +
        '<h3 class="timeline-title">' + position + '</h3>' +
        '<h4 class="timeline-company"><i class="bi ' + icon + ' me-2"></i>' + company + '</h4>' +
        '<p class="timeline-description">' + description + '</p>' +
        (tags ? '<div class="timeline-tags">' + tags + '</div>' : '') +
      '</div>' +
    '</div>';
  }
  
  if (html) {
    container.innerHTML = html;
    console.log('Experience rendered from Admin data!');
    // Refresh scroll animations để các element mới được observe
    if (window.scrollAnimationsInstance) {
      window.scrollAnimationsInstance.refresh();
    }
  }
}
