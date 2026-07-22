import React, { useState } from 'react';
import { Mail, Send, Copy, Check, MessageSquare, Github, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Прямой запуск отправки письма на email Марка
    const subject = encodeURIComponent(`Новое предложение от ${formData.name}`);
    const body = encodeURIComponent(`Имя / Отправитель: ${formData.name}\nEmail: ${formData.email}\n\nСообщение:\n${formData.message}`);
    
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        
        <div className="section-header">
          <div className="section-tag">
            <Mail style={{ width: 16, height: 16 }} />
            <span>Связаться со мной</span>
          </div>
          <h2 className="section-title">
            Давайте обсудим <span className="gradient-text">Вакансию или Проект</span>
          </h2>
          <p className="section-subtitle">
            Ищу позицию Junior Frontend / Fullstack разработчика. Открыт к тестовым заданиям, стажировкам и удаленной работе.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Left Info Column */}
          <div className="glass-card contact-card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles style={{ width: 20, height: 20, color: '#818cf8' }} />
              <span>Быстрая связь</span>
            </h3>

            {/* Email */}
            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Mail style={{ width: 18, height: 18 }} />
                </div>
                <div className="contact-info-text">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{personalInfo.email}</span>
                </div>
              </div>
              <button
                onClick={() => handleCopy(personalInfo.email, 'email')}
                style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', padding: '0.5rem' }}
                title="Скопировать Email"
              >
                {copiedField === 'email' ? <Check style={{ width: 16, height: 16, color: '#10b981' }} /> : <Copy style={{ width: 16, height: 16 }} />}
              </button>
            </div>

            {/* Telegram */}
            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon" style={{ background: 'rgba(6,182,212,0.12)', borderColor: 'rgba(6,182,212,0.25)', color: '#06b6d4' }}>
                  <MessageSquare style={{ width: 18, height: 18 }} />
                </div>
                <div className="contact-info-text">
                  <span className="contact-label">Telegram</span>
                  <span className="contact-value">@shmark0</span>
                </div>
              </div>
              <a
                href={personalInfo.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Открыть
              </a>
            </div>

            {/* Social Icons */}
            <div className="socials-row">
              <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="social-btn">
                <Github style={{ width: 16, height: 16 }} />
                <span>GitHub Профиль</span>
              </a>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="glass-card contact-form-card">
            {formSubmitted ? (
              <div style={{ padding: '3rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', border: '2px solid rgba(16,185,129,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                  <Check style={{ width: 32, height: 32 }} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>Письмо готово к отправке!</h3>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Ваш почтовый клиент откроется с заполнением. Также вы можете написать в Telegram @shmark0</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>Отправить предложение на Email</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Ваше имя / Компания</label>
                    <input
                      type="text"
                      required
                      placeholder="Например: Анна (HR)"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email для ответа</label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Сообщение / Вакансия</label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Привет, Марк! Хотим предложить позицию Junior Frontend..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-textarea"
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', marginTop: '0.5rem' }}>
                  <Send style={{ width: 16, height: 16 }} />
                  <span>Отправить на markshakirov2008@mail.ru</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
