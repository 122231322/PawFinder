import { useState } from 'react';
import {
  getCustomCursorEnabled,
  setCustomCursorEnabled,
} from '../utils/cursorPreference';
import { useLanguage } from '../context/LanguageContext';
import './Settings.css';

function Settings() {
  const { language, toggleLanguage, t } = useLanguage();
  const [cursorEnabled, setCursorEnabled] = useState(() =>
    getCustomCursorEnabled()
  );

  const handleToggleCursor = () => {
    const nextValue = !cursorEnabled;
    setCursorEnabled(nextValue);
    setCustomCursorEnabled(nextValue);
  };

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1>{t('settings.title')}</h1>
          <p>{t('settings.subtitle')}</p>
        </header>

        <div className="settings-stack">
          <div className="settings-card settings-language-card">
            <div className="settings-row">
              <div className="settings-info">
                <div className="settings-label-row">
                  <img
                    src="/assets/language-translate.png"
                    alt=""
                    aria-hidden="true"
                    className="settings-cursor-preview"
                  />
                  <h2>{t('settings.languageTitle')}</h2>
                </div>
                <p>{t('settings.languageDesc')}</p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={language === 'ka'}
                aria-label={t('settings.languageAria')}
                className={`lang-switch ${language === 'ka' ? 'is-ka' : 'is-en'}`}
                onClick={toggleLanguage}
              >
                <span className="lang-switch-option lang-switch-en">EN</span>
                <span className="lang-switch-option lang-switch-ge">GE</span>
                <span className="lang-switch-thumb" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="settings-card settings-cursor-card">
            <div className="settings-row">
              <div className="settings-info">
                <div className="settings-label-row">
                  <img
                    src="/assets/pawfinder-cursor.png"
                    alt=""
                    aria-hidden="true"
                    className="settings-cursor-preview"
                  />
                  <h2>{t('settings.cursorTitle')}</h2>
                </div>
                <p>{t('settings.cursorDesc')}</p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={cursorEnabled}
                aria-label={t('settings.cursorAria')}
                className={`settings-toggle ${cursorEnabled ? 'is-on' : ''}`}
                onClick={handleToggleCursor}
              >
                <span className="settings-toggle-thumb" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Settings;
