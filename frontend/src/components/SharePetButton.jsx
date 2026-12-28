import { useEffect, useRef, useState } from 'react';
import { sharePetListing } from '../utils/sharePet';
import { useLanguage } from '../context/LanguageContext';
import './SharePetButton.css';

function SharePetButton({ pet, variant = 'icon', className = '' }) {
  const { t } = useLanguage();
  const [feedback, setFeedback] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showFeedback = (message) => {
    setFeedback(message);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setFeedback('');
    }, 2200);
  };

  const handleShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const result = await sharePetListing(pet);
      if (result.method === 'clipboard') {
        showFeedback(t('favorites.copied'));
      }
    } catch {
      showFeedback(t('favorites.shareError'));
    }
  };

  const handleStopPropagation = (e) => {
    e.stopPropagation();
  };

  if (variant === 'button') {
    return (
      <div className={`share-btn-wrap ${className}`.trim()}>
        <button
          type="button"
          className="btn btn-secondary share-profile-btn"
          onClick={handleShare}
          aria-label={`Share ${pet?.name || 'pet'} listing`}
        >
          <svg
            className="share-btn-svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          <span>{t('favorites.share')}</span>
        </button>

        {feedback && (
          <span className="share-toast share-toast-inline" role="status">
            {feedback}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`share-icon-wrap ${className}`.trim()}
      onClick={handleStopPropagation}
    >
      <button
        type="button"
        className="share-icon-btn"
        onClick={handleShare}
        aria-label={`Share ${pet?.name || 'pet'} listing`}
        title={`Share ${pet?.name || 'pet'}`}
      >
        <svg
          className="share-icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      </button>

      {feedback && (
        <span className="share-toast" role="status">
          {feedback}
        </span>
      )}
    </div>
  );
}

export default SharePetButton;
