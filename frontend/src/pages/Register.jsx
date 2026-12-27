import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import { registerUser } from '../utils/authApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Auth.css';

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    try {
      setLoading(true);

      const data = await registerUser({
        name,
        email,
        password,
      });

      login(data.user, data.token);

      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page-section auth-section">
      <div className="container">
        <div className="auth-card">
          <div className="auth-header">
            <PawIcon
              size={26}
              withCircle
              circleBg="var(--color-pastel-pink)"
              className="auth-paw-badge"
            />
            <h1>{t('auth.registerTitle')}</h1>
            <p className="auth-subtitle">{t('auth.registerSubtitle')}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="register-name">{t('auth.name')}</label>
              <input
                id="register-name"
                type="text"
                placeholder={t('auth.name')}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-email">{t('auth.email')}</label>
              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-password">{t('auth.password')}</label>
              <input
                id="register-password"
                type="password"
                placeholder="••••••••"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </div>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={loading}
            >
              {loading ? t('common.loading') : t('auth.registerBtn')}
            </button>
          </form>

          <p className="auth-footer">
            {t('auth.hasAccount')} <Link to="/login">{t('auth.loginBtn')}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;
