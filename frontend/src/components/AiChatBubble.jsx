
import { useState } from 'react';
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
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
          text: error.message || 'Sorry! Something went wrong. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside className="ai-widget" aria-label="PawFinder AI Assistant">
      <div className="ai-response-area" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`ai-msg ${msg.sender === 'user' ? 'ai-msg-user' : 'ai-msg-assistant'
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
      </div>

      <form className="ai-bubble-form" onSubmit={handleSubmit}>
        <img
          src="/assets/chat-with-ai-agent.png"
          alt=""
          aria-hidden="true"
          className="ai-bubble-bg"
        />

        <input
          type="text"
          className="ai-bubble-input"
          placeholder={isLoading ? 'Thinking...' : 'Type your message...'}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          aria-label="Type your message"
          disabled={isLoading}
        />
      </form>
    </aside>
  );
}

export default AiChatBubble;
