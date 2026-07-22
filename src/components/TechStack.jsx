import React, { useState } from 'react';
import { Cpu, Search, CheckCircle, Code, Layers, Wrench, BookOpen } from 'lucide-react';
import { skillsCategories } from '../data/portfolioData';

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('frontend');
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategory = skillsCategories.find((cat) => cat.id === activeTab);

  const allSkills = skillsCategories.flatMap((cat) => 
    cat.skills.map((skill) => ({ ...skill, categoryTitle: cat.title }))
  );

  const filteredSkills = searchQuery.trim()
    ? allSkills.filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : currentCategory?.skills || [];

  return (
    <section id="skills" className="tech-stack-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Cpu style={{ width: 16, height: 16 }} />
            <span>Технологический стек</span>
          </div>
          <h2 className="section-title">
            Чем я владею и <span className="gradient-text">что использую</span>
          </h2>
          <p className="section-subtitle">
            Современный набор инструментов Frontend и Fullstack разработчика для создания быстрых и удобных веб-приложений.
          </p>
        </div>

        {/* Controls Row */}
        <div className="controls-row">
          
          {/* Tabs */}
          <div className="tabs-group">
            {skillsCategories.map((cat) => {
              const isActive = activeTab === cat.id && !searchQuery;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveTab(cat.id);
                    setSearchQuery('');
                  }}
                  className={`tab-btn ${isActive ? 'active' : ''}`}
                >
                  {cat.id === 'frontend' && <Code style={{ width: 16, height: 16 }} />}
                  {cat.id === 'backend' && <Layers style={{ width: 16, height: 16 }} />}
                  {cat.id === 'tools' && <Wrench style={{ width: 16, height: 16 }} />}
                  {cat.id === 'fundamentals' && <BookOpen style={{ width: 16, height: 16 }} />}
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="search-box">
            <Search className="search-icon" style={{ width: 16, height: 16 }} />
            <input
              type="text"
              placeholder="Поиск технологии..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="glass-card skill-card">
              <div className="skill-info">
                <div className="skill-icon">
                  {skill.icon}
                </div>
                <div>
                  <h4 className="skill-name">{skill.name}</h4>
                  {searchQuery && (
                    <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{skill.categoryTitle}</span>
                  )}
                </div>
              </div>

              <div className="skill-level">
                <CheckCircle style={{ width: 14, height: 14 }} />
                <span>{skill.level}</span>
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#9ca3af' }}>
            Технология не найдена. Попробуйте другой запрос.
          </div>
        )}

      </div>
    </section>
  );
}
