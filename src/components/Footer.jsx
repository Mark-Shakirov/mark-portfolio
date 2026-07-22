import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="logo-icon" style={{ width: 32, height: 32 }}>
            <Code2 style={{ width: 16, height: 16 }} />
          </div>
          <span className="footer-copy">
            © {new Date().getFullYear()} {personalInfo.name}
          </span>
        </div>

        <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          Разработано на React & Vite
        </p>

        <button onClick={scrollToTop} className="back-to-top-btn" title="Наверх">
          <ArrowUp style={{ width: 16, height: 16 }} />
        </button>

      </div>
    </footer>
  );
}
