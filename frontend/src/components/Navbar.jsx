
import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import PawIcon from './PawIcon';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const THEMES = [
  { id: 'white', label: 'White' },
  { id: 'pink', label: 'Pink' },
  { id: 'black', label: 'Black' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const { user, isLoggedIn, logout } = useAuth();

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('pawfinder-theme') || 'white';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pawfinder-theme', theme);
  }, [theme]);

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

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-left-group">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <PawIcon size={20} withCircle circleBg="var(--color-pastel-pink)" />
            <span>PawFinder</span>
            <img
              src={
                theme === 'white'
                  ? '/assets/paw-cat.jpg'
                  : '/assets/cat-paw.png'
              }
              alt=""
              aria-hidden="true"
              className="navbar-cat-deco"
            />
          </Link>

          <div className="navbar-quick-actions">
            <Link to="/chats" className="navbar-action-pill" onClick={closeMenu}>
              <img
                src="/assets/view-chats.png"
                alt=""
                aria-hidden="true"
                className="navbar-action-icon"
              />
              <span>Your Chats</span>
            </Link>

            <Link
              to="/lost-found"
              className="navbar-action-pill"
              onClick={closeMenu}
            >
              <img
                src="/assets/contact-us.png"
                alt=""
                aria-hidden="true"
                className="navbar-action-icon"
              />
              <span>Contact Us</span>
            </Link>
          </div>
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
          <ul className="navbar-links">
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

            {isLoggedIn ? (
              <>
                <li className="navbar-user-item">
                  <span className="navbar-user-name">
                    Hi, {user.name}!
                  </span>
                </li>

                <li>
                  <button
                    type="button"
                    className="nav-link"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink
                    to="/login"
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    Login
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/register"
                    className="nav-link nav-link-cta"
                    onClick={closeMenu}
                  >
                    Register
                  </NavLink>
                </li>
              </>
            )}

            <li className="theme-selector-wrap">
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
                      className={`theme-option ${theme === item.id ? 'is-selected' : ''
                        }`}
                      onClick={() => handleSelectTheme(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
