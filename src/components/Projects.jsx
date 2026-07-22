import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Github, Sparkles, X, Check, Plus, Trash2, ShoppingBag, Sun, CloudRain, Wind } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeDemoProject, setActiveDemoProject] = useState(null);

  // States for TaskFlow Demo
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Верстка компонента авторизации', status: 'done' },
    { id: 2, text: 'Интеграция REST API погоды', status: 'in-progress' },
    { id: 3, text: 'Написание юнит-тестов на Vitest', status: 'todo' },
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  // States for WeatherPulse Demo
  const [selectedCity, setSelectedCity] = useState('spb');
  const weatherData = {
    spb: { name: 'Санкт-Петербург', temp: '+18°C', condition: 'Переменная облачность', humidity: '72%', wind: '4.2 м/с', icon: 'cloud' },
    msk: { name: 'Москва', temp: '+22°C', condition: 'Ясно, солнечно', humidity: '55%', wind: '2.8 м/с', icon: 'sun' },
    tokyo: { name: 'Токио', temp: '+26°C', condition: 'Небольшой дождь', humidity: '80%', wind: '5.1 м/с', icon: 'rain' }
  };

  // States for DevStore Demo
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const storeItems = [
    { id: 1, name: 'React Pro Architecture Course', price: 2900 },
    { id: 2, name: 'Node.js & Express REST API Bundle', price: 3400 },
    { id: 3, name: 'TypeScript Deep Dive E-Book', price: 1500 }
  ];

  const categories = ['All', 'React', 'Frontend', 'Fullstack'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category.toLowerCase().includes(activeFilter.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase())));

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTaskText, status: 'todo' }]);
    setNewTaskText('');
  };

  const handleToggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleAddToCart = (price) => {
    setCartCount(cartCount + 1);
    setCartTotal(cartTotal + price);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 style={{ width: 16, height: 16 }} />
            <span>Пет-проекты & Практика</span>
          </div>
          <h2 className="section-title">
            Мои ключевые <span className="gradient-text">Разработки</span>
          </h2>
          <p className="section-subtitle">
            Нажмите «Demo» на любом проекте, чтобы протестировать его работу в интерактивном режиме прямо здесь!
          </p>
        </div>

        {/* Category Filters */}
        <div className="filter-tags">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
            >
              {cat === 'All' ? 'Все проекты' : cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="glass-card project-card">
              
              {/* Image Container */}
              <div className="project-image-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                />
                <span className="project-category-badge">
                  {project.category}
                </span>
              </div>

              {/* Body */}
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDescription}</p>

                {/* Highlights */}
                <div className="project-highlights">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="highlight-item">
                      <Check style={{ width: 14, height: 14, color: '#10b981' }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="project-footer">
                <button
                  onClick={() => setSelectedProject(project)}
                  style={{ background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <Sparkles style={{ width: 14, height: 14 }} />
                  <span>Детали</span>
                </button>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                    title="Исходный код на GitHub"
                  >
                    <Github style={{ width: 16, height: 16 }} />
                  </a>
                  <button
                    onClick={() => setActiveDemoProject(project)}
                    className="btn btn-primary btn-sm"
                    title="Интерактивный Demo Просмотр"
                  >
                    <span>Demo</span>
                    <ExternalLink style={{ width: 14, height: 14 }} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* INTERACTIVE DEMO MODAL */}
        {activeDemoProject && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
            <div className="glass-card" style={{ maxWidth: 700, width: '100%', padding: '2rem', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
              
              <button
                onClick={() => setActiveDemoProject(null)}
                style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X style={{ width: 20, height: 20 }} />
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    🟢 Интерактивное Live Demo в браузере
                  </span>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginTop: '0.2rem' }}>
                    {activeDemoProject.title}
                  </h3>
                </div>

                {/* DEMO CONTENT: TASKFLOW */}
                {activeDemoProject.id === 1 && (
                  <div style={{ background: '#0d111c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                        type="text"
                        placeholder="Добавить новую задачу в Канбан..."
                        value={newTaskText}
                        onChange={(e) => setNewTaskText(e.target.value)}
                        className="form-input"
                        style={{ flex: 1 }}
                      />
                      <button type="submit" className="btn btn-primary btn-sm">
                        <Plus style={{ width: 16, height: 16 }} />
                        <span>Добавить</span>
                      </button>
                    </form>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {tasks.map((t) => (
                        <div key={t.id} style={{ display: 'flex', alignItems: 'center', justify: 'space-between', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => handleToggleTask(t.id)}>
                            <div style={{ width: 20, height: 20, borderRadius: 6, border: '2px solid #6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', background: t.status === 'done' ? '#6366f1' : 'transparent' }}>
                              {t.status === 'done' && <Check style={{ width: 14, height: 14, color: '#fff' }} />}
                            </div>
                            <span style={{ textDecoration: t.status === 'done' ? 'line-through' : 'none', color: t.status === 'done' ? '#6b7280' : '#fff', fontSize: '0.9rem' }}>
                              {t.text}
                            </span>
                          </div>
                          <button onClick={() => handleDeleteTask(t.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.2rem' }}>
                            <Trash2 style={{ width: 16, height: 16 }} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* DEMO CONTENT: WEATHERPULSE */}
                {activeDemoProject.id === 2 && (
                  <div style={{ background: '#0d111c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {Object.keys(weatherData).map((cityKey) => (
                        <button
                          key={cityKey}
                          onClick={() => setSelectedCity(cityKey)}
                          className={`btn btn-sm ${selectedCity === cityKey ? 'btn-primary' : 'btn-secondary'}`}
                        >
                          {weatherData[cityKey].name}
                        </button>
                      ))}
                    </div>

                    <div style={{ padding: '1.5rem', borderRadius: 12, background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(6,182,212,0.15))', border: '1px solid rgba(99,102,241,0.3)', display: 'flex', items: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <h4 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 800 }}>{weatherData[selectedCity].name}</h4>
                        <p style={{ color: '#06b6d4', fontSize: '0.9rem' }}>{weatherData[selectedCity].condition}</p>
                        <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'Fira Code', display: 'block', marginTop: '0.5rem' }}>
                          {weatherData[selectedCity].temp}
                        </span>
                      </div>
                      <div>
                        {weatherData[selectedCity].icon === 'sun' && <Sun style={{ width: 56, height: 56, color: '#f59e0b' }} />}
                        {weatherData[selectedCity].icon === 'cloud' && <Wind style={{ width: 56, height: 56, color: '#6366f1' }} />}
                        {weatherData[selectedCity].icon === 'rain' && <CloudRain style={{ width: 56, height: 56, color: '#06b6d4' }} />}
                      </div>
                    </div>
                  </div>
                )}

                {/* DEMO CONTENT: DEVSTORE */}
                {activeDemoProject.id === 3 && (
                  <div style={{ background: '#0d111c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justify: 'space-between', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>Каталог цифровых товаров</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99,102,241,0.2)', padding: '0.35rem 0.85rem', borderRadius: 20, color: '#818cf8', fontWeight: 600, fontSize: '0.85rem' }}>
                        <ShoppingBag style={{ width: 16, height: 16 }} />
                        <span>Корзина: {cartCount} шт ({cartTotal} ₽)</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {storeItems.map((item) => (
                        <div key={item.id} style={{ display: 'flex', items: 'center', justifyContent: 'space-between', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)' }}>
                          <div>
                            <h5 style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</h5>
                            <span style={{ color: '#10b981', fontFamily: 'Fira Code', fontSize: '0.85rem', fontWeight: 600 }}>{item.price} ₽</span>
                          </div>
                          <button onClick={() => handleAddToCart(item.price)} className="btn btn-primary btn-sm">
                            <Plus style={{ width: 14, height: 14 }} />
                            <span>В корзину</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', justify: 'flex-end', gap: '1rem', paddingTop: '0.5rem' }}>
                  <a href={activeDemoProject.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    <Github style={{ width: 16, height: 16 }} />
                    <span>Исходный код репозитория</span>
                  </a>
                  <button onClick={() => setActiveDemoProject(null)} className="btn btn-primary">
                    Закрыть Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DETAILED MODAL WINDOW */}
        {selectedProject && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
            <div className="glass-card" style={{ maxWidth: 650, width: '100%', padding: '2rem', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
              
              <button
                onClick={() => setSelectedProject(null)}
                style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X style={{ width: 20, height: 20 }} />
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12 }}
                />

                <div>
                  <span style={{ fontSize: '0.8rem', color: '#818cf8', fontWeight: 600 }}>{selectedProject.category}</span>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>{selectedProject.title}</h3>
                </div>

                <p style={{ fontSize: '0.95rem', color: '#9ca3af', lineHeight: 1.6 }}>{selectedProject.fullDescription}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedProject.tags.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justify: 'flex-end', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-glass)' }}>
                  <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    <Github style={{ width: 16, height: 16 }} />
                    <span>Исходный код</span>
                  </a>
                  <button onClick={() => { setSelectedProject(null); setActiveDemoProject(selectedProject); }} className="btn btn-primary">
                    <span>Открыть Interactive Demo</span>
                    <ExternalLink style={{ width: 16, height: 16 }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
