import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import SharePetButton from '../components/SharePetButton';
import { fetchPetById } from '../utils/petsApi';
import { useLanguage } from '../context/LanguageContext';
import './PetProfile.css';

const HEART_OFFSETS = [
  { x: -46, y: -52, delay: '0ms', scale: 0.95 },
  { x: -20, y: -66, delay: '40ms', scale: 1.1 },
  { x: 6, y: -60, delay: '20ms', scale: 0.9 },
  { x: 30, y: -68, delay: '60ms', scale: 1.05 },
  { x: 52, y: -48, delay: '30ms', scale: 0.85 },
];

function PetProfile() {
  const { id } = useParams();
  const {
    t,
    language,
    localizeSpecies,
    localizeGender,
    localizeLocation,
    localizeAge,
    localizeBreed,
    localizeTrait,
    localizeDescription,
  } = useLanguage();

  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [heartBursts, setHeartBursts] = useState([]);
  const burstTimeoutsRef = useRef([]);

  useEffect(() => {
    const timeouts = burstTimeoutsRef.current;
    return () => {
      timeouts.forEach((timerId) => clearTimeout(timerId));
    };
  }, []);

  const handleAdoptClick = () => {
    const burstId = Date.now() + Math.random();
    setHeartBursts((prev) => [...prev, burstId]);

    const timerId = setTimeout(() => {
      setHeartBursts((prev) => prev.filter((item) => item !== burstId));
      burstTimeoutsRef.current = burstTimeoutsRef.current.filter(
        (t) => t !== timerId
      );
    }, 950);

    burstTimeoutsRef.current.push(timerId);
  };

  useEffect(() => {
    let isMounted = true;

    async function loadPet() {
      try {
        setLoading(true);
        setError('');

        const data = await fetchPetById(id);

        if (isMounted) {
          setAnimal(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load pet profile.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPet();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="profile-not-found">
            <h1>{t('common.loading')}</h1>
          </div>
        </div>
      </section>
    );
  }

  if (error || !animal) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="profile-not-found">
            <PawIcon size={28} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>{t('petProfile.notFoundTitle')}</h1>
            <p>{error || t('petProfile.notFoundDesc')}</p>
            <Link to="/pets" className="btn btn-primary">
              {t('petProfile.back')}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="profile-back-row">
          <Link to="/pets" className="profile-back-link">
            ← {t('petProfile.back')}
          </Link>
        </div>

        <div className="profile-card">
          <div className="profile-image-wrap">
            <img
              src={animal.image}
              alt={`${animal.name}, ${animal.species}`}
              className="profile-image"
            />
          </div>

          <div className="profile-details">
            <div className="profile-header">
              <span className="profile-species-badge">
                {localizeSpecies(animal.species)}
              </span>
              <h1>{animal.name}</h1>
              {animal.breed && (
                <p className="profile-breed">
                  {language === 'ka' && localizeBreed(animal.breed) ? (
                    <>
                      <span className="breed-line">{animal.breed}</span>
                      <span className="breed-line">
                        {localizeBreed(animal.breed)}
                      </span>
                    </>
                  ) : (
                    animal.breed
                  )}
                </p>
              )}
            </div>

            <dl className="profile-facts">
              <div className="profile-fact">
                <dt>{t('common.age')}</dt>
                <dd>{localizeAge(animal.age)}</dd>
              </div>
              <div className="profile-fact">
                <dt>{t('common.gender')}</dt>
                <dd>{localizeGender(animal.gender)}</dd>
              </div>
              <div className="profile-fact">
                <dt>{t('common.location')}</dt>
                <dd>{localizeLocation(animal.location)}</dd>
              </div>
            </dl>

            <div className="profile-section">
              <h2>{t('petProfile.personality')}</h2>
              <div className="personality-tags">
                {(animal.personality || []).map((trait) => (
                  <span key={trait} className="personality-tag">
                    {localizeTrait(trait)}
                  </span>
                ))}
              </div>
            </div>

            <div className="profile-section">
              <h2>{t('petProfile.about', { name: animal.name })}</h2>
              <p className="profile-description">
                {localizeDescription(animal.description, animal)}
              </p>
            </div>

            <div className="profile-actions">
              <div className="adopt-btn-wrap">
                <button
                  type="button"
                  className="btn btn-paw-tab"
                  onClick={handleAdoptClick}
                >
                  <img
                    src="/assets/pawfinder-paw.png"
                    alt=""
                    aria-hidden="true"
                    className="btn-paw-sticker"
                  />
                  <span>{t('common.adopt', { name: animal.name })}</span>
                </button>

                {heartBursts.map((burstId) => (
                  <span
                    key={burstId}
                    className="adopt-heart-burst"
                    aria-hidden="true"
                  >
                    {HEART_OFFSETS.map((heart, idx) => (
                      <svg
                        key={idx}
                        className="adopt-heart-particle"
                        viewBox="0 0 24 24"
                        fill="#FCACD1"
                        style={{
                          '--heart-x': `${heart.x}px`,
                          '--heart-y': `${heart.y}px`,
                          '--heart-scale': heart.scale,
                          animationDelay: heart.delay,
                        }}
                      >
                        <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
                      </svg>
                    ))}
                  </span>
                ))}
              </div>
              <SharePetButton pet={animal} variant="button" />
              <Link to="/pets" className="btn btn-secondary">
                {t('home.browsePets')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PetProfile;
