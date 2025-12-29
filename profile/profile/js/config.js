/* ============================================
   Portfolio Configuration
   Edit this file to customize your portfolio
   ============================================ */

const portfolioConfig = {
  
  /* ========== Personal Information ========== */
  // Update these with your own details
  personal: {
    name: "Your Name",
    title: "Full-Stack Developer",
    avatar: "https://via.placeholder.com/280x280/1a1a2e/a855f7?text=Avatar",
    // Replace with your actual avatar image path: "assets/images/avatar.jpg"
    
    bio: `Đam mê xây dựng các ứng dụng web hiện đại, tối ưu và thân thiện với người dùng. 
          Chuyên về React, Node.js và Cloud Technologies.`,
    
    location: "Ho Chi Minh City, Vietnam",
    email: "your@email.com",
    phone: "+84 xxx xxx xxx", // Optional
    
    // Set to true if available for work
    availableForWork: true,
    
    // Languages you speak
    languages: ["Vietnamese", "English"],
    
    // Social media links (leave empty string if not applicable)
    social: {
      github: "https://github.com/username",
      linkedin: "https://linkedin.com/in/username",
      twitter: "https://twitter.com/username",
      facebook: "https://facebook.com/username",
      instagram: "", // Leave empty if not used
      youtube: ""
    },
    
    // CV/Resume download link
    cvUrl: "#" // Replace with actual CV file path
  },
  
  /* ========== Skills ========== */
  // Organize your skills by category
  // level: 0-100 (percentage)
  skills: {
    frontend: [
      { name: "HTML5", level: 95, icon: "devicon-html5-plain colored" },
      { name: "CSS3 / SASS", level: 90, icon: "devicon-css3-plain colored" },
      { name: "JavaScript", level: 88, icon: "devicon-javascript-plain colored" },
      { name: "React", level: 85, icon: "devicon-react-original colored" },
      { name: "Vue.js", level: 80, icon: "devicon-vuejs-plain colored" }
    ],
    backend: [
      { name: "Node.js", level: 88, icon: "devicon-nodejs-plain colored" },
      { name: "Python", level: 82, icon: "devicon-python-plain colored" },
      { name: "Express.js", level: 85, icon: "devicon-express-original" },
      { name: "MongoDB", level: 80, icon: "devicon-mongodb-plain colored" },
      { name: "PostgreSQL", level: 78, icon: "devicon-postgresql-plain colored" }
    ],
    tools: [
      { name: "Git / GitHub", level: 92, icon: "devicon-git-plain colored" },
      { name: "Docker", level: 75, icon: "devicon-docker-plain colored" },
      { name: "AWS", level: 70, icon: "devicon-amazonwebservices-original colored" },
      { name: "Linux", level: 78, icon: "devicon-linux-plain" },
      { name: "CI/CD", level: 72, icon: "devicon-github-original" }
    ]
  },
  
  /* ========== Tech Stack Icons (About Section) ========== */
  // Icons displayed in the About section
  techStack: [
    { name: "HTML5", icon: "devicon-html5-plain colored" },
    { name: "CSS3", icon: "devicon-css3-plain colored" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "TypeScript", icon: "devicon-typescript-plain colored" },
    { name: "React", icon: "devicon-react-original colored" },
    { name: "Vue.js", icon: "devicon-vuejs-plain colored" },
    { name: "Node.js", icon: "devicon-nodejs-plain colored" },
    { name: "Python", icon: "devicon-python-plain colored" },
    { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
    { name: "Git", icon: "devicon-git-plain colored" },
    { name: "Docker", icon: "devicon-docker-plain colored" }
  ],
  
  /* ========== Projects ========== */
  // Add your projects here
  projects: [
    {
      title: "E-Commerce Platform",
      description: "Nền tảng thương mại điện tử full-stack với tính năng thanh toán, quản lý sản phẩm và dashboard admin.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/a855f7?text=Project+1",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "https://github.com/username/project1",
      demoUrl: "https://demo.com/project1"
    },
    {
      title: "Task Management App",
      description: "Ứng dụng quản lý công việc với drag-and-drop, real-time collaboration và thông báo.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/3b82f6?text=Project+2",
      technologies: ["Vue.js", "Firebase", "Vuetify"],
      githubUrl: "https://github.com/username/project2",
      demoUrl: "https://demo.com/project2"
    },
    {
      title: "AI Chat Bot",
      description: "Chatbot thông minh sử dụng NLP để hỗ trợ khách hàng tự động 24/7.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/06b6d4?text=Project+3",
      technologies: ["Python", "TensorFlow", "FastAPI"],
      githubUrl: "https://github.com/username/project3",
      demoUrl: "https://demo.com/project3"
    },
    {
      title: "Social Media Dashboard",
      description: "Dashboard phân tích social media với biểu đồ real-time và báo cáo tự động.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/ec4899?text=Project+4",
      technologies: ["React", "D3.js", "PostgreSQL"],
      githubUrl: "https://github.com/username/project4",
      demoUrl: "https://demo.com/project4"
    },
    {
      title: "Fitness Tracker",
      description: "Ứng dụng theo dõi sức khỏe với tích hợp wearable devices và AI coaching.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/10b981?text=Project+5",
      technologies: ["React Native", "Node.js", "GraphQL"],
      githubUrl: "https://github.com/username/project5",
      demoUrl: "https://demo.com/project5"
    },
    {
      title: "Real Estate Platform",
      description: "Nền tảng bất động sản với bản đồ tương tác, virtual tour và hệ thống đặt lịch.",
      imageUrl: "https://via.placeholder.com/400x250/1a1a2e/f59e0b?text=Project+6",
      technologies: ["Next.js", "Prisma", "Mapbox"],
      githubUrl: "https://github.com/username/project6",
      demoUrl: "https://demo.com/project6"
    }
  ],
  
  /* ========== Experience ========== */
  // Add your work experience (most recent first)
  experience: [
    {
      company: "Tech Company ABC",
      position: "Senior Full-Stack Developer",
      period: "2022 - Present",
      description: "Dẫn dắt team phát triển các ứng dụng web enterprise. Thiết kế kiến trúc microservices, mentoring junior developers, và tối ưu hóa performance cho hệ thống phục vụ hàng triệu users.",
      technologies: ["React", "Node.js", "AWS", "Docker"],
      isCurrent: true
    },
    {
      company: "Startup XYZ",
      position: "Full-Stack Developer",
      period: "2020 - 2022",
      description: "Phát triển MVP cho nhiều sản phẩm startup. Làm việc trực tiếp với founders để biến ý tưởng thành sản phẩm thực tế. Xây dựng CI/CD pipeline và implement best practices.",
      technologies: ["Vue.js", "Python", "PostgreSQL", "GCP"]
    },
    {
      company: "Digital Agency DEF",
      position: "Frontend Developer",
      period: "2018 - 2020",
      description: "Phát triển giao diện người dùng cho các dự án client đa dạng. Chuyên về responsive design, animations, và tối ưu hóa UX.",
      technologies: ["JavaScript", "SASS", "jQuery", "WordPress"]
    },
    {
      company: "University of Technology",
      position: "Bachelor of Computer Science",
      period: "2014 - 2018",
      description: "Tốt nghiệp loại Giỏi với chuyên ngành Công nghệ phần mềm. Tham gia nhiều cuộc thi lập trình và các dự án nghiên cứu về AI/ML.",
      technologies: ["Algorithms", "Data Structures", "Software Engineering"],
      isEducation: true
    }
  ]
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioConfig;
}

// Expose to window for browser usage
window.portfolioConfig = portfolioConfig;
