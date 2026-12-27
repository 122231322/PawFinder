import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const BRAND_COLORS = [
  '#D6FCFF',
  '#FFD9EF',
  '#F5F7CD',
  '#907162',
  '#FCACD1',
];

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo-row">
            <img
              src="/assets/pawfinder-paw.png"
              alt=""
              aria-hidden="true"
              className="footer-paw-img"
            />
            <span className="footer-name">PawFinder</span>
          </Link>
          <p className="footer-slogan">{t('footer.slogan')}</p>
        </div>

        <div className="footer-center">
          <Link to="/lost-found" className="footer-contact-link">
            <img
              src="/assets/contact-us.png"
              alt=""
              aria-hidden="true"
              className="footer-contact-icon"
            />
            <span>{t('footer.contactUs')}</span>
          </Link>

          <div className="footer-palette" aria-label={t('footer.ourColors')}>
            <span className="footer-palette-label">{t('footer.ourColors')}</span>
            <ul className="footer-swatches">
              {BRAND_COLORS.map((hex) => (
                <li key={hex} className="footer-swatch-item">
                  <button
                    type="button"
                    className="footer-swatch"
                    style={{ backgroundColor: hex }}
                    aria-label={`Color ${hex}`}
                    title={hex}
                    data-hex={hex}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-partner">
          <a
            href="https://www.tbceducation.ge/"
            target="_blank"
            rel="noopener noreferrer"
            className="tbc-logo-link"
            aria-label="Visit TBC Education website"
          >
            <img
              src="/tbc-education-logo.png"
              alt="TBC Education"
              className="tbc-logo-img"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
