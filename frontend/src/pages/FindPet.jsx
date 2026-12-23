import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import AnimalCard from '../components/AnimalCard';
import AiChatBubble from '../components/AiChatBubble';
import { fetchPets } from '../utils/petsApi';
import './FindPet.css';

const CATEGORIES = ['All', 'Dogs', 'Cats', 'Other'];

function FindPet() {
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
      const matchesCategory =
        selectedCategory === 'All' || animal.category === selectedCategory;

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
            <h1>Find a Pet</h1>
          </div>
          <p>
            Discover wonderful animals waiting for loving homes. Filter by
            category, age, or location to meet your future best friend.
          </p>
        </header>

        <div className="category-pills" role="group" aria-label="Animal categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-pill ${selectedCategory === category ? 'is-active' : ''
                }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="findpet-three-col">
          {/* LEFT SIDEBAR — FILTERS */}
          <aside className="findpet-left-sidebar" aria-label="Search and filter pets">
            <div className="filter-sidebar-card">
              <div className="filter-field">
                <label htmlFor="pet-search">Search</label>
                <input
                  id="pet-search"
                  type="text"
                  placeholder="Name, breed, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="filter-field">
                <label htmlFor="pet-age">Age</label>
                <select
                  id="pet-age"
                  value={selectedAge}
                  onChange={(e) => setSelectedAge(e.target.value)}
                >
                  <option value="">Any Age</option>
                  <option value="young">Young</option>
                  <option value="adult">Adult</option>
                  <option value="senior">Senior</option>
                </select>
              </div>

              <div className="filter-field">
                <label htmlFor="pet-location">Location</label>
                <select
                  id="pet-location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  <option value="">All Locations</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-secondary filter-reset-btn"
                onClick={resetFilters}
              >
                Reset
              </button>
            </div>
          </aside>

          {/* CENTER — ANIMAL GALLERY */}
          <div className="findpet-main-col">
            <p className="results-count">
              Showing <strong>{loading ? '...' : filteredAnimals.length}</strong>{' '}
              {filteredAnimals.length === 1 ? 'animal' : 'animals'}
            </p>

            <div className="dreamy-main-panel">
              <div className="dreamy-top-decor" aria-hidden="true">
                <svg
                  className="decor-heart-sm"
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
                  <path
                    d="M72 28C56 12 30 6 14 14c8 6 14 9 22 10-10 3-16 8-18 14 9 2 18 0 26-4-4 6-4 11 0 15 10-2 20-10 28-21z"
                    fill="#ffffff"
                    stroke="#FCACD1"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M108 28C124 12 150 6 166 14c-8 6-14 9-22 10 10 3 16 8 18 14-9 2-18 0-26-4 4 6 4 11 0 15-10-2-20-10-28-21z"
                    fill="#ffffff"
                    stroke="#FCACD1"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M90 42s-10-6.5-13.5-12.5c-2.5-4.4.2-10 5.3-10 3 0 5.6 1.7 8.2 4.4 2.6-2.7 5.2-4.4 8.2-4.4 5.1 0 7.8 5.6 5.3 10C100 35.5 90 42 90 42z"
                    fill="#ffffff"
                    stroke="#FCACD1"
                    strokeWidth="3"
                  />
                </svg>

                <svg
                  className="decor-heart-sm"
                  viewBox="0 0 24 24"
                  fill="#ffffff"
                  stroke="#FCACD1"
                  strokeWidth="2.2"
                >
                  <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
                </svg>
              </div>

              <div className="dreamy-photo-frame">
                {!loading && !error && filteredAnimals[0] && (
                  <img
                    key={(activePreview || filteredAnimals[0]).id}
                    src={(activePreview || filteredAnimals[0]).image}
                    alt={(activePreview || filteredAnimals[0]).name}
                    className="dreamy-main-photo"
                  />
                )}
              </div>
            </div>

            {loading ? (
              <div className="listings-container">
                <div className="listings-empty-state">
                  <h2>Loading lovely pets...</h2>
                  <p>Please wait while we find animals looking for a home.</p>
                </div>
              </div>
            ) : error ? (
              <div className="listings-container">
                <div className="listings-empty-state">
                  <h2>Couldn't Load Pets</h2>
                  <p>{error}</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setRetryCount((count) => count + 1)}
                  >
                    Try Again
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
                      ? 'No Pets Available Yet'
                      : 'No Matching Pets Found'}
                  </h2>
                  <p>
                    {pets.length === 0
                      ? 'New animals looking for loving homes will appear here.'
                      : 'Try adjusting your search or filters to see more animals waiting for a home.'}
                  </p>
                  {pets.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={resetFilters}
                    >
                      Reset Filters
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR — PREVIEW + AI CHAT */}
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
                      {activePreview.species}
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
                      {activePreview.breed || activePreview.species}
                    </p>

                    <dl className="preview-details-grid">
                      <div>
                        <dt>Age</dt>
                        <dd>{activePreview.age}</dd>
                      </div>
                      <div>
                        <dt>Gender</dt>
                        <dd>{activePreview.gender}</dd>
                      </div>
                      <div>
                        <dt>Location</dt>
                        <dd>{activePreview.location}</dd>
                      </div>
                    </dl>
                  </div>

                  <Link
                    to={`/pets/${activePreview.id}`}
                    className="btn btn-primary preview-btn"
                  >
                    View Full Profile
                  </Link>
                </div>
              ) : (
                <div className="preview-welcome">
                  <PawIcon
                    size={30}
                    withCircle
                    circleBg="var(--color-surface)"
                  />
                  <h3>Pet Preview</h3>
                  <p>
                    Hover over any animal card to preview their photos and
                    details.
                  </p>
                </div>
              )}
            </div>

            <div className="findpet-ai-slot">
              <AiChatBubble />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default FindPet;
