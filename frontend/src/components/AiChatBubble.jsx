
import { useEffect, useRef, useState } from 'react';
import { sendAIMessage } from '../utils/aiApi';
import { useLanguage } from '../context/LanguageContext';
import './AiChatBubble.css';

function AiChatBubble() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: trimmed },
    ]);

    setInputValue('');
    setIsLoading(true);

    try {
      const reply = await sendAIMessage(trimmed);

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'assistant', text: reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'assistant',
          text: error.message || t('ai.error'),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside className="ai-floating-root" aria-label="PawFinder AI Assistant">
      {isOpen ? (
        <div
          className="ai-chat-window"
          role="dialog"
          aria-label="PawFinder AI Assistant Chat"
        >
          <header className="ai-chat-header">
            <div className="ai-chat-header-info">
              <span className="ai-header-avatar">
                <img
                  src="/assets/pawfinder-robot.png"
                  alt=""
                  aria-hidden="true"
                  className="ai-header-robot"
                />
              </span>
              <span className="ai-chat-title">{t('ai.title')}</span>
            </div>

            <button
              type="button"
              className="ai-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label={t('ai.closeAria')}
            >
              <svg
                className="ai-close-icon"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          </header>

          <div className="ai-response-area" aria-live="polite">
            <div className="ai-msg ai-msg-assistant">{t('ai.welcome')}</div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`ai-msg ${
                  msg.sender === 'user' ? 'ai-msg-user' : 'ai-msg-assistant'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {isLoading && (
              <div className="ai-msg ai-msg-assistant">{t('ai.thinking')}</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="ai-input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="ai-text-input"
              placeholder={isLoading ? t('ai.thinking') : t('ai.placeholder')}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              aria-label={t('ai.placeholder')}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="ai-send-btn"
              disabled={isLoading || !inputValue.trim()}
              aria-label={t('ai.send')}
            >
              {t('ai.send')}
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          className="ai-fab-button"
          onClick={() => setIsOpen(true)}
          aria-label={t('ai.openAria')}
          title={t('ai.openAria')}
        >
          <img
            src="/assets/pawfinder-robot.png"
            alt=""
            aria-hidden="true"
            className="ai-fab-robot"
          />
        </button>
      )}
    </aside>
  );
}

export default AiChatBubble;
