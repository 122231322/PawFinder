
import { useEffect, useRef, useState } from 'react';
import { sendAIMessage } from '../utils/aiApi';
import './AiChatBubble.css';

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'assistant',
    text: "Hi! I'm the PawFinder assistant. Ask me anything about adopting or finding a pet!",
  },
];

function AiChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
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
          text:
            error.message || 'Sorry! Something went wrong. Please try again.',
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
              <span className="ai-chat-title">PawFinder Assistant</span>
            </div>

            <button
              type="button"
              className="ai-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI chat"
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
              <div className="ai-msg ai-msg-assistant">
                PawFinder is thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="ai-input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="ai-text-input"
              placeholder={isLoading ? 'Thinking...' : 'Type your message...'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              aria-label="Type your message"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="ai-send-btn"
              disabled={isLoading || !inputValue.trim()}
              aria-label="Send message"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          className="ai-fab-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open PawFinder AI Assistant"
          title="Ask PawFinder Assistant"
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
