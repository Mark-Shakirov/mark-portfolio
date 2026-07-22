import React, { useState, useEffect } from 'react';
import { Github, Send, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Обо мне', href: '#about' },
    { name: 'Навыки', href: '#skills' },
    { name: 'Проекты', href: '#projects' },
    { name: 'План развития', href: '#roadmap' },
    { name: 'Контакты', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        
        {/* Logo */}
        <a href="#" className="navbar-logo">
          <div className="logo-icon">
            <Code2 style={{ width: 22, height: 22 }} />
          </div>
          <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
          <span style={{ fontSize: '0.85rem', color: '#6b7280', fontFamily: 'Fira Code' }}>.dev</span>
        </a>

        {/* Links */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="navbar-actions">
          <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
            <Github style={{ width: 16, height: 16 }} />
            <span>GitHub</span>
          </a>
          <a href="#contact" className="btn btn-primary btn-sm">
            <Send style={{ width: 16, height: 16 }} />
            <span>Связаться</span>
          </a>
        </div>

      </div>
    </nav>
  );
}
