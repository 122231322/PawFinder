import PawIcon from './PawIcon';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo-row">
            <PawIcon size={20} withCircle circleBg="var(--color-surface)" />
            <span className="footer-name">PawFinder</span>
          </div>
          <p className="footer-slogan">ყველა თათს — თავისი სახლი</p>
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
