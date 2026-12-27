
import { useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const THEMES = [
  { id: 'white', label: 'White' },
  { id: 'black', label: 'Black' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeWrapRef = useRef(null);

  const { user, isLoggedIn, logout } = useAuth();

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('pawfinder-theme');
    if (saved === 'black') return 'black';
    // Migrate previous 'pink' (and default/old 'white') to the renamed 'white' theme
    return 'white';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pawfinder-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!themeMenuOpen) return;

    const handleClickOutside = (event) => {
      if (
        themeWrapRef.current &&
        !themeWrapRef.current.contains(event.target)
      ) {
        setThemeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [themeMenuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setThemeMenuOpen(false);
  };

  const handleSelectTheme = (newTheme) => {
    setTheme(newTheme);
    setThemeMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  const accountInitial =
    (user?.name || user?.email || '').trim().charAt(0).toUpperCase() || 'U';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-left-group">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <img
              src="/assets/pawfinder-paw.png"
              alt=""
              aria-hidden="true"
              className="navbar-paw-img"
            />
            <span>PawFinder</span>
            <img
              src="/assets/paw-cat-clean.png"
              alt=""
              aria-hidden="true"
              className="navbar-cat-deco"
            />
          </Link>
        </div>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`hamburger ${menuOpen ? 'open' : ''}`} />
        </button>

        <nav
          className={`navbar-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="navbar-links navbar-main-links">
            <li>
              <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/pets" className="nav-link" onClick={closeMenu}>
                Find a Pet
              </NavLink>
            </li>

            <li>
              <NavLink to="/lost-found" className="nav-link" onClick={closeMenu}>
                Lost &amp; Found
              </NavLink>
            </li>
          </ul>

          <span className="navbar-divider" aria-hidden="true" />

          <div className="navbar-account-group">
            <NavLink
              to="/favorites"
              className="nav-link navbar-action-pill"
              onClick={closeMenu}
            >
              <svg
                className="navbar-action-icon navbar-favorites-heart"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FCACD1"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
              </svg>
              <span>Favorites</span>
            </NavLink>

            <NavLink
              to="/chats"
              className="nav-link navbar-action-pill"
              onClick={closeMenu}
            >
              <svg
                className="navbar-action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FCACD1"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                <circle cx="8.5" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="15.5" cy="12" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>Your Chats</span>
            </NavLink>

            <span
              className="navbar-divider navbar-account-divider"
              aria-hidden="true"
            />

            {isLoggedIn ? (
              <div className="navbar-account-area" aria-label="Account controls">
                <span className="navbar-avatar" aria-hidden="true">
                  {accountInitial}
                </span>
                <div className="navbar-account-text">
                  <span className="navbar-account-label">Your Account</span>
                  <button
                    type="button"
                    className="navbar-logout-btn"
                    onClick={handleLogout}
                  >
                    Log Out
                  </button>
                </div>
              </div>
            ) : (
              <NavLink
                to="/register"
                className="nav-link nav-link-cta"
                onClick={closeMenu}
              >
                Sign Up
              </NavLink>
            )}

            <NavLink
              to="/settings"
              className="navbar-settings-btn"
              aria-label="Settings"
              title="Settings"
              onClick={closeMenu}
            >
              <svg
                className="navbar-settings-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </NavLink>

            <div className="theme-selector-wrap" ref={themeWrapRef}>
              <button
                type="button"
                className="theme-trigger-btn"
                aria-label="Change website theme"
                aria-expanded={themeMenuOpen}
                onClick={() => setThemeMenuOpen((prev) => !prev)}
              >
                <img
                  src="/assets/theme-change.png"
                  alt="Theme selector"
                  className="theme-trigger-img"
                />
              </button>

              {themeMenuOpen && (
                <div className="theme-dropdown" role="menu">
                  {THEMES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      className={`theme-option ${
                        theme === item.id ? 'is-selected' : ''
                      }`}
                      onClick={() => handleSelectTheme(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
