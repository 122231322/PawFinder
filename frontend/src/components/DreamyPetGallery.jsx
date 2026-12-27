import { Link } from 'react-router-dom';
import PawIcon from './PawIcon';
import { useLanguage } from '../context/LanguageContext';
import './DreamyPetGallery.css';

function DreamyPetGallery({ featuredAnimal, previewAnimal }) {
  const { t } = useLanguage();
  const mainPhotoAnimal = previewAnimal || featuredAnimal;

  return (
    <section
      className="dreamy-gallery-wrapper"
      aria-label="Interactive pet gallery"
    >
      <div className="dreamy-gallery-grid">
        {/* LEFT PANEL — MAIN PHOTO GALLERY */}
        <div className="dreamy-main-panel">
          <div className="dreamy-top-decor" aria-hidden="true">
            <svg
              className="decor-heart decor-heart-sm"
              viewBox="0 0 24 24"
              fill="#ffffff"
              stroke="#FCACD1"
              strokeWidth="2.2"
            >
              <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
            </svg>

            <svg
              className="decor-wings-center"
              viewBox="0 0 180 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Left Wing */}
              <path
                d="M72 28C56 12 30 6 14 14c8 6 14 9 22 10-10 3-16 8-18 14 9 2 18 0 26-4-4 6-4 11 0 15 10-2 20-10 28-21z"
                fill="#ffffff"
                stroke="#FCACD1"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Right Wing */}
              <path
                d="M108 28C124 12 150 6 166 14c-8 6-14 9-22 10 10 3 16 8 18 14-9 2-18 0-26-4 4 6 4 11 0 15-10-2-20-10-28-21z"
                fill="#ffffff"
                stroke="#FCACD1"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Center Heart */}
              <path
                d="M90 42s-10-6.5-13.5-12.5c-2.5-4.4.2-10 5.3-10 3 0 5.6 1.7 8.2 4.4 2.6-2.7 5.2-4.4 8.2-4.4 5.1 0 7.8 5.6 5.3 10C100 35.5 90 42 90 42z"
                fill="#ffffff"
                stroke="#FCACD1"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>

            <svg
              className="decor-heart decor-heart-sm"
              viewBox="0 0 24 24"
              fill="#ffffff"
              stroke="#FCACD1"
              strokeWidth="2.2"
            >
              <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
            </svg>
          </div>

          <div className="dreamy-photo-frame">
            {mainPhotoAnimal ? (
              <img
                key={mainPhotoAnimal.id}
                src={mainPhotoAnimal.image}
                alt={`${mainPhotoAnimal.name}, ${mainPhotoAnimal.species}`}
                className="dreamy-main-photo"
              />
            ) : (
              <div className="dreamy-photo-empty">
                <PawIcon size={36} withCircle circleBg="var(--color-pastel-pink)" />
                <p>No animal selected</p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL — HOVER PREVIEW */}
        <aside className="dreamy-preview-panel" aria-live="polite">
          {previewAnimal ? (
            <div key={previewAnimal.id} className="preview-content">
              <div className="preview-photo-wrap">
                <img
                  src={previewAnimal.image}
                  alt={previewAnimal.name}
                  className="preview-photo"
                />
                <span className="preview-species">{previewAnimal.species}</span>
              </div>

              <div className="preview-info">
                <h3>{previewAnimal.name}</h3>
                <p className="preview-meta">
                  {previewAnimal.age} • {previewAnimal.location}
                </p>
              </div>

              <Link
                to={`/pets/${previewAnimal.id}`}
                className="btn btn-primary preview-btn"
              >
                {t('common.viewProfile')}
              </Link>
            </div>
          ) : (
            <div className="preview-welcome">
              <PawIcon
                size={30}
                withCircle
                circleBg="var(--color-surface)"
                className="preview-welcome-paw"
              />
              <h3>{t('findPet.previewWelcomeTitle')}</h3>
              <p>{t('findPet.previewWelcomeDesc')}</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

export default DreamyPetGallery;
