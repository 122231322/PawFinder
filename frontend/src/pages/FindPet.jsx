import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import AnimalCard from '../components/AnimalCard';
import { fetchPets } from '../utils/petsApi';
import { useLanguage } from '../context/LanguageContext';
import './FindPet.css';

const ANIMAL_TYPES = ['All', 'Dog', 'Cat', 'Bird', 'Rabbit', 'Other'];
const KNOWN_TYPES = new Set(['dog', 'cat', 'bird', 'rabbit']);

function FindPet() {
  const {
    t,
    language,
    localizeSpecies,
    localizeGender,
    localizeLocation,
    localizeAge,
    localizeBreed,
  } = useLanguage();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAge, setSelectedAge] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [previewAnimal, setPreviewAnimal] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadPets() {
      try {
        setLoading(true);
        setError('');

        const data = await fetchPets();

        if (isMounted) {
          setPets(data.filter((pet) => pet.status === 'Available'));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load pets.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPets();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const handleSelectPreview = (animal) => {
    setPreviewAnimal(animal);
    setCarouselIndex(0);
  };

  const filteredAnimals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return pets.filter((animal) => {
      const normalizedSpecies = (animal.species || '').trim().toLowerCase();
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Other'
          ? !KNOWN_TYPES.has(normalizedSpecies)
          : normalizedSpecies === selectedCategory.toLowerCase());

      const matchesAge =
        !selectedAge ||
        (animal.ageGroup || '').toLowerCase() === selectedAge;

      const matchesLocation =
        !selectedLocation || animal.location === selectedLocation;

      const matchesSearch =
        !query ||
        animal.name.toLowerCase().includes(query) ||
        (animal.breed || '').toLowerCase().includes(query) ||
        animal.species.toLowerCase().includes(query) ||
        animal.location.toLowerCase().includes(query);

      return (
        matchesCategory && matchesAge && matchesLocation && matchesSearch
      );
    });
  }, [pets, searchQuery, selectedCategory, selectedAge, selectedLocation]);

  const locations = useMemo(
    () => Array.from(new Set(pets.map((animal) => animal.location))).sort(),
    [pets]
  );

  const activePreview =
    filteredAnimals.find((animal) => animal.id === previewAnimal?.id) || null;

  const previewImages = activePreview
    ? activePreview.images?.length > 0
      ? activePreview.images
      : [activePreview.image]
    : [];

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedAge('');
    setSelectedLocation('');
  };

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <div className="find-pet-title-row">
            <PawIcon size={24} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>{t('findPet.title')}</h1>
          </div>
          <p>{t('findPet.subtitle')}</p>
          <div className="findpet-quickmatch-callout">
            <p className="findpet-quickmatch-text">
              {t('findPet.quickMatchPrompt')}
            </p>
            <Link
              to="/quick-match"
              className="btn btn-primary findpet-quickmatch-btn"
            >
              <PawIcon size={17} color="currentColor" />
              <span>{t('findPet.quickMatchBtn')}</span>
            </Link>
          </div>
        </header>

        <div className="category-pills" role="group" aria-label="Animal types">
          {ANIMAL_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={`category-pill ${
                selectedCategory === type ? 'is-active' : ''
              }`}
              onClick={() => setSelectedCategory(type)}
            >
              {t(`findPet.cat${type}`)}
            </button>
          ))}
        </div>

        <p className="results-count">
          {t('findPet.showingPrefix')}{' '}
          <strong>{loading ? '...' : filteredAnimals.length}</strong>{' '}
          {filteredAnimals.length === 1
            ? t('findPet.animalSingular')
            : t('findPet.animalPlural')}
        </p>

        <div className="findpet-three-col">
          {/* LEFT SIDEBAR — FILTERS */}
          <aside className="findpet-left-sidebar" aria-label="Search and filter pets">
            <div className="filter-sidebar-card">
              <div className="filter-field">
                <label htmlFor="pet-search">{t('findPet.searchLabel')}</label>
                <input
                  id="pet-search"
                  type="text"
                  placeholder={t('findPet.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="filter-field">
                <label htmlFor="pet-age">{t('findPet.ageLabel')}</label>
                <select
                  id="pet-age"
                  value={selectedAge}
                  onChange={(e) => setSelectedAge(e.target.value)}
                >
                  <option value="">{t('findPet.anyAge')}</option>
                  <option value="young">{t('findPet.ageYoung')}</option>
                  <option value="adult">{t('findPet.ageAdult')}</option>
                  <option value="senior">{t('findPet.ageSenior')}</option>
                </select>
              </div>

              <div className="filter-field">
                <label htmlFor="pet-location">{t('findPet.locationLabel')}</label>
                <select
                  id="pet-location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  <option value="">{t('findPet.allLocations')}</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {localizeLocation(loc)}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-secondary filter-reset-btn"
                onClick={resetFilters}
              >
                {t('findPet.reset')}
              </button>
            </div>
          </aside>

          {/* CENTER — ANIMAL LISTINGS */}
          <div className="findpet-main-col">
            {loading ? (
              <div className="listings-container">
                <div className="listings-empty-state">
                  <h2>{t('findPet.loadingTitle')}</h2>
                  <p>{t('findPet.loadingDesc')}</p>
                </div>
              </div>
            ) : error ? (
              <div className="listings-container">
                <div className="listings-empty-state">
                  <h2>{t('findPet.errorTitle')}</h2>
                  <p>{error}</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setRetryCount((count) => count + 1)}
                  >
                    {t('home.newsTryAgain')}
                  </button>
                </div>
              </div>
            ) : filteredAnimals.length > 0 ? (
              <div className="pets-grid">
                {filteredAnimals.map((animal) => (
                  <AnimalCard
                    key={animal.id}
                    animal={animal}
                    onPreview={handleSelectPreview}
                  />
                ))}
              </div>
            ) : (
              <div className="listings-container">
                <div className="listings-empty-state">
                  <PawIcon
                    size={28}
                    withCircle
                    circleBg="var(--color-pastel-pink)"
                    className="empty-icon-wrap"
                  />
                  <h2>
                    {pets.length === 0
                      ? t('findPet.emptyNoPetsTitle')
                      : t('findPet.emptyTitle')}
                  </h2>
                  <p>
                    {pets.length === 0
                      ? t('findPet.emptyNoPetsDesc')
                      : t('findPet.emptyDesc')}
                  </p>
                  {pets.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={resetFilters}
                    >
                      {t('findPet.resetFilters')}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR — PREVIEW */}
          <aside className="findpet-sticky-col" aria-live="polite">
            <div className="dreamy-preview-panel">
              {activePreview ? (
                <div key={activePreview.id} className="preview-content">
                  <div className="preview-photo-wrap">
                    <img
                      src={previewImages[carouselIndex] || activePreview.image}
                      alt={`${activePreview.name} photo ${carouselIndex + 1}`}
                      className="preview-photo"
                    />

                    <span className="preview-species">
                      {localizeSpecies(activePreview.species)}
                    </span>

                    {previewImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          className="carousel-arrow carousel-prev"
                          aria-label="Previous photo"
                          onClick={() =>
                            setCarouselIndex((prev) =>
                              prev === 0 ? previewImages.length - 1 : prev - 1
                            )
                          }
                        >
                          ‹
                        </button>

                        <button
                          type="button"
                          className="carousel-arrow carousel-next"
                          aria-label="Next photo"
                          onClick={() =>
                            setCarouselIndex((prev) =>
                              prev === previewImages.length - 1 ? 0 : prev + 1
                            )
                          }
                        >
                          ›
                        </button>

                        <div className="carousel-dots" aria-hidden="true">
                          {previewImages.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              className={`carousel-dot ${idx === carouselIndex ? 'is-active' : ''
                                }`}
                              onClick={() => setCarouselIndex(idx)}
                              aria-label={`Show photo ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="preview-info">
                    <h3>{activePreview.name}</h3>
                    <p className="preview-breed">
                      {activePreview.breed ? (
                        language === 'ka' && localizeBreed(activePreview.breed) ? (
                          <>
                            <span className="breed-line">
                              {activePreview.breed}
                            </span>
                            <span className="breed-line">
                              {localizeBreed(activePreview.breed)}
                            </span>
                          </>
                        ) : (
                          activePreview.breed
                        )
                      ) : (
                        localizeSpecies(activePreview.species)
                      )}
                    </p>

                    <dl className="preview-details-grid">
                      <div>
                        <dt>{t('common.age')}</dt>
                        <dd>{localizeAge(activePreview.age)}</dd>
                      </div>
                      <div>
                        <dt>{t('common.gender')}</dt>
                        <dd>{localizeGender(activePreview.gender)}</dd>
                      </div>
                      <div>
                        <dt>{t('common.location')}</dt>
                        <dd>{localizeLocation(activePreview.location)}</dd>
                      </div>
                    </dl>
                  </div>

                  <Link
                    to={`/pets/${activePreview.id}`}
                    className="btn btn-primary preview-btn"
                  >
                    {t('findPet.viewFullProfile')}
                  </Link>
                </div>
              ) : (
                <div className="preview-welcome">
                  <PawIcon
                    size={30}
                    withCircle
                    circleBg="var(--color-surface)"
                  />
                  <h3>{t('findPet.previewWelcomeTitle')}</h3>
                  <p>{t('findPet.previewWelcomeDesc')}</p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default FindPet;
