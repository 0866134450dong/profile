# IT Portfolio Website

Website portfolio cá nhân dành cho IT Developer với phong cách hiện đại, dark mode và hiệu ứng 3D chuyên nghiệp.

![Portfolio Preview](https://via.placeholder.com/800x400/1a1a2e/a855f7?text=IT+Portfolio+Preview)

## ✨ Features

- 🌙 **Dark Mode Design** - Tông màu tối với neon accents
- 🎨 **3D Effects** - Tilt effect, particle background, hover animations
- 📱 **Fully Responsive** - Mobile, tablet, desktop
- ⚡ **Performance Optimized** - 60fps animations, lazy loading
- 🎯 **Clean Code** - Tách biệt HTML/CSS/JS, comments rõ ràng

## 🚀 Quick Start

### Option 1: Mở trực tiếp
```bash
# Mở file index.html trong browser
```

### Option 2: Local Server (Recommended)
```bash
# Sử dụng Python
python -m http.server 8000

# Hoặc Node.js
npx serve

# Sau đó mở http://localhost:8000
```

## 📁 Project Structure

```
it-portfolio/
├── index.html              # Main HTML file
├── css/
│   ├── variables.css       # CSS custom properties
│   ├── animations.css      # Keyframe animations
│   └── styles.css          # Main styles
├── js/
│   ├── config.js           # Portfolio configuration ⭐
│   ├── main.js             # Main entry point
│   ├── particles.js        # Particle background
│   ├── tilt-effect.js      # 3D tilt effect
│   ├── skills.js           # Skills rendering
│   ├── projects.js         # Projects rendering
│   ├── timeline.js         # Timeline rendering
│   ├── contact-form.js     # Form validation
│   └── scroll-animations.js # Scroll animations
├── assets/
│   ├── images/             # Your images
│   └── icons/              # Custom icons
└── README.md
```

## ⚙️ Customization

### 1. Thông tin cá nhân

Mở file `js/config.js` và cập nhật:

```javascript
personal: {
  name: "Your Name",
  title: "Full-Stack Developer",
  avatar: "assets/images/avatar.jpg",
  email: "your@email.com",
  social: {
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username"
  }
}
```

### 2. Skills

```javascript
skills: {
  frontend: [
    { name: "React", level: 85, icon: "devicon-react-original colored" }
  ],
  backend: [...],
  tools: [...]
}
```

### 3. Projects

```javascript
projects: [
  {
    title: "Project Name",
    description: "Description...",
    imageUrl: "assets/images/project1.jpg",
    technologies: ["React", "Node.js"],
    githubUrl: "https://github.com/...",
    demoUrl: "https://demo.com"
  }
]
```

### 4. Experience

```javascript
experience: [
  {
    company: "Company Name",
    position: "Job Title",
    period: "2022 - Present",
    description: "...",
    technologies: ["React", "Node.js"],
    isCurrent: true
  }
]
```

## 🎨 Customizing Colors

Mở `css/variables.css` để thay đổi màu sắc:

```css
:root {
  --neon-purple: #a855f7;    /* Main accent color */
  --neon-blue: #3b82f6;      /* Secondary accent */
  --bg-primary: #0a0a0f;     /* Background */
}
```

## 📤 Deployment

### GitHub Pages

1. Push code lên GitHub repository
2. Vào Settings > Pages
3. Chọn branch `main` và folder `/ (root)`
4. Website sẽ live tại `https://username.github.io/repo-name`

### Netlify

1. Kết nối GitHub repository với Netlify
2. Deploy settings:
   - Build command: (để trống)
   - Publish directory: `.`
3. Click Deploy

### Vercel

```bash
npm i -g vercel
vercel
```

## 🛠️ Technologies Used

- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5
- DevIcons
- Intersection Observer API
- Canvas API (Particles)

## 📝 License

MIT License - Tự do sử dụng và chỉnh sửa.

## 🤝 Contributing

Pull requests are welcome!

---

Made with ❤️ and ☕
