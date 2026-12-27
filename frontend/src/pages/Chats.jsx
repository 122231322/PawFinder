import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import { useLanguage } from '../context/LanguageContext';
import './Chats.css';

const SAMPLE_CONVERSATIONS = [
  {
    id: 1,
    name: 'Nino (Luna’s Caregiver)',
    preview: 'Hi! Luna is very friendly and ready to meet.',
    time: '10:30 AM',
  },
  {
    id: 2,
    name: 'Giorgi (Milo’s Foster)',
    preview: 'Milo loves sunny windows and gentle play.',
    time: 'Yesterday',
  },
];

function Chats() {
  const { t } = useLanguage();

  return (
    <section className="page-section">
      <div className="container">
        <div className="chats-top-bar">
          <Link to="/pets" className="btn btn-secondary">
            ← {t('petProfile.back')}
          </Link>
        </div>

        <header className="page-header">
          <div className="chats-title-row">
            <PawIcon size={24} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>{t('chats.title')}</h1>
          </div>
          <p>{t('chats.subtitle')}</p>
        </header>

        <div className="chats-shell">
          <aside className="chats-list" aria-label={t('chats.conversations')}>
            <h2>{t('chats.conversations')}</h2>
            {SAMPLE_CONVERSATIONS.map((chat, index) => (
              <div
                key={chat.id}
                className={`chat-thread ${index === 0 ? 'is-active' : ''}`}
              >
                <div className="chat-thread-top">
                  <strong>{chat.name}</strong>
                  <span>{chat.time}</span>
                </div>
                <p>{chat.preview}</p>
              </div>
            ))}
          </aside>

          <div className="chats-window">
            <div className="chats-window-header">
              <strong>Nino (Luna’s Caregiver)</strong>
              <span className="chat-status-badge">{t('chats.online')}</span>
            </div>

            <div className="chats-messages">
              <div className="chat-msg chat-msg-incoming">
                Hi! Thanks for your interest in adopting Luna. Feel free to ask
                any questions about her!
              </div>
              <div className="chat-msg chat-msg-outgoing">
                Hello! I would love to learn more about Luna’s daily routine.
              </div>
            </div>

            <form
              className="chats-input-bar"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder={t('chats.placeholder')}
                aria-label={t('chats.placeholder')}
              />
              <button type="submit" className="btn btn-primary">
                {t('chats.send')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Chats;
