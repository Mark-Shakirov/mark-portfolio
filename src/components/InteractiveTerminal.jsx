import React, { useState, useRef, useEffect } from 'react';
import { Terminal, CornerDownLeft, Trash2, HelpCircle } from 'lucide-react';
import { initialTerminalCommands } from '../data/portfolioData';

export default function InteractiveTerminal() {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'Добро пожаловать в интерактивный терминал разработчика!\nВведите команду "help" или нажмите на любую быструю кнопку ниже.'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const response = initialTerminalCommands[trimmed] || `Команда "${trimmed}" не найдена. Наберите "help" для получения списка команд.`;

    setHistory((prev) => [
      ...prev,
      { type: 'user', text: `$ ${cmd}` },
      { type: 'response', text: response }
    ]);

    setInputVal('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(inputVal);
  };

  const quickCommands = ['help', 'bio', 'skills', 'projects', 'contact', 'status', 'clear'];

  return (
    <section id="terminal" className="terminal-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Terminal style={{ width: 16, height: 16 }} />
            <span>Developer Console</span>
          </div>
          <h2 className="section-title">
            Интерактивный <span className="gradient-text">Терминал</span>
          </h2>
          <p className="section-subtitle">
            Протестируйте консоль прямо в браузере. Узнайте информацию обо мне через терминальные команды.
          </p>
        </div>

        {/* Terminal Window Box */}
        <div className="terminal-box">
          
          {/* Header Bar */}
          <div className="terminal-header">
            <div className="terminal-dots">
              <div className="dot dot-red" />
              <div className="dot dot-yellow" />
              <div className="dot dot-green" />
            </div>
            <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>bash — portfolio-cli ~ 80x24</span>

            <button
              onClick={() => handleCommand('clear')}
              style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}
              title="Очистить терминал"
            >
              <Trash2 style={{ width: 14, height: 14 }} />
              <span>Clear</span>
            </button>
          </div>

          {/* Quick Buttons Ribbon */}
          <div className="terminal-buttons-ribbon">
            <span style={{ color: '#6b7280', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <HelpCircle style={{ width: 14, height: 14 }} /> Команды:
            </span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="quick-cmd-btn"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Output Area */}
          <div className="terminal-body">
            {history.map((item, idx) => (
              <div key={idx} className={`terminal-line-${item.type}`}>
                {item.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Command Input */}
          <form onSubmit={handleSubmit} className="terminal-form">
            <span className="prompt-symbol">$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Введите команду (например: skills)..."
              className="terminal-input"
            />
            <button
              type="submit"
              style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
              title="Выполнить"
            >
              <CornerDownLeft style={{ width: 16, height: 16 }} />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
