"use client";

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Download, 
  ExternalLink, 
  Code, 
  Database, 
  Cloud, 
  Smartphone,
  Sun,
  Moon,
  Menu,
  X,
  Send,
  CheckCircle
} from 'lucide-react';

// Simple confetti effect
const createConfetti = () => {
  const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'];
  const confettiElements: HTMLDivElement[] = [];
  
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      background-color: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      top: -10px;
      z-index: 9999;
      pointer-events: none;
      border-radius: 2px;
    `;
    
    document.body.appendChild(confetti);
    confettiElements.push(confetti);
    
    // Animate confetti falling
    let position = -10;
    let rotation = 0;
    const fallSpeed = Math.random() * 3 + 2;
    const rotationSpeed = Math.random() * 10 + 5;
    
    const animate = () => {
      position += fallSpeed;
      rotation += rotationSpeed;
      
      confetti.style.top = position + 'px';
      confetti.style.transform = `rotate(${rotation}deg)`;
      
      if (position < window.innerHeight + 20) {
        requestAnimationFrame(animate);
      } else {
        confetti.remove();
      }
    };
    
    requestAnimationFrame(animate);
  }
  
  // Clean up after 3 seconds
  setTimeout(() => {
    confettiElements.forEach(el => {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    });
  }, 3000);
};

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    // Add floating animation CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      .floating { 
        animation: float 3s ease-in-out infinite; 
      }
      .glassmorphism {
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  const handleDownloadResume = () => {
    createConfetti();
    // Simulate resume download
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,Resume download would start here';
    link.download = 'Akash_Sikarwar_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createConfetti();
    setShowToast(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setShowToast(false), 3000);
  };

  const projects = [
    {
      title: "Intelligent Image Recognition System",
      description: "AI-driven image classification system using supervised learning with 75%+ accuracy. Automated feature extraction with OpenCV and NumPy, reducing preprocessing time by 40%.",
      tech: ["Python", "OpenCV", "NumPy", "scikit-learn"],
      github: "https://github.com/akashsikarwar2211",
      live: "#",
      gradient: "from-blue-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center&q=85"
    },
    {
      title: "API Driven Database Management",
      description: "Robust RESTful API architecture with scalable CRUD operations reducing manual efforts by 40%. Built with Node.js and Express.js for high-performance communication.",
      tech: ["Node.js", "Express.js", "PostgreSQL", "MySQL"],
      github: "https://github.com/akashsikarwar2211",
      live: "#",
      gradient: "from-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop&crop=center&q=85"
    },
    {
      title: "Cloud-Based Log Monitoring",
      description: "Real-time system tracking application deployed on AWS with 99.9% uptime. Leveraged Socket.IO for continuous, low-latency log streaming.",
      tech: ["Socket.IO", "AWS", "Node.js", "Real-time"],
      github: "https://github.com/akashsikarwar2211",
      live: "#",
      gradient: "from-green-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&crop=center&q=85"
    }
  ];

  const skills = [
    { 
      category: "Languages", 
      items: ["Java", "JavaScript", "Python", "C++"], 
      icon: <Code className="w-6 h-6" />,
      color: "blue"
    },
    { 
      category: "Frontend", 
      items: ["React.js", "Next.js", "TypeScript", "HTML5/CSS3"], 
      icon: <Smartphone className="w-6 h-6" />,
      color: "purple"
    },
    { 
      category: "Backend", 
      items: ["Node.js", "Express.js", "API Development", "MVC Architecture"], 
      icon: <Database className="w-6 h-6" />,
      color: "green"
    },
    { 
      category: "Cloud & DevOps", 
      items: ["AWS", "Docker", "CI/CD", "Serverless"], 
      icon: <Cloud className="w-6 h-6" />,
      color: "orange"
    }
  ];

  const certifications = [
    "Cloud Technical Essentials - Coursera",
    "AWS Academy Graduate - Cloud Foundations",
    "AWS Academy Graduate - Cloud Architecting", 
    "Oracle Cloud Infrastructure Architect Associate"
  ];

  const navItems = ['home', 'projects', 'skills', 'resume', 'contact'];

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode 
        ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
    }`}>
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 glassmorphism transform transition-all duration-300">
          <CheckCircle className="w-5 h-5" />
          Message sent successfully! 🎉
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 glassmorphism ${
        darkMode ? 'bg-gray-900/80' : 'bg-white/80'
      } border-b ${darkMode ? 'border-gray-700/50' : 'border-gray-200/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Akash Sikarwar
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={() => setActiveSection(item)}
                  className={`capitalize transition-all duration-300 hover:text-blue-600 relative ${
                    activeSection === item ? 'text-blue-600' : ''
                  }`}
                >
                  {item}
                  {activeSection === item && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600" />
                  )}
                </a>
              ))}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30' 
                    : 'bg-indigo-500/20 text-indigo-600 hover:bg-indigo-500/30'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30' 
                    : 'bg-indigo-500/20 text-indigo-600 hover:bg-indigo-500/30'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 hover:scale-110"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden glassmorphism ${
            darkMode ? 'bg-gray-900/90' : 'bg-white/90'
          } border-b ${darkMode ? 'border-gray-700/50' : 'border-gray-200/50'} transition-all duration-300`}>
            <div className="px-4 py-2 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={() => {
                    setActiveSection(item);
                    setMobileMenuOpen(false);
                  }}
                  className="block py-3 px-4 rounded-lg capitalize hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:translate-x-2"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="opacity-100 translate-y-0 transition-all duration-800">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Akash Sikarwar
              </span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl mb-8 text-gray-600 dark:text-gray-300">
              Full Stack Developer & Cloud Engineer
            </h2>
            
            <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
              Passionate about building scalable web applications and cloud solutions. 
              Experienced in React, Node.js, AWS, and AI/ML technologies with proven results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#projects"
                className="floating px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 transform"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 rounded-full font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 glassmorphism hover:scale-105 transform"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Here are some of my recent projects that showcase my skills in full-stack development, 
              cloud computing, and AI/ML technologies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-102 ${
                  darkMode ? 'bg-gray-800/50' : 'bg-white/70'
                } glassmorphism border ${darkMode ? 'border-gray-700/50' : 'border-gray-200/50'}`}
              >
                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden group`}>
                  {/* Beautiful Project Image */}
                  <div className="absolute inset-0">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                      loading="lazy"
                    />
                    {/* Enhanced Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  </div>
                  
                  {/* Floating Tech Tags */}
                  <div className="absolute bottom-4 left-4 text-white z-10">
                    <div className="flex gap-2">
                      {project.tech.slice(0, 2).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white/25 backdrop-blur-md rounded-full text-xs font-semibold border border-white/40 hover:bg-white/35 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Hover Overlay Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-purple-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors hover:scale-105 transform"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    <a
                      href={project.live}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300 hover:scale-105 transform"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 ${
        darkMode ? 'bg-gray-800/30' : 'bg-gray-100/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              My expertise spans across multiple technologies and frameworks, 
              enabling me to build comprehensive solutions from frontend to cloud deployment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl ${
                  darkMode ? 'bg-gray-900/50' : 'bg-white/70'
                } glassmorphism shadow-xl hover:shadow-2xl transition-all duration-300 border ${
                  darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
                } hover:scale-105 transform`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 bg-${skillGroup.color}-100 dark:bg-${skillGroup.color}-900/30 rounded-xl text-${skillGroup.color}-600 dark:text-${skillGroup.color}-300`}>
                    {skillGroup.icon}
                  </div>
                  <h3 className="text-xl font-bold">{skillGroup.category}</h3>
                </div>
                <div className="space-y-3">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300 font-medium">{skill}</span>
                      <div className={`w-2 h-2 bg-${skillGroup.color}-500 rounded-full`}></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-8">Certifications & Awards</h3>
            <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl ${
                    darkMode ? 'bg-gray-900/50' : 'bg-white/70'
                  } glassmorphism border ${
                    darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
                  } hover:scale-105 transform transition-all duration-300`}
                >
                  <p className="text-gray-600 dark:text-gray-300 font-medium">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Resume
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
              Download my complete resume to learn more about my experience, education, and achievements.
            </p>

            <div className={`max-w-5xl mx-auto p-8 rounded-2xl ${
              darkMode ? 'bg-gray-800/50' : 'bg-white/70'
            } glassmorphism shadow-xl mb-12 border ${
              darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
            }`}>
              <div className="grid md:grid-cols-2 gap-12 text-left">
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-blue-600">Experience</h3>
                  <div className="space-y-6">
                    <div className="relative pl-6 border-l-2 border-blue-200 dark:border-blue-800">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                      <h4 className="font-bold text-lg">Software Development Intern</h4>
                      <p className="text-blue-600 font-medium">Dotnitron</p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">Jan 2025 - Mar 2025</p>
                      <p className="text-gray-600 dark:text-gray-300 mt-2">
                        Developed responsive web apps with React.js & Next.js, improving performance by 30%. 
                        Integrated OAuth 2.0 authentication and contributed to 4+ feature releases.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-purple-600">Education</h3>
                  <div className="relative pl-6 border-l-2 border-purple-200 dark:border-purple-800">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-purple-600 rounded-full"></div>
                    <h4 className="font-bold text-lg">Bachelor of Engineering</h4>
                    <p className="text-purple-600 font-medium">Computer Science - Cloud Computing</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Chandigarh University • 2021-2025</p>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">CGPA: 7.4</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleDownloadResume}
              className="floating inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 transform"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${
        darkMode ? 'bg-gray-800/30' : 'bg-gray-100/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              I'm always interested in new opportunities and collaborations. 
              Let's connect and discuss how we can work together!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className={`p-6 rounded-2xl ${
                darkMode ? 'bg-gray-900/50' : 'bg-white/70'
              } glassmorphism shadow-xl border ${
                darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
              }`}>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-300">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-gray-600 dark:text-gray-300">akashsikarwar2211@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl text-green-600 dark:text-green-300">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-gray-600 dark:text-gray-300">+91 6397763779</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl text-purple-600 dark:text-purple-300">
                      <Linkedin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">LinkedIn</p>
                      <p className="text-gray-600 dark:text-gray-300">akash-sikarwar-b46443233</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gray-100 dark:bg-gray-700/30 rounded-xl text-gray-600 dark:text-gray-300">
                      <Github className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">GitHub</p>
                      <p className="text-gray-600 dark:text-gray-300">akashsikarwar2211</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-6">
                <a
                  href="https://github.com/akashsikarwar2211"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300 hover:scale-110 transform"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href="https://linkedin.com/in/akash-sikarwar-b46443233"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800/50 transition-all duration-300 hover:scale-110 transform"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="mailto:akashsikarwar2211@gmail.com"
                  className="p-4 bg-red-100 dark:bg-red-900/30 rounded-xl text-red-600 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800/50 transition-all duration-300 hover:scale-110 transform"
                >
                  <Mail className="w-6 h-6" />
                </a>
                <a
                  href="tel:+916397763779"
                  className="p-4 bg-green-100 dark:bg-green-900/30 rounded-xl text-green-600 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800/50 transition-all duration-300 hover:scale-110 transform"
                >
                  <Phone className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`p-6 rounded-2xl ${
              darkMode ? 'bg-gray-900/50' : 'bg-white/70'
            } glassmorphism shadow-xl border ${
              darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
            }`}>
              <h3 className="text-2xl font-bold mb-6">Send Message</h3>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 transform flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;