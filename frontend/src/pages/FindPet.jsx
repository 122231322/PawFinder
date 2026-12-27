import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import AnimalCard from '../components/AnimalCard';
import { fetchPets } from '../utils/petsApi';
import './FindPet.css';

const ANIMAL_TYPES = ['All', 'Dog', 'Cat', 'Bird', 'Rabbit', 'Other'];
const KNOWN_TYPES = new Set(['dog', 'cat', 'bird', 'rabbit']);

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
            <h1>Find a Pet</h1>
          </div>
          <p>
            Discover wonderful animals waiting for loving homes. Filter by
            category, age, or location to meet your future best friend.
          </p>
          <div className="findpet-quickmatch-callout">
            <p className="findpet-quickmatch-text">
              Not sure who to pick? Take our Quick Match quiz and find a furry
              friend who fits your lifestyle!
            </p>
            <Link
              to="/quick-match"
              className="btn btn-primary findpet-quickmatch-btn"
            >
              <PawIcon size={17} color="currentColor" />
              <span>Take Quick Match</span>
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
              {type}
            </button>
          ))}
        </div>

        <p className="results-count">
          Showing <strong>{loading ? '...' : filteredAnimals.length}</strong>{' '}
          {filteredAnimals.length === 1 ? 'animal' : 'animals'}
        </p>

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

          {/* CENTER — ANIMAL LISTINGS */}
          <div className="findpet-main-col">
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
          </aside>
        </div>
      </div>
    </section>
  );
}

export default FindPet;
