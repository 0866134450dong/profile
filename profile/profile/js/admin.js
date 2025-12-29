/* ============================================
   Admin Dashboard JavaScript
   ============================================ */

// Storage keys
const STORAGE_KEYS = {
  PERSONAL: 'portfolio_personal',
  SKILLS: 'portfolio_skills',
  PROJECTS: 'portfolio_projects',
  EXPERIENCE: 'portfolio_experience',
  MESSAGES: 'portfolio_messages'
};

// Default data (from config)
const defaultData = {
  personal: {
    name: "Your Name",
    title: "Full-Stack Developer",
    email: "your@email.com",
    phone: "",
    location: "Ho Chi Minh City, Vietnam",
    avatar: "",
    bio: "Đam mê xây dựng các ứng dụng web hiện đại.",
    availableForWork: true,
    social: {
      github: "https://github.com/username",
      linkedin: "https://linkedin.com/in/username",
      twitter: "",
      facebook: ""
    }
  },
  skills: {
    frontend: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React", level: 85 },
      { name: "Vue.js", level: 80 }
    ],
    backend: [
      { name: "Node.js", level: 88 },
      { name: "Python", level: 82 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 78 }
    ],
    tools: [
      { name: "Git", level: 92 },
      { name: "Docker", level: 75 },
      { name: "AWS", level: 70 },
      { name: "Linux", level: 78 },
      { name: "CI/CD", level: 72 }
    ]
  },
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Nền tảng thương mại điện tử full-stack với tính năng thanh toán, quản lý sản phẩm và dashboard admin.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/a855f7?text=E-Commerce",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "https://github.com/username/project1",
      demoUrl: "https://demo.com/project1"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Ứng dụng quản lý công việc với drag-and-drop, real-time collaboration và thông báo.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/3b82f6?text=Task+App",
      technologies: ["Vue.js", "Firebase", "Vuetify"],
      githubUrl: "https://github.com/username/project2",
      demoUrl: "https://demo.com/project2"
    },
    {
      id: 3,
      title: "AI Chat Bot",
      description: "Chatbot thông minh sử dụng NLP để hỗ trợ khách hàng tự động 24/7.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/06b6d4?text=AI+Bot",
      technologies: ["Python", "TensorFlow", "FastAPI"],
      githubUrl: "https://github.com/username/project3",
      demoUrl: "https://demo.com/project3"
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      description: "Dashboard phân tích social media với biểu đồ real-time và báo cáo tự động.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/ec4899?text=Dashboard",
      technologies: ["React", "D3.js", "PostgreSQL"],
      githubUrl: "https://github.com/username/project4",
      demoUrl: "https://demo.com/project4"
    },
    {
      id: 5,
      title: "Fitness Tracker",
      description: "Ứng dụng theo dõi sức khỏe với tích hợp wearable devices và AI coaching.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/10b981?text=Fitness",
      technologies: ["React Native", "Node.js", "GraphQL"],
      githubUrl: "https://github.com/username/project5",
      demoUrl: "https://demo.com/project5"
    },
    {
      id: 6,
      title: "Real Estate Platform",
      description: "Nền tảng bất động sản với bản đồ tương tác, virtual tour và hệ thống đặt lịch.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/f59e0b?text=Real+Estate",
      technologies: ["Next.js", "Prisma", "Mapbox"],
      githubUrl: "https://github.com/username/project6",
      demoUrl: "https://demo.com/project6"
    }
  ],
  experience: [
    {
      id: 1,
      company: "Tech Company ABC",
      position: "Senior Full-Stack Developer",
      period: "2022 - Present",
      description: "Dẫn dắt team phát triển các ứng dụng web enterprise.",
      technologies: ["React", "Node.js", "AWS"],
      isCurrent: true,
      isEducation: false
    }
  ],
  messages: [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      subject: "Project Inquiry",
      message: "Hi, I'm interested in working with you on a new project. Can we schedule a call?",
      date: new Date().toISOString(),
      read: false
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@company.com",
      subject: "Job Opportunity",
      message: "We have an exciting opportunity at our company that matches your skills.",
      date: new Date(Date.now() - 86400000).toISOString(),
      read: false
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@startup.io",
      subject: "Collaboration Request",
      message: "Would you be interested in collaborating on an open-source project?",
      date: new Date(Date.now() - 172800000).toISOString(),
      read: true
    }
  ]
};

/* ========== Data Management ========== */
function getData(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
}

function setData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function initializeData() {
  // Initialize with default data if not exists
  if (!getData(STORAGE_KEYS.PERSONAL)) {
    setData(STORAGE_KEYS.PERSONAL, defaultData.personal);
  }
  if (!getData(STORAGE_KEYS.SKILLS)) {
    setData(STORAGE_KEYS.SKILLS, defaultData.skills);
  }
  if (!getData(STORAGE_KEYS.PROJECTS)) {
    setData(STORAGE_KEYS.PROJECTS, defaultData.projects);
  }
  if (!getData(STORAGE_KEYS.EXPERIENCE)) {
    setData(STORAGE_KEYS.EXPERIENCE, defaultData.experience);
  }
  if (!getData(STORAGE_KEYS.MESSAGES)) {
    setData(STORAGE_KEYS.MESSAGES, defaultData.messages);
  }
}

/* ========== Navigation ========== */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('.content-section');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = link.dataset.section;
      
      // Update active nav
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      // Show section
      sections.forEach(s => s.classList.remove('active'));
      document.getElementById(sectionId)?.classList.add('active');
      
      // Close sidebar on mobile
      document.getElementById('sidebar')?.classList.remove('open');
    });
  });
  
  // Handle links in content that point to sections
  document.querySelectorAll('[data-section]').forEach(el => {
    if (!el.classList.contains('nav-link')) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = el.dataset.section;
        const navLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
        navLink?.click();
      });
    }
  });
}

function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const openBtn = document.getElementById('sidebarOpen');
  const closeBtn = document.getElementById('sidebarClose');
  
  openBtn?.addEventListener('click', () => sidebar?.classList.add('open'));
  closeBtn?.addEventListener('click', () => sidebar?.classList.remove('open'));
}

/* ========== Dashboard ========== */
function updateDashboardStats() {
  const skills = getData(STORAGE_KEYS.SKILLS) || defaultData.skills;
  const projects = getData(STORAGE_KEYS.PROJECTS) || [];
  const experience = getData(STORAGE_KEYS.EXPERIENCE) || [];
  const messages = getData(STORAGE_KEYS.MESSAGES) || [];
  
  const skillCount = (skills.frontend?.length || 0) + 
                     (skills.backend?.length || 0) + 
                     (skills.tools?.length || 0);
  
  document.getElementById('projectCount').textContent = projects.length;
  document.getElementById('skillCount').textContent = skillCount;
  document.getElementById('expCount').textContent = experience.length;
  document.getElementById('msgCount').textContent = messages.length;
  
  // Update message badge
  const unreadCount = messages.filter(m => !m.read).length;
  const badge = document.getElementById('messageBadge');
  if (badge) {
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'inline' : 'none';
  }
}

function loadRecentMessages() {
  const messages = getData(STORAGE_KEYS.MESSAGES) || [];
  const container = document.getElementById('recentMessages');
  if (!container) return;
  
  const recent = messages.slice(0, 3);
  container.innerHTML = recent.map(msg => `
    <div class="message-item ${msg.read ? '' : 'unread'}">
      <div class="message-header">
        <div>
          <div class="message-sender">${escapeHtml(msg.name)}</div>
          <div class="message-email">${escapeHtml(msg.email)}</div>
        </div>
        <div class="message-date">${formatDate(msg.date)}</div>
      </div>
      <div class="message-subject">${escapeHtml(msg.subject || 'No Subject')}</div>
      <div class="message-body">${escapeHtml(msg.message).substring(0, 100)}...</div>
    </div>
  `).join('');
}

/* ========== Personal Info ========== */
function loadPersonalInfo() {
  const data = getData(STORAGE_KEYS.PERSONAL) || defaultData.personal;
  
  document.getElementById('personalName').value = data.name || '';
  document.getElementById('personalTitle').value = data.title || '';
  document.getElementById('personalEmail').value = data.email || '';
  document.getElementById('personalPhone').value = data.phone || '';
  document.getElementById('personalLocation').value = data.location || '';
  document.getElementById('personalAvatar').value = data.avatar || '';
  document.getElementById('personalBio').value = data.bio || '';
  document.getElementById('personalAbout1').value = data.about1 || '';
  document.getElementById('personalAbout2').value = data.about2 || '';
  document.getElementById('personalAvailable').checked = data.availableForWork || false;
  
  // Load avatar preview
  const avatarPreview = document.getElementById('avatarPreview');
  if (avatarPreview && data.avatar) {
    avatarPreview.src = data.avatar;
  }
  
  document.getElementById('socialGithub').value = data.social?.github || '';
  document.getElementById('socialLinkedin').value = data.social?.linkedin || '';
  document.getElementById('socialTwitter').value = data.social?.twitter || '';
  document.getElementById('socialFacebook').value = data.social?.facebook || '';
}

function initPersonalForm() {
  const form = document.getElementById('personalForm');
  const avatarUpload = document.getElementById('avatarUpload');
  const avatarPreview = document.getElementById('avatarPreview');
  const avatarUrlInput = document.getElementById('personalAvatar');
  
  // Handle avatar file upload
  avatarUpload?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        avatarPreview.src = ev.target.result;
        avatarUrlInput.value = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
  
  // Handle avatar URL change
  avatarUrlInput?.addEventListener('change', function() {
    if (this.value) {
      avatarPreview.src = this.value;
    }
  });
  
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const data = {
      name: document.getElementById('personalName').value,
      title: document.getElementById('personalTitle').value,
      email: document.getElementById('personalEmail').value,
      phone: document.getElementById('personalPhone').value,
      location: document.getElementById('personalLocation').value,
      avatar: document.getElementById('personalAvatar').value || avatarPreview.src,
      bio: document.getElementById('personalBio').value,
      about1: document.getElementById('personalAbout1').value,
      about2: document.getElementById('personalAbout2').value,
      availableForWork: document.getElementById('personalAvailable').checked,
      social: {
        github: document.getElementById('socialGithub').value,
        linkedin: document.getElementById('socialLinkedin').value,
        twitter: document.getElementById('socialTwitter').value,
        facebook: document.getElementById('socialFacebook').value
      }
    };
    
    setData(STORAGE_KEYS.PERSONAL, data);
    showToast('Đã lưu thông tin cá nhân!');
  });
}

/* ========== Skills ========== */
function loadSkills() {
  const skills = getData(STORAGE_KEYS.SKILLS) || defaultData.skills;
  
  renderSkillList('frontendSkills', skills.frontend || [], 'frontend');
  renderSkillList('backendSkills', skills.backend || [], 'backend');
  renderSkillList('toolsSkills', skills.tools || [], 'tools');
}

function renderSkillList(containerId, skills, category) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = skills.map((skill, index) => `
    <div class="skill-item" data-index="${index}">
      <div class="skill-item-info">
        <span class="skill-item-name">${escapeHtml(skill.name)}</span>
        <span class="skill-item-level">${skill.level}%</span>
      </div>
      <div class="skill-item-actions">
        <button onclick="editSkill('${category}', ${index})" title="Edit">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="delete" onclick="deleteSkill('${containerId}', ${index})" title="Delete">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
}

window.editSkill = function(category, index) {
  const skills = getData(STORAGE_KEYS.SKILLS) || defaultData.skills;
  const skill = skills[category]?.[index];
  if (!skill) return;
  
  const newName = prompt('Skill Name:', skill.name);
  if (newName === null) return;
  
  const newLevel = prompt('Skill Level (0-100):', skill.level);
  if (newLevel === null) return;
  
  skills[category][index] = {
    name: newName || skill.name,
    level: Math.min(100, Math.max(0, parseInt(newLevel) || skill.level))
  };
  
  setData(STORAGE_KEYS.SKILLS, skills);
  loadSkills();
  showToast('Đã cập nhật kỹ năng!');
};

function initSkillForm() {
  const form = document.getElementById('addSkillForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('skillName').value;
    const category = document.getElementById('skillCategory').value;
    const level = parseInt(document.getElementById('skillLevel').value);
    
    const skills = getData(STORAGE_KEYS.SKILLS) || defaultData.skills;
    
    if (!skills[category]) skills[category] = [];
    skills[category].push({ name, level });
    
    setData(STORAGE_KEYS.SKILLS, skills);
    loadSkills();
    updateDashboardStats();
    form.reset();
    showToast('Đã thêm kỹ năng!');
  });
}

window.deleteSkill = function(containerId, index) {
  const categoryMap = {
    'frontendSkills': 'frontend',
    'backendSkills': 'backend',
    'toolsSkills': 'tools'
  };
  
  const category = categoryMap[containerId];
  const skills = getData(STORAGE_KEYS.SKILLS) || defaultData.skills;
  
  if (skills[category]) {
    skills[category].splice(index, 1);
    setData(STORAGE_KEYS.SKILLS, skills);
    loadSkills();
    updateDashboardStats();
    showToast('Đã xóa kỹ năng!');
  }
};

/* ========== Projects ========== */
function loadProjects() {
  const projects = getData(STORAGE_KEYS.PROJECTS) || [];
  const container = document.getElementById('projectList');
  if (!container) return;
  
  if (projects.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="bi bi-folder"></i><p>No projects yet. Add your first project!</p></div>';
    return;
  }
  
  container.innerHTML = projects.map((project, index) => `
    <div class="project-item">
      <div class="project-item-image" style="background-image: url('${project.imageUrl || 'https://via.placeholder.com/400x250/1a1a2e/a855f7?text=No+Image'}')">
        <label class="image-upload-overlay" title="Change Image">
          <i class="bi bi-camera"></i>
          <input type="file" accept="image/*" onchange="uploadProjectImage(${index}, this)" hidden>
        </label>
      </div>
      <div class="project-item-content">
        <div class="project-item-title">${escapeHtml(project.title)}</div>
        <div class="project-item-desc">${escapeHtml(project.description)}</div>
        <div class="project-item-tags">
          ${(project.technologies || []).map(t => `<span class="project-item-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-item-actions">
          <button class="btn btn-sm btn-outline-primary" onclick="editProject(${index})">
            <i class="bi bi-pencil"></i> Sửa
          </button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteProject(${index})">
            <i class="bi bi-trash"></i> Xóa
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

window.uploadProjectImage = function(index, input) {
  const file = input.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const projects = getData(STORAGE_KEYS.PROJECTS) || [];
    if (projects[index]) {
      projects[index].imageUrl = e.target.result;
      setData(STORAGE_KEYS.PROJECTS, projects);
      loadProjects();
      showToast('Đã cập nhật ảnh dự án!');
    }
  };
  reader.readAsDataURL(file);
};

window.editProject = function(index) {
  const projects = getData(STORAGE_KEYS.PROJECTS) || [];
  const project = projects[index];
  if (!project) return;
  
  // Show edit modal
  showEditProjectModal(project, index);
};

function showEditProjectModal(project, index) {
  // Create modal if not exists
  let modal = document.getElementById('editProjectModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'editProjectModal';
    modal.className = 'admin-modal';
    document.body.appendChild(modal);
  }
  
  modal.innerHTML = `
    <div class="admin-modal-content">
      <div class="admin-modal-header">
        <h3><i class="bi bi-pencil me-2"></i>Chỉnh sửa dự án</h3>
        <button class="admin-modal-close" onclick="closeModal('editProjectModal')">&times;</button>
      </div>
      <div class="admin-modal-body">
        <form id="editProjectForm" class="row g-3">
          <div class="col-12">
            <label class="form-label">Hình ảnh dự án</label>
            <div class="image-preview-container">
              <img src="${project.imageUrl || 'https://via.placeholder.com/400x250/1a1a2e/a855f7?text=No+Image'}" id="editProjectImagePreview" class="image-preview">
              <label class="image-upload-btn">
                <i class="bi bi-upload me-2"></i>Tải ảnh lên
                <input type="file" accept="image/*" id="editProjectImageInput" hidden>
              </label>
            </div>
          </div>
          <div class="col-12">
            <label class="form-label">Tên dự án *</label>
            <input type="text" class="form-control" id="editProjectTitle" value="${escapeHtml(project.title)}" required>
          </div>
          <div class="col-12">
            <label class="form-label">Mô tả *</label>
            <textarea class="form-control" id="editProjectDesc" rows="3" required>${escapeHtml(project.description)}</textarea>
          </div>
          <div class="col-12">
            <label class="form-label">Công nghệ (cách nhau bởi dấu phẩy)</label>
            <input type="text" class="form-control" id="editProjectTech" value="${(project.technologies || []).join(', ')}">
          </div>
          <div class="col-md-6">
            <label class="form-label">Link GitHub</label>
            <input type="url" class="form-control" id="editProjectGithub" value="${project.githubUrl || ''}">
          </div>
          <div class="col-md-6">
            <label class="form-label">Link Demo</label>
            <input type="url" class="form-control" id="editProjectDemo" value="${project.demoUrl || ''}">
          </div>
        </form>
      </div>
      <div class="admin-modal-footer">
        <button class="btn btn-outline-secondary" onclick="closeModal('editProjectModal')">Hủy</button>
        <button class="btn btn-primary" onclick="saveProjectEdit(${index})">
          <i class="bi bi-check-lg me-2"></i>Lưu thay đổi
        </button>
      </div>
    </div>
  `;
  
  modal.classList.add('show');
  
  // Handle image upload preview
  document.getElementById('editProjectImageInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        document.getElementById('editProjectImagePreview').src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
}

window.saveProjectEdit = function(index) {
  const projects = getData(STORAGE_KEYS.PROJECTS) || [];
  
  const imagePreview = document.getElementById('editProjectImagePreview');
  
  projects[index] = {
    ...projects[index],
    title: document.getElementById('editProjectTitle').value,
    description: document.getElementById('editProjectDesc').value,
    imageUrl: imagePreview.src,
    technologies: document.getElementById('editProjectTech').value.split(',').map(t => t.trim()).filter(t => t),
    githubUrl: document.getElementById('editProjectGithub').value,
    demoUrl: document.getElementById('editProjectDemo').value
  };
  
  setData(STORAGE_KEYS.PROJECTS, projects);
  loadProjects();
  closeModal('editProjectModal');
  showToast('Đã cập nhật dự án!');
};

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('show');
};

function initProjectForm() {
  const form = document.getElementById('addProjectForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const project = {
      id: Date.now(),
      title: document.getElementById('projectTitle').value,
      description: document.getElementById('projectDesc').value,
      imageUrl: document.getElementById('projectImage').value,
      technologies: document.getElementById('projectTech').value.split(',').map(t => t.trim()).filter(t => t),
      githubUrl: document.getElementById('projectGithub').value,
      demoUrl: document.getElementById('projectDemo').value
    };
    
    const projects = getData(STORAGE_KEYS.PROJECTS) || [];
    projects.push(project);
    setData(STORAGE_KEYS.PROJECTS, projects);
    
    loadProjects();
    updateDashboardStats();
    form.reset();
    showToast('Đã thêm dự án!');
  });
}

window.deleteProject = function(index) {
  const projects = getData(STORAGE_KEYS.PROJECTS) || [];
  projects.splice(index, 1);
  setData(STORAGE_KEYS.PROJECTS, projects);
  loadProjects();
  updateDashboardStats();
  showToast('Đã xóa dự án!');
};

/* ========== Experience ========== */
function loadExperience() {
  const experience = getData(STORAGE_KEYS.EXPERIENCE) || [];
  const container = document.getElementById('experienceList');
  if (!container) return;
  
  if (experience.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="bi bi-briefcase"></i><p>No experience yet. Add your first experience!</p></div>';
    return;
  }
  
  container.innerHTML = experience.map((exp, index) => `
    <div class="experience-item">
      <div class="experience-item-header">
        <div>
          <div class="experience-item-title">${escapeHtml(exp.position)}</div>
          <div class="experience-item-company">${escapeHtml(exp.company)}</div>
          <div class="experience-item-period">${escapeHtml(exp.period)}</div>
        </div>
        <div>
          ${exp.isCurrent ? '<span class="experience-item-badge">Current</span>' : ''}
          ${exp.isEducation ? '<span class="experience-item-badge education">Education</span>' : ''}
        </div>
      </div>
      <div class="experience-item-desc">${escapeHtml(exp.description)}</div>
      ${exp.technologies?.length ? `
        <div class="project-item-tags mt-2">
          ${exp.technologies.map(t => `<span class="project-item-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
      ` : ''}
      <div class="project-item-actions mt-3">
        <button class="btn btn-sm btn-outline-primary" onclick="editExperience(${index})">
          <i class="bi bi-pencil"></i> Sửa
        </button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteExperience(${index})">
          <i class="bi bi-trash"></i> Xóa
        </button>
      </div>
    </div>
  `).join('');
}

window.editExperience = function(index) {
  const experience = getData(STORAGE_KEYS.EXPERIENCE) || [];
  const exp = experience[index];
  if (!exp) return;
  
  showEditExperienceModal(exp, index);
};

function showEditExperienceModal(exp, index) {
  let modal = document.getElementById('editExpModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'editExpModal';
    modal.className = 'admin-modal';
    document.body.appendChild(modal);
  }
  
  modal.innerHTML = `
    <div class="admin-modal-content">
      <div class="admin-modal-header">
        <h3><i class="bi bi-pencil me-2"></i>Chỉnh sửa kinh nghiệm</h3>
        <button class="admin-modal-close" onclick="closeModal('editExpModal')">&times;</button>
      </div>
      <div class="admin-modal-body">
        <form id="editExpForm" class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Công ty / Trường học *</label>
            <input type="text" class="form-control" id="editExpCompany" value="${escapeHtml(exp.company)}" required>
          </div>
          <div class="col-md-6">
            <label class="form-label">Vị trí / Bằng cấp *</label>
            <input type="text" class="form-control" id="editExpPosition" value="${escapeHtml(exp.position)}" required>
          </div>
          <div class="col-md-6">
            <label class="form-label">Thời gian *</label>
            <input type="text" class="form-control" id="editExpPeriod" value="${escapeHtml(exp.period)}" required>
          </div>
          <div class="col-md-6">
            <label class="form-label">Công nghệ</label>
            <input type="text" class="form-control" id="editExpTech" value="${(exp.technologies || []).join(', ')}">
          </div>
          <div class="col-12">
            <label class="form-label">Mô tả *</label>
            <textarea class="form-control" id="editExpDesc" rows="3" required>${escapeHtml(exp.description)}</textarea>
          </div>
          <div class="col-md-6">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="editExpCurrent" ${exp.isCurrent ? 'checked' : ''}>
              <label class="form-check-label" for="editExpCurrent">Đang làm việc</label>
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="editExpEducation" ${exp.isEducation ? 'checked' : ''}>
              <label class="form-check-label" for="editExpEducation">Học vấn</label>
            </div>
          </div>
        </form>
      </div>
      <div class="admin-modal-footer">
        <button class="btn btn-outline-secondary" onclick="closeModal('editExpModal')">Hủy</button>
        <button class="btn btn-primary" onclick="saveExperienceEdit(${index})">
          <i class="bi bi-check-lg me-2"></i>Lưu thay đổi
        </button>
      </div>
    </div>
  `;
  
  modal.classList.add('show');
}

window.saveExperienceEdit = function(index) {
  const experience = getData(STORAGE_KEYS.EXPERIENCE) || [];
  
  experience[index] = {
    ...experience[index],
    company: document.getElementById('editExpCompany').value,
    position: document.getElementById('editExpPosition').value,
    period: document.getElementById('editExpPeriod').value,
    description: document.getElementById('editExpDesc').value,
    technologies: document.getElementById('editExpTech').value.split(',').map(t => t.trim()).filter(t => t),
    isCurrent: document.getElementById('editExpCurrent').checked,
    isEducation: document.getElementById('editExpEducation').checked
  };
  
  setData(STORAGE_KEYS.EXPERIENCE, experience);
  loadExperience();
  closeModal('editExpModal');
  showToast('Đã cập nhật kinh nghiệm!');
};

function initExperienceForm() {
  const form = document.getElementById('addExpForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const exp = {
      id: Date.now(),
      company: document.getElementById('expCompany').value,
      position: document.getElementById('expPosition').value,
      period: document.getElementById('expPeriod').value,
      description: document.getElementById('expDesc').value,
      technologies: document.getElementById('expTech').value.split(',').map(t => t.trim()).filter(t => t),
      isCurrent: document.getElementById('expCurrent').checked,
      isEducation: document.getElementById('expEducation').checked
    };
    
    const experience = getData(STORAGE_KEYS.EXPERIENCE) || [];
    experience.unshift(exp); // Add to beginning
    setData(STORAGE_KEYS.EXPERIENCE, experience);
    
    loadExperience();
    updateDashboardStats();
    form.reset();
    showToast('Đã thêm kinh nghiệm!');
  });
}

window.deleteExperience = function(index) {
  const experience = getData(STORAGE_KEYS.EXPERIENCE) || [];
  experience.splice(index, 1);
  setData(STORAGE_KEYS.EXPERIENCE, experience);
  loadExperience();
  updateDashboardStats();
  showToast('Đã xóa kinh nghiệm!');
};

/* ========== Messages ========== */
function loadMessages() {
  const messages = getData(STORAGE_KEYS.MESSAGES) || [];
  const container = document.getElementById('allMessages');
  const noMessages = document.getElementById('noMessages');
  
  if (!container) return;
  
  if (messages.length === 0) {
    container.style.display = 'none';
    noMessages.style.display = 'block';
    return;
  }
  
  container.style.display = 'flex';
  noMessages.style.display = 'none';
  
  container.innerHTML = messages.map((msg, index) => `
    <div class="message-item ${msg.read ? '' : 'unread'}">
      <div class="message-header">
        <div>
          <div class="message-sender">${escapeHtml(msg.name)}</div>
          <div class="message-email">${escapeHtml(msg.email)}</div>
        </div>
        <div class="message-date">${formatDate(msg.date)}</div>
      </div>
      <div class="message-subject">${escapeHtml(msg.subject || 'No Subject')}</div>
      <div class="message-body">${escapeHtml(msg.message)}</div>
      <div class="message-actions">
        ${!msg.read ? `<button class="btn btn-sm btn-outline-primary" onclick="markAsRead(${index})">
          <i class="bi bi-check"></i> Đánh dấu đã đọc
        </button>` : ''}
        <a href="mailto:${msg.email}" class="btn btn-sm btn-outline-secondary">
          <i class="bi bi-reply"></i> Trả lời
        </a>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteMessage(${index})">
          <i class="bi bi-trash"></i> Xóa
        </button>
      </div>
    </div>
  `).join('');
}

window.markAsRead = function(index) {
  const messages = getData(STORAGE_KEYS.MESSAGES) || [];
  if (messages[index]) {
    messages[index].read = true;
    setData(STORAGE_KEYS.MESSAGES, messages);
    loadMessages();
    loadRecentMessages();
    updateDashboardStats();
  }
};

window.deleteMessage = function(index) {
  const messages = getData(STORAGE_KEYS.MESSAGES) || [];
  messages.splice(index, 1);
  setData(STORAGE_KEYS.MESSAGES, messages);
  loadMessages();
  loadRecentMessages();
  updateDashboardStats();
  showToast('Đã xóa tin nhắn!');
};

function initDeleteAllMessages() {
  document.getElementById('deleteAllMessages')?.addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn xóa tất cả tin nhắn?')) {
      setData(STORAGE_KEYS.MESSAGES, []);
      loadMessages();
      loadRecentMessages();
      updateDashboardStats();
      showToast('Đã xóa tất cả tin nhắn!');
    }
  });
}

/* ========== Utilities ========== */
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  
  if (diff < 86400000) { // Less than 24 hours
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Just now';
    return `${hours}h ago`;
  }
  
  if (diff < 604800000) { // Less than 7 days
    const days = Math.floor(diff / 86400000);
    return `${days}d ago`;
  }
  
  return date.toLocaleDateString('vi-VN');
}

function showToast(message) {
  const toastEl = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  
  if (toastEl && toastMessage) {
    toastMessage.textContent = message;
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }
}

/* ========== Export Data ========== */
function initSaveAll() {
  document.getElementById('saveAllBtn')?.addEventListener('click', () => {
    const data = {
      personal: getData(STORAGE_KEYS.PERSONAL),
      skills: getData(STORAGE_KEYS.SKILLS),
      projects: getData(STORAGE_KEYS.PROJECTS),
      experience: getData(STORAGE_KEYS.EXPERIENCE)
    };
    
    // Create downloadable JSON
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config.json';
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Đã xuất cấu hình!');
  });
}

/* ========== Initialize ========== */
document.addEventListener('DOMContentLoaded', () => {
  initializeData();
  initNavigation();
  initSidebar();
  
  // Load all data
  updateDashboardStats();
  loadRecentMessages();
  loadPersonalInfo();
  loadSkills();
  loadProjects();
  loadExperience();
  loadMessages();
  loadMusicSettings();
  loadAccountSettings();
  loadBrandingSettings();
  
  // Initialize forms
  initPersonalForm();
  initSkillForm();
  initProjectForm();
  initExperienceForm();
  initDeleteAllMessages();
  initSaveAll();
  initResetData();
  initMusicForm();
  initAccountForms();
  initLogout();
  initBrandingForm();
});

/* ========== Reset Data ========== */
function initResetData() {
  document.getElementById('resetDataBtn')?.addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn khôi phục tất cả dữ liệu về mặc định? Thao tác này không thể hoàn tác.')) {
      // Clear all localStorage
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      
      // Re-initialize with defaults
      initializeData();
      
      // Reload all sections
      updateDashboardStats();
      loadRecentMessages();
      loadPersonalInfo();
      loadSkills(); 
      loadProjects();
      loadExperience();
      loadMessages();
      
      showToast('Đã khôi phục dữ liệu mặc định!');
    }
  });
}

/* ========== Music Settings ========== */
const MUSIC_STORAGE_KEY = 'portfolio_music';

function loadMusicSettings() {
  const musicData = getMusicData();
  
  document.getElementById('musicEnabled').checked = musicData.enabled !== false;
  document.getElementById('musicUrl').value = musicData.url || '';
  document.getElementById('soundcloudUrl').value = musicData.soundcloudUrl || '';
  document.getElementById('musicVolume').value = (musicData.volume || 0.3) * 100;
  document.getElementById('volumeValue').textContent = Math.round((musicData.volume || 0.3) * 100);
  document.getElementById('musicAutoplay').checked = musicData.autoplay || false;
  
  // Update preview based on type
  const preview = document.getElementById('musicPreview');
  const scContainer = document.getElementById('soundcloudPreviewContainer');
  const scWidget = document.getElementById('soundcloudWidget');
  const previewIcon = document.getElementById('musicPreviewIcon');
  
  if (musicData.soundcloudUrl) {
    // Show SoundCloud widget
    const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(musicData.soundcloudUrl)}&color=%23a855f7&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;
    scWidget.src = embedUrl;
    scContainer.style.display = 'block';
    preview.style.display = 'none';
    previewIcon.style.display = 'none';
  } else if (musicData.url) {
    // Show regular audio player
    preview.src = musicData.url;
    scContainer.style.display = 'none';
    preview.style.display = 'block';
    previewIcon.style.display = 'block';
  }
}

function getMusicData() {
  try {
    const data = localStorage.getItem(MUSIC_STORAGE_KEY);
    return data ? JSON.parse(data) : {
      enabled: true,
      url: '',
      soundcloudUrl: '',
      volume: 0.3,
      autoplay: false
    };
  } catch (e) {
    return {
      enabled: true,
      url: '',
      soundcloudUrl: '',
      volume: 0.3,
      autoplay: false
    };
  }
}

function saveMusicData(data) {
  try {
    const jsonData = JSON.stringify(data);
    
    // Check if data is too large (localStorage limit is ~5MB)
    if (jsonData.length > 4 * 1024 * 1024) { // 4MB warning threshold
      console.warn('Music data is very large:', (jsonData.length / 1024 / 1024).toFixed(2) + 'MB');
    }
    
    localStorage.setItem(MUSIC_STORAGE_KEY, jsonData);
    console.log('Music data saved successfully, size:', (jsonData.length / 1024).toFixed(2) + 'KB');
    return true;
  } catch (e) {
    console.error('Could not save music data:', e);
    if (e.name === 'QuotaExceededError') {
      showToast('File nhạc quá lớn! Vui lòng sử dụng URL thay vì upload file, hoặc chọn file nhỏ hơn.');
    } else {
      showToast('Lỗi lưu nhạc: ' + e.message);
    }
    return false;
  }
}

function initMusicForm() {
  const form = document.getElementById('musicForm');
  const volumeSlider = document.getElementById('musicVolume');
  const volumeValue = document.getElementById('volumeValue');
  const musicUpload = document.getElementById('musicUpload');
  const musicUrl = document.getElementById('musicUrl');
  const soundcloudUrl = document.getElementById('soundcloudUrl');
  const loadSoundcloudBtn = document.getElementById('loadSoundcloudBtn');
  const preview = document.getElementById('musicPreview');
  const scContainer = document.getElementById('soundcloudPreviewContainer');
  const scWidget = document.getElementById('soundcloudWidget');
  const previewIcon = document.getElementById('musicPreviewIcon');
  const testBtn = document.getElementById('testMusicBtn');
  const sampleMusic = document.getElementById('sampleMusic');
  
  // Load SoundCloud button
  loadSoundcloudBtn?.addEventListener('click', function() {
    const url = soundcloudUrl.value.trim();
    if (!url) {
      showToast('Vui lòng nhập link SoundCloud!');
      return;
    }
    
    if (!url.includes('soundcloud.com')) {
      showToast('Link không hợp lệ! Vui lòng nhập link SoundCloud.');
      return;
    }
    
    // Create embed URL
    const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23a855f7&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;
    
    // Show SoundCloud widget preview
    scWidget.src = embedUrl;
    scContainer.style.display = 'block';
    preview.style.display = 'none';
    previewIcon.style.display = 'none';
    
    // Clear MP3 URL since we're using SoundCloud
    musicUrl.value = '';
    
    showToast('Đã tải nhạc SoundCloud! Nhấn "Lưu cài đặt" để áp dụng.');
  });
  
  // Sample music dropdown
  sampleMusic?.addEventListener('change', function() {
    if (this.value) {
      musicUrl.value = this.value;
      soundcloudUrl.value = ''; // Clear SoundCloud
      
      // Show regular audio preview
      preview.src = this.value;
      scContainer.style.display = 'none';
      preview.style.display = 'block';
      previewIcon.style.display = 'block';
      
      showToast('Đã chọn nhạc mẫu! Nhấn "Nghe thử" để kiểm tra.');
    }
  });
  
  // Volume slider
  volumeSlider?.addEventListener('input', function() {
    volumeValue.textContent = this.value;
    if (preview) {
      preview.volume = this.value / 100;
    }
  });
  
  // File upload
  musicUpload?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        showToast('File quá lớn! Vui lòng chọn file nhỏ hơn 10MB.');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = function(ev) {
        musicUrl.value = ev.target.result;
        soundcloudUrl.value = ''; // Clear SoundCloud
        
        // Show regular audio preview
        preview.src = ev.target.result;
        scContainer.style.display = 'none';
        preview.style.display = 'block';
        previewIcon.style.display = 'block';
        
        showToast('Đã tải nhạc lên! Nhấn "Lưu cài đặt" để áp dụng.');
      };
      reader.readAsDataURL(file);
    }
  });
  
  // URL change
  musicUrl?.addEventListener('change', function() {
    const url = this.value.trim();
    if (url) {
      soundcloudUrl.value = ''; // Clear SoundCloud
      preview.src = url;
      scContainer.style.display = 'none';
      preview.style.display = 'block';
      previewIcon.style.display = 'block';
    }
  });
  
  // Test button
  testBtn?.addEventListener('click', function() {
    // Check if using SoundCloud
    if (scContainer.style.display !== 'none') {
      showToast('Sử dụng player SoundCloud bên trên để nghe thử!');
      return;
    }
    
    if (preview) {
      if (preview.paused) {
        preview.play();
        this.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Dừng';
      } else {
        preview.pause();
        this.innerHTML = '<i class="bi bi-play-fill me-1"></i>Nghe thử';
      }
    }
  });
  
  // Preview ended
  preview?.addEventListener('ended', function() {
    testBtn.innerHTML = '<i class="bi bi-play-fill me-1"></i>Nghe thử';
  });
  
  // Form submit
  form?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const musicUrlValue = document.getElementById('musicUrl').value;
    const soundcloudUrlValue = document.getElementById('soundcloudUrl').value;
    
    // Warn if using base64 and it's large
    if (musicUrlValue && musicUrlValue.startsWith('data:') && musicUrlValue.length > 1024 * 1024) {
      console.warn('Large base64 music file:', (musicUrlValue.length / 1024 / 1024).toFixed(2) + 'MB');
    }
    
    const data = {
      enabled: document.getElementById('musicEnabled').checked,
      url: musicUrlValue,
      soundcloudUrl: soundcloudUrlValue,
      volume: document.getElementById('musicVolume').value / 100,
      autoplay: document.getElementById('musicAutoplay').checked
    };
    
    const saved = saveMusicData(data);
    if (saved) {
      showToast('Đã lưu cài đặt nhạc nền! Refresh trang index để áp dụng.');
    }
  });
}


/* ========== Logout ========== */
function initLogout() {
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
      if (typeof Auth !== 'undefined') {
        Auth.logout();
      }
      window.location.href = 'login.html';
    }
  });
}

/* ========== Account Settings ========== */
function loadAccountSettings() {
  // Load current username
  try {
    const creds = localStorage.getItem('portfolio_admin_credentials');
    if (creds) {
      const parsed = JSON.parse(creds);
      document.getElementById('currentUsername').value = parsed.username || 'admin';
    }
  } catch (e) {
    document.getElementById('currentUsername').value = 'admin';
  }
  
  // Load session info
  try {
    const session = localStorage.getItem('portfolio_admin_session');
    if (session) {
      const parsed = JSON.parse(session);
      const loginTime = new Date(parsed.loginTime);
      const expireTime = new Date(parsed.expiresAt);
      
      document.getElementById('sessionLoginTime').textContent = formatDateTime(loginTime);
      document.getElementById('sessionExpireTime').textContent = formatDateTime(expireTime);
    }
  } catch (e) {}
}

function formatDateTime(date) {
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function initAccountForms() {
  // Change Password Form
  const passwordForm = document.getElementById('changePasswordForm');
  passwordForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validate
    if (newPassword !== confirmPassword) {
      showToast('Mật khẩu xác nhận không khớp!');
      return;
    }
    
    if (newPassword.length < 6) {
      showToast('Mật khẩu mới phải có ít nhất 6 ký tự!');
      return;
    }
    
    // Change password
    if (typeof Auth !== 'undefined') {
      const result = Auth.changePassword(currentPassword, newPassword);
      showToast(result.message);
      
      if (result.success) {
        passwordForm.reset();
      }
    } else {
      showToast('Lỗi hệ thống!');
    }
  });
  
  // Change Username Form
  const usernameForm = document.getElementById('changeUsernameForm');
  usernameForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newUsername = document.getElementById('newUsername').value.trim();
    const password = document.getElementById('usernamePassword').value;
    
    // Validate
    if (newUsername.length < 3) {
      showToast('Tên đăng nhập phải có ít nhất 3 ký tự!');
      return;
    }
    
    // Change username
    if (typeof Auth !== 'undefined') {
      const result = Auth.changeUsername(newUsername, password);
      showToast(result.message);
      
      if (result.success) {
        document.getElementById('currentUsername').value = newUsername;
        document.getElementById('newUsername').value = '';
        document.getElementById('usernamePassword').value = '';
      }
    } else {
      showToast('Lỗi hệ thống!');
    }
  });
}


/* ========== Branding Settings (Logo, Favicon, Title) ========== */
const BRANDING_STORAGE_KEY = 'portfolio_branding';

function getBrandingData() {
  try {
    const data = localStorage.getItem(BRANDING_STORAGE_KEY);
    return data ? JSON.parse(data) : getDefaultBranding();
  } catch (e) {
    return getDefaultBranding();
  }
}

function getDefaultBranding() {
  return {
    logoType: 'text',
    logoText: '<Dev />',
    logoUrl: '',
    faviconUrl: '',
    siteTitle: 'Your Name | Full-Stack Developer'
  };
}

function saveBrandingData(data) {
  try {
    localStorage.setItem(BRANDING_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Could not save branding data:', e);
    return false;
  }
}

function loadBrandingSettings() {
  const data = getBrandingData();
  
  // Logo type
  const logoType = document.getElementById('logoType');
  if (logoType) logoType.value = data.logoType || 'text';
  
  // Logo text
  const logoText = document.getElementById('logoText');
  if (logoText) logoText.value = data.logoText || '<Dev />';
  
  // Logo URL
  const logoUrl = document.getElementById('logoUrl');
  if (logoUrl) logoUrl.value = data.logoUrl || '';
  
  // Favicon URL
  const faviconUrl = document.getElementById('faviconUrl');
  if (faviconUrl) faviconUrl.value = data.faviconUrl || '';
  
  // Site title
  const siteTitle = document.getElementById('siteTitle');
  if (siteTitle) siteTitle.value = data.siteTitle || '';
  
  // Update previews
  updateLogoPreview();
  updateFaviconPreview();
  toggleLogoSettings();
}

function updateLogoPreview() {
  const logoType = document.getElementById('logoType')?.value || 'text';
  const logoText = document.getElementById('logoText')?.value || '<Dev />';
  const logoUrl = document.getElementById('logoUrl')?.value || '';
  
  const previewText = document.getElementById('logoPreviewText');
  const previewImg = document.getElementById('logoPreviewImg');
  
  if (logoType === 'text') {
    if (previewText) {
      previewText.textContent = logoText;
      previewText.style.display = 'block';
    }
    if (previewImg) previewImg.style.display = 'none';
  } else {
    if (previewText) previewText.style.display = 'none';
    if (previewImg && logoUrl) {
      previewImg.src = logoUrl;
      previewImg.style.display = 'block';
    }
  }
}

function updateFaviconPreview() {
  const faviconUrl = document.getElementById('faviconUrl')?.value || '';
  const previewImg = document.getElementById('faviconPreviewImg');
  
  if (previewImg && faviconUrl) {
    previewImg.src = faviconUrl;
  }
}

function toggleLogoSettings() {
  const logoType = document.getElementById('logoType')?.value || 'text';
  const textSettings = document.getElementById('logoTextSettings');
  const imageSettings = document.getElementById('logoImageSettings');
  
  if (logoType === 'text') {
    if (textSettings) textSettings.style.display = 'block';
    if (imageSettings) imageSettings.style.display = 'none';
  } else {
    if (textSettings) textSettings.style.display = 'none';
    if (imageSettings) imageSettings.style.display = 'block';
  }
}

function initBrandingForm() {
  const form = document.getElementById('brandingForm');
  const logoType = document.getElementById('logoType');
  const logoText = document.getElementById('logoText');
  const logoUrl = document.getElementById('logoUrl');
  const logoUpload = document.getElementById('logoUpload');
  const faviconUrl = document.getElementById('faviconUrl');
  const faviconUpload = document.getElementById('faviconUpload');
  const resetBtn = document.getElementById('resetBrandingBtn');
  
  // Logo type change
  logoType?.addEventListener('change', function() {
    toggleLogoSettings();
    updateLogoPreview();
  });
  
  // Logo text change
  logoText?.addEventListener('input', updateLogoPreview);
  
  // Logo URL change
  logoUrl?.addEventListener('change', updateLogoPreview);
  
  // Logo upload
  logoUpload?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 500 * 1024) {
        showToast('File quá lớn! Vui lòng chọn file nhỏ hơn 500KB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = function(ev) {
        logoUrl.value = ev.target.result;
        updateLogoPreview();
      };
      reader.readAsDataURL(file);
    }
  });
  
  // Favicon URL change
  faviconUrl?.addEventListener('change', updateFaviconPreview);
  
  // Favicon upload
  faviconUpload?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 100 * 1024) {
        showToast('File quá lớn! Favicon nên nhỏ hơn 100KB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = function(ev) {
        faviconUrl.value = ev.target.result;
        updateFaviconPreview();
      };
      reader.readAsDataURL(file);
    }
  });
  
  // Reset branding
  resetBtn?.addEventListener('click', function() {
    if (confirm('Khôi phục logo và favicon về mặc định?')) {
      localStorage.removeItem(BRANDING_STORAGE_KEY);
      loadBrandingSettings();
      showToast('Đã khôi phục mặc định!');
    }
  });
  
  // Form submit
  form?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const data = {
      logoType: document.getElementById('logoType')?.value || 'text',
      logoText: document.getElementById('logoText')?.value || '<Dev />',
      logoUrl: document.getElementById('logoUrl')?.value || '',
      faviconUrl: document.getElementById('faviconUrl')?.value || '',
      siteTitle: document.getElementById('siteTitle')?.value || ''
    };
    
    if (saveBrandingData(data)) {
      showToast('Đã lưu cài đặt logo! Refresh trang index để xem thay đổi.');
    } else {
      showToast('Lỗi khi lưu cài đặt!');
    }
  });
}
