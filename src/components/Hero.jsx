import React, { useState, useEffect } from 'react';
import { Github, ArrowRight, MapPin, CheckCircle2, Terminal, Code2, Cpu } from 'lucide-react';
import { personalInfo, stats } from '../data/portfolioData';

export default function Hero() {
  const roles = [
    "Junior Frontend Developer",
    "React / JavaScript Specialist",
    "Fullstack Enthusiast (Node.js)",
    "Clean Code Advocate"
  ];
  
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timer;

    if (!isDeleting && displayedText !== currentRole) {
      timer = setTimeout(() => {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
      }, 70);
    } else if (isDeleting && displayedText !== '') {
      timer = setTimeout(() => {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
      }, 40);
    } else if (displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section id="about" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          
          {/* Main Content Left */}
          <div className="hero-content">
            
            <div className="status-pill">
              <span className="status-dot" />
              <span>{personalInfo.status}</span>
            </div>

            <div>
              <h1 className="hero-title">
                Привет, я <span className="gradient-text">{personalInfo.name}</span>
              </h1>
              <div className="hero-role">
                &gt; {displayedText}
              </div>
            </div>

            <p className="hero-bio">
              {personalInfo.bio}
            </p>

            <div className="hero-location">
              <MapPin className="w-4 h-4" />
              <span>{personalInfo.location}</span>
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                <span>Смотреть проекты</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <Github className="w-4 h-4" />
                <span>GitHub Профиль</span>
              </a>
            </div>

            <div className="hero-stats">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-item">
                  <span className="stat-value gradient-text">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Visual Box (Tech Card without personal photo) */}
          <div className="hero-visual">
            <div className="glass-card tech-box">
              <div className="tech-icon-circle">
                <Terminal style={{ width: 48, height: 48 }} />
              </div>

              <div>
                <h3 className="tech-box-title">{personalInfo.name}</h3>
                <p className="tech-box-subtitle">{personalInfo.role}</p>
              </div>

              <div className="tech-features-list">
                <div className="feature-item">
                  <CheckCircle2 style={{ width: 18, height: 18, color: '#10b981', flexShrink: 0 }} />
                  <span>Чистый, понятный JS / React код</span>
                </div>
                <div className="feature-item">
                  <CheckCircle2 style={{ width: 18, height: 18, color: '#10b981', flexShrink: 0 }} />
                  <span>Понимание асинхронности и REST API</span>
                </div>
                <div className="feature-item">
                  <CheckCircle2 style={{ width: 18, height: 18, color: '#10b981', flexShrink: 0 }} />
                  <span>Опыт работы с Git / GitHub Flow</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
