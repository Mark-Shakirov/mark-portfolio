import React from 'react';
import { Route, CheckCircle2, Clock, Compass } from 'lucide-react';
import { roadmapSteps } from '../data/portfolioData';

export default function Roadmap() {
  return (
    <section id="roadmap" className="roadmap-section">
      <div className="container">
        
        <div className="section-header">
          <div className="section-tag">
            <Route style={{ width: 16, height: 16 }} />
            <span>Обучение и Развитие</span>
          </div>
          <h2 className="section-title">
            Дорожная карта <span className="gradient-text">Разработчика</span>
          </h2>
          <p className="section-subtitle">
            Путь от фундаментальных основ веб-разработки до применения современного стека и постоянного прокачивания навыков.
          </p>
        </div>

        <div className="roadmap-timeline">
          {roadmapSteps.map((step, idx) => {
            const isDone = step.period.includes('Выполнено');
            const isCurrent = step.period.includes('Текущий');

            return (
              <div key={idx} className="roadmap-item">
                <div className={`roadmap-dot ${isDone ? 'done' : ''}`}
                  style={isCurrent ? { borderColor: '#6366f1', color: '#6366f1' } : isDone ? {} : { borderColor: '#4b5563', color: '#4b5563' }}
                >
                  {isDone ? (
                    <CheckCircle2 style={{ width: 14, height: 14 }} />
                  ) : isCurrent ? (
                    <Clock style={{ width: 14, height: 14 }} />
                  ) : (
                    <Compass style={{ width: 14, height: 14 }} />
                  )}
                </div>

                <div className="glass-card roadmap-card">
                  <span className="roadmap-period"
                    style={isDone ? { background: 'rgba(16,185,129,0.12)', color: '#10b981', borderColor: 'rgba(16,185,129,0.3)' } : isCurrent ? {} : { background: 'rgba(255,255,255,0.05)', color: '#9ca3af', borderColor: 'rgba(255,255,255,0.1)' }}
                  >
                    {step.period}
                  </span>
                  <h3 className="roadmap-title">{step.title}</h3>
                  <p className="roadmap-desc">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
