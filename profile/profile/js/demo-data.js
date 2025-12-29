/* ============================================
   Demo Data for Portfolio Website
   Tự động load demo data vào localStorage
   Bạn có thể sửa trực tiếp trong file này
   ============================================ */

const DEMO_DATA = {
  // ========== THÔNG TIN CÁ NHÂN ==========
  personal: {
    name: "Nguyễn Văn A",
    title: "Full-Stack Developer",
    bio: "Đam mê xây dựng các ứng dụng web hiện đại, tối ưu và thân thiện với người dùng. Chuyên về React, Node.js và Cloud Technologies. Với hơn 5 năm kinh nghiệm, tôi đã tham gia phát triển nhiều dự án từ startup đến enterprise.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    location: "Ho Chi Minh City, Vietnam",
    email: "nguyenvana@email.com",
    phone: "+84 123 456 789",
    social: {
      github: "https://github.com/nguyenvana",
      linkedin: "https://linkedin.com/in/nguyenvana",
      twitter: "https://twitter.com/nguyenvana",
      facebook: "https://facebook.com/nguyenvana"
    }
  },

  // ========== KỸ NĂNG ==========
  skills: {
    frontend: [
      { name: "HTML5", level: 95 },
      { name: "CSS3 / SASS", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "React", level: 90 },
      { name: "Vue.js", level: 80 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 88 }
    ],
    backend: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 85 },
      { name: "Python", level: 82 },
      { name: "Django", level: 75 },
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 78 },
      { name: "Redis", level: 70 },
      { name: "GraphQL", level: 75 }
    ],
    tools: [
      { name: "Git / GitHub", level: 92 },
      { name: "Docker", level: 78 },
      { name: "AWS", level: 75 },
      { name: "Linux", level: 80 },
      { name: "CI/CD", level: 72 },
      { name: "Figma", level: 70 },
      { name: "Jest / Testing", level: 80 },
      { name: "Webpack / Vite", level: 75 }
    ]
  },

  // ========== DỰ ÁN ==========
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Nền tảng thương mại điện tử full-stack với tính năng thanh toán online, quản lý sản phẩm, giỏ hàng và dashboard admin. Hỗ trợ đa ngôn ngữ và responsive design.",
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
      githubUrl: "https://github.com/nguyenvana/ecommerce",
      demoUrl: "https://demo-ecommerce.vercel.app",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Ứng dụng quản lý công việc với drag-and-drop, real-time collaboration, thông báo push và tích hợp calendar. Hỗ trợ team workspace.",
      imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      technologies: ["Vue.js", "Firebase", "Vuetify", "PWA"],
      githubUrl: "https://github.com/nguyenvana/taskmanager",
      demoUrl: "https://demo-tasks.vercel.app",
      featured: true
    },
    {
      id: 3,
      title: "AI Chat Assistant",
      description: "Chatbot thông minh sử dụng GPT API để hỗ trợ khách hàng tự động 24/7. Có khả năng học từ conversations và tích hợp với CRM.",
      imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      technologies: ["Python", "FastAPI", "OpenAI", "PostgreSQL"],
      githubUrl: "https://github.com/nguyenvana/ai-chat",
      demoUrl: "https://demo-aichat.vercel.app",
      featured: true
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      description: "Dashboard phân tích social media với biểu đồ real-time, báo cáo tự động và scheduled posting. Hỗ trợ Facebook, Instagram, Twitter.",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      technologies: ["React", "D3.js", "Node.js", "PostgreSQL"],
      githubUrl: "https://github.com/nguyenvana/social-dashboard",
      demoUrl: "https://demo-social.vercel.app",
      featured: false
    },
    {
      id: 5,
      title: "Fitness Tracker Mobile",
      description: "Ứng dụng theo dõi sức khỏe với tích hợp wearable devices, AI coaching, meal planning và workout tracking. Cross-platform iOS/Android.",
      imageUrl: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=400&fit=crop",
      technologies: ["React Native", "Node.js", "GraphQL", "MongoDB"],
      githubUrl: "https://github.com/nguyenvana/fitness-app",
      demoUrl: "",
      featured: false
    },
    {
      id: 6,
      title: "Real Estate Platform",
      description: "Nền tảng bất động sản với bản đồ tương tác, virtual tour 360°, hệ thống đặt lịch xem nhà và chat với môi giới.",
      imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
      technologies: ["Next.js", "Prisma", "Mapbox", "Three.js"],
      githubUrl: "https://github.com/nguyenvana/realestate",
      demoUrl: "https://demo-realestate.vercel.app",
      featured: false
    },
    {
      id: 7,
      title: "Learning Management System",
      description: "Hệ thống quản lý học tập online với video streaming, quiz, certificate và progress tracking. Hỗ trợ live class.",
      imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
      technologies: ["React", "Django", "PostgreSQL", "AWS S3"],
      githubUrl: "https://github.com/nguyenvana/lms",
      demoUrl: "https://demo-lms.vercel.app",
      featured: false
    },
    {
      id: 8,
      title: "Restaurant POS System",
      description: "Hệ thống POS cho nhà hàng với order management, kitchen display, inventory tracking và báo cáo doanh thu.",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
      technologies: ["Vue.js", "Express", "MongoDB", "Socket.io"],
      githubUrl: "https://github.com/nguyenvana/restaurant-pos",
      demoUrl: "",
      featured: false
    },
    {
      id: 9,
      title: "Crypto Portfolio Tracker",
      description: "Ứng dụng theo dõi portfolio crypto với real-time price, alerts, news aggregation và phân tích kỹ thuật.",
      imageUrl: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&h=400&fit=crop",
      technologies: ["React", "Node.js", "WebSocket", "Chart.js"],
      githubUrl: "https://github.com/nguyenvana/crypto-tracker",
      demoUrl: "https://demo-crypto.vercel.app",
      featured: false
    }
  ],

  // ========== KINH NGHIỆM LÀM VIỆC ==========
  experience: [
    {
      id: 1,
      position: "Senior Full-Stack Developer",
      company: "FPT Software",
      period: "2022 - Hiện tại",
      description: "Dẫn dắt team 8 người phát triển các ứng dụng web enterprise cho khách hàng Nhật Bản và Mỹ. Thiết kế kiến trúc microservices, mentoring junior developers, và tối ưu hóa performance cho hệ thống phục vụ hàng triệu users.",
      technologies: ["React", "Node.js", "AWS", "Docker", "Kubernetes"],
      isCurrent: true,
      isEducation: false
    },
    {
      id: 2,
      position: "Full-Stack Developer",
      company: "VNG Corporation",
      period: "2020 - 2022",
      description: "Phát triển và maintain các sản phẩm gaming và social platform. Làm việc với team đa quốc gia, implement CI/CD pipeline và best practices. Tham gia phát triển ZaloPay và Zalo Mini App.",
      technologies: ["Vue.js", "Python", "PostgreSQL", "GCP", "Redis"],
      isCurrent: false,
      isEducation: false
    },
    {
      id: 3,
      position: "Frontend Developer",
      company: "Tiki Corporation",
      period: "2018 - 2020",
      description: "Phát triển giao diện người dùng cho nền tảng e-commerce. Chuyên về responsive design, animations, và tối ưu hóa UX. Làm việc với designers để implement pixel-perfect designs cho mobile app.",
      technologies: ["JavaScript", "React", "SASS", "Redux", "Jest"],
      isCurrent: false,
      isEducation: false
    },
    {
      id: 4,
      position: "Junior Developer",
      company: "Nashtech Vietnam",
      period: "2017 - 2018",
      description: "Bắt đầu sự nghiệp với vai trò junior developer. Học hỏi best practices, tham gia các dự án outsource cho khách hàng UK. Phát triển kỹ năng teamwork và communication.",
      technologies: ["C#", ".NET", "SQL Server", "Angular"],
      isCurrent: false,
      isEducation: false
    },
    {
      id: 5,
      position: "Cử nhân Khoa học Máy tính",
      company: "Đại học Bách Khoa TP.HCM",
      period: "2013 - 2017",
      description: "Tốt nghiệp loại Giỏi với chuyên ngành Công nghệ phần mềm. Tham gia nhiều cuộc thi lập trình (ACM-ICPC), các dự án nghiên cứu về AI/ML và là thành viên CLB IT.",
      technologies: ["Algorithms", "Data Structures", "Software Engineering", "AI/ML"],
      isCurrent: false,
      isEducation: true
    }
  ],

  // ========== CHỨNG CHỈ ==========
  certifications: [
    {
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialUrl: "https://aws.amazon.com/certification/"
    },
    {
      name: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      date: "2022",
      credentialUrl: "https://cloud.google.com/certification/"
    },
    {
      name: "Meta Front-End Developer",
      issuer: "Meta (Coursera)",
      date: "2022",
      credentialUrl: "https://coursera.org/professional-certificates/meta-front-end-developer"
    }
  ]
};

// ========== TỰ ĐỘNG LOAD DEMO DATA ==========
function loadDemoData() {
  const STORAGE_KEYS = {
    PERSONAL: 'portfolio_personal',
    SKILLS: 'portfolio_skills',
    PROJECTS: 'portfolio_projects',
    EXPERIENCE: 'portfolio_experience'
  };

  // Chỉ load demo data nếu chưa có data trong localStorage
  if (!localStorage.getItem(STORAGE_KEYS.PERSONAL)) {
    localStorage.setItem(STORAGE_KEYS.PERSONAL, JSON.stringify(DEMO_DATA.personal));
    console.log('✅ Demo personal data loaded');
  }
  if (!localStorage.getItem(STORAGE_KEYS.SKILLS)) {
    localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(DEMO_DATA.skills));
    console.log('✅ Demo skills data loaded');
  }
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEMO_DATA.projects));
    console.log('✅ Demo projects data loaded');
  }
  if (!localStorage.getItem(STORAGE_KEYS.EXPERIENCE)) {
    localStorage.setItem(STORAGE_KEYS.EXPERIENCE, JSON.stringify(DEMO_DATA.experience));
    console.log('✅ Demo experience data loaded');
  }
}

// Load ngay khi script được load
loadDemoData();

// Không gọi initPortfolioData ở đây vì nó sẽ được gọi khi DOMContentLoaded

// Export để có thể reset data
function resetDemoData() {
  const STORAGE_KEYS = {
    PERSONAL: 'portfolio_personal',
    SKILLS: 'portfolio_skills',
    PROJECTS: 'portfolio_projects',
    EXPERIENCE: 'portfolio_experience'
  };

  localStorage.setItem(STORAGE_KEYS.PERSONAL, JSON.stringify(DEMO_DATA.personal));
  localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(DEMO_DATA.skills));
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEMO_DATA.projects));
  localStorage.setItem(STORAGE_KEYS.EXPERIENCE, JSON.stringify(DEMO_DATA.experience));

  console.log('🔄 Demo data reset successfully! Refresh page to see changes.');
  location.reload();
}

// Expose to window
window.resetDemoData = resetDemoData;
window.DEMO_DATA = DEMO_DATA;
