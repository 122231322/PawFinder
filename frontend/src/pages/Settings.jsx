import { useState } from 'react';
import {
  getCustomCursorEnabled,
  setCustomCursorEnabled,
} from '../utils/cursorPreference';
import './Settings.css';

function Settings() {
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
          <h1>Settings</h1>
          <p>Personalize your PawFinder experience.</p>
        </header>

        <div className="settings-card">
          <div className="settings-row">
            <div className="settings-info">
              <div className="settings-label-row">
                <img
                  src="/assets/pawfinder-cursor.png"
                  alt=""
                  aria-hidden="true"
                  className="settings-cursor-preview"
                />
                <h2>Custom Paw Cursor</h2>
              </div>
              <p>
                Use a cute PawFinder paw instead of the standard cursor.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={cursorEnabled}
              aria-label="Toggle custom paw cursor"
              className={`settings-toggle ${cursorEnabled ? 'is-on' : ''}`}
              onClick={handleToggleCursor}
            >
              <span className="settings-toggle-thumb" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Settings;
