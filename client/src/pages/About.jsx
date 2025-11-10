function About() {
  const stats = [
    { icon: '🎬', value: '120+', label: 'Movies Available' },
    { icon: '⚡', value: '<100ms', label: 'Search Speed' },
    { icon: '📱', value: '100%', label: 'Responsive' },
    { icon: '🌙', value: '2', label: 'Theme Modes' }
  ];

  const features = [
    {
      icon: '🔍',
      title: 'Smart Search',
      description: 'Search millions of movies with intelligent spell correction and auto-suggestions',
      details: ['Real-time suggestions', 'Fuzzy search', 'Auto-correction', 'Fast results']
    },
    {
      icon: '♾️',
      title: 'Infinite Scroll',
      description: 'Endless movie discovery with automatic loading as you scroll',
      details: ['Auto-loading', '120+ movies', 'Smooth experience', 'No pagination']
    },
    {
      icon: '🎭',
      title: 'Category Browsing',
      description: 'Explore movies by genre with 10 different categories',
      details: ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'And more...']
    },
    {
      icon: '❤️',
      title: 'Favorites System',
      description: 'Save and manage your favorite movies with localStorage',
      details: ['Quick access', 'Persistent storage', 'Easy management', 'Sync across tabs']
    },
    {
      icon: '🌓',
      title: 'Dark/Light Theme',
      description: 'Toggle between beautiful dark and light themes',
      details: ['Smooth transitions', 'Saved preference', 'Eye-friendly', 'Modern design']
    },
    {
      icon: '📊',
      title: 'Detailed Information',
      description: 'Comprehensive movie details with cast, crew, and ratings',
      details: ['IMDb ratings', 'Cast photos', 'Awards', 'Box office', 'Production info']
    }
  ];

  const techStack = [
    { icon: '⚛️', name: 'React 18', description: 'Modern UI library with hooks', category: 'Frontend' },
    { icon: '⚡', name: 'Vite', description: 'Lightning-fast build tool', category: 'Build Tool' },
    { icon: '🟢', name: 'Node.js', description: 'JavaScript runtime', category: 'Backend' },
    { icon: '🚂', name: 'Express', description: 'Web framework', category: 'Backend' },
    { icon: '🎨', name: 'SCSS', description: 'Advanced CSS preprocessor', category: 'Styling' },
    { icon: '🎬', name: 'OMDb API', description: 'Movie database with IMDb data', category: 'API' },
    { icon: '🔄', name: 'Axios', description: 'HTTP client', category: 'Data Fetching' },
    { icon: '🛣️', name: 'React Router', description: 'Client-side routing', category: 'Navigation' }
  ];

  const achievements = [
    { icon: '✅', text: 'Fully responsive design' },
    { icon: '⚡', text: 'Lightning-fast performance' },
    { icon: '🎨', text: 'Modern minimal UI' },
    { icon: '♿', text: 'Accessible components' },
    { icon: '🔒', text: 'Secure API handling' },
    { icon: '📱', text: 'Mobile-first approach' },
    { icon: '🌐', text: 'Cross-browser compatible' },
    { icon: '💾', text: 'Efficient data caching' }
  ];

  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="creator-badge">🎬</div>
          <h1 className="about-title">FilmFetch</h1>
          <p className="about-subtitle">
            Your Ultimate Movie Discovery Platform
          </p>
          <p className="about-description">
            A modern, feature-rich movie search application that brings the world of cinema to your fingertips.
            Built with cutting-edge technologies and designed for the best user experience.
          </p>
        </div>

        <div className="about-content">
          {/* Stats Section */}
          <div className="stats-section">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <span className="stat-icon">{stat.icon}</span>
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Creator Section */}
          <div className="creator-section">
            <h2>👨‍💻 Created By</h2>
            <div className="creator-card">
              <div className="creator-avatar">JS</div>
              <div className="creator-info">
                <h3 className="creator-name">Jatin Saini</h3>
                <p className="creator-role">Full Stack Developer & UI/UX Enthusiast</p>
                <p className="creator-location">📍 India</p>
                
                <p className="creator-description">
                  Passionate full-stack developer with expertise in building modern, scalable web applications. 
                  Specialized in React, Node.js, and creating seamless user experiences. Love turning complex 
                  problems into simple, beautiful, and intuitive solutions. Always exploring new technologies 
                  and best practices to deliver high-quality products.
                </p>

                <div className="creator-highlights">
                  <div className="highlight-item">
                    <span className="highlight-icon">💼</span>
                    <div>
                      <h4>Experience</h4>
                      <p>Building web applications with modern tech stack</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-icon">🎓</span>
                    <div>
                      <h4>Education</h4>
                      <p>Computer Science & Engineering</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-icon">🚀</span>
                    <div>
                      <h4>Focus</h4>
                      <p>Full Stack Development, UI/UX, Performance Optimization</p>
                    </div>
                  </div>
                </div>

                <div className="creator-skills">
                  <h4 className="skills-title">Technical Skills</h4>
                  <div className="skills-grid">
                    <span className="skill-tag">React.js</span>
                    <span className="skill-tag">Node.js</span>
                    <span className="skill-tag">JavaScript (ES6+)</span>
                    <span className="skill-tag">TypeScript</span>
                    <span className="skill-tag">Express.js</span>
                    <span className="skill-tag">MongoDB</span>
                    <span className="skill-tag">PostgreSQL</span>
                    <span className="skill-tag">REST APIs</span>
                    <span className="skill-tag">GraphQL</span>
                    <span className="skill-tag">HTML5 & CSS3</span>
                    <span className="skill-tag">SCSS/Sass</span>
                    <span className="skill-tag">Tailwind CSS</span>
                    <span className="skill-tag">Git & GitHub</span>
                    <span className="skill-tag">Responsive Design</span>
                    <span className="skill-tag">UI/UX Design</span>
                    <span className="skill-tag">Performance Optimization</span>
                  </div>
                </div>

                <div className="creator-links">
                  <h4 className="links-title">Connect With Me</h4>
                  <div className="social-links">
                    <a 
                      href="https://github.com/jatinsaini" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-link github"
                    >
                      <span className="social-icon">💻</span>
                      <div>
                        <h5>GitHub</h5>
                        <p>@jatinsaini</p>
                      </div>
                    </a>
                    <a 
                      href="https://linkedin.com/in/jatinsaini" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-link linkedin"
                    >
                      <span className="social-icon">💼</span>
                      <div>
                        <h5>LinkedIn</h5>
                        <p>Jatin Saini</p>
                      </div>
                    </a>
                    <a 
                      href="https://jatinsaini.dev" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-link portfolio"
                    >
                      <span className="social-icon">🌐</span>
                      <div>
                        <h5>Portfolio</h5>
                        <p>jatinsaini.dev</p>
                      </div>
                    </a>
                    <a 
                      href="https://twitter.com/jatinsaini" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-link twitter"
                    >
                      <span className="social-icon">🐦</span>
                      <div>
                        <h5>Twitter</h5>
                        <p>@jatinsaini</p>
                      </div>
                    </a>
                    <a 
                      href="mailto:jatin@example.com" 
                      className="social-link email"
                    >
                      <span className="social-icon">📧</span>
                      <div>
                        <h5>Email</h5>
                        <p>jatin@example.com</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="creator-stats">
                  <div className="stat-item">
                    <span className="stat-number">10+</span>
                    <span className="stat-label">Projects Built</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">5+</span>
                    <span className="stat-label">Technologies Mastered</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">100%</span>
                    <span className="stat-label">Passion for Code</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="features-section">
            <h2>✨ Key Features</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <span className="feature-icon">{feature.icon}</span>
                  <h3>{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <ul className="feature-details">
                    {feature.details.map((detail, idx) => (
                      <li key={idx}>• {detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Section */}
          <div className="tech-section">
            <h2>🛠️ Technology Stack</h2>
            <div className="tech-grid">
              {techStack.map((tech, index) => (
                <div key={index} className="tech-card">
                  <span className="tech-icon">{tech.icon}</span>
                  <h3>{tech.name}</h3>
                  <p className="tech-description">{tech.description}</p>
                  <span className="tech-category">{tech.category}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div className="achievements-section">
            <h2>🏆 Project Highlights</h2>
            <div className="achievements-grid">
              {achievements.map((achievement, index) => (
                <div key={index} className="achievement-item">
                  <span className="achievement-icon">{achievement.icon}</span>
                  <p>{achievement.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Section */}
          <div className="architecture-section">
            <h2>🏗️ Architecture</h2>
            <div className="architecture-content">
              <div className="architecture-item">
                <h3>Frontend</h3>
                <p>React-based SPA with React Router for navigation, custom hooks for state management, and SCSS for styling. Implements infinite scroll, theme switching, and real-time search.</p>
              </div>
              <div className="architecture-item">
                <h3>Backend</h3>
                <p>Node.js/Express server acting as API proxy to OMDb. Handles data transformation, caching, and provides endpoints for search, details, categories, and popular movies.</p>
              </div>
              <div className="architecture-item">
                <h3>Data Flow</h3>
                <p>Client requests → Express server → OMDb API → Data transformation → Client response. Implements error handling, loading states, and optimistic updates.</p>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="links-section">
            <h2>🔗 Connect & Learn</h2>
            <div className="links-grid">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="link-card">
                <span className="link-icon">💻</span>
                <div>
                  <h4>GitHub</h4>
                  <p>View source code and contribute</p>
                </div>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="link-card">
                <span className="link-icon">💼</span>
                <div>
                  <h4>LinkedIn</h4>
                  <p>Connect professionally</p>
                </div>
              </a>
              <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="link-card">
                <span className="link-icon">📚</span>
                <div>
                  <h4>React Docs</h4>
                  <p>Learn React framework</p>
                </div>
              </a>
              <a href="https://www.omdbapi.com" target="_blank" rel="noopener noreferrer" className="link-card">
                <span className="link-icon">🎬</span>
                <div>
                  <h4>OMDb API</h4>
                  <p>Movie database API</p>
                </div>
              </a>
            </div>
          </div>

          {/* Version & License */}
          <div className="info-section">
            <div className="info-grid">
              <div className="info-card">
                <h3>📦 Version</h3>
                <p>1.0.0</p>
              </div>
              <div className="info-card">
                <h3>📅 Released</h3>
                <p>November 2024</p>
              </div>
              <div className="info-card">
                <h3>📄 License</h3>
                <p>MIT License</p>
              </div>
              <div className="info-card">
                <h3>🌐 Status</h3>
                <p>Active Development</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="footer-section">
            <p className="footer-text">
              Made with ❤️ by <strong>Jatin Saini</strong>
            </p>
            <p className="footer-subtext">
              © 2024 FilmFetch. All rights reserved.
            </p>
            <p className="footer-note">
              This product uses the OMDb API but is not endorsed or certified by OMDb or IMDb.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
