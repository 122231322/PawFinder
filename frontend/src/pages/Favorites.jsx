import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import FavoriteHeartButton from '../components/FavoriteHeartButton';
import PawIcon from '../components/PawIcon';
import './Favorites.css';

function Favorites() {
  const { isLoggedIn, isAuthLoading } = useAuth();
  const { favoritePets, loading, removeMultiple } = useFavorites();
  const navigate = useNavigate();

  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [removing, setRemoving] = useState(false);

  const allSelected =
    favoritePets.length > 0 && selectedIds.size === favoritePets.length;

  const enterSelectionMode = () => {
    setSelectionMode(true);
    setSelectedIds(new Set());
  };

  const exitSelectionMode = () => {
    setSelectionMode(false);
    setSelectedIds(new Set());
    setShowConfirmModal(false);
  };

  const toggleSelectPet = (petId) => {
    const idStr = String(petId);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(idStr)) {
        next.delete(idStr);
      } else {
        next.add(idStr);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(
        new Set(favoritePets.map((pet) => String(pet.id || pet._id)))
      );
    }
  };

  const handleConfirmRemove = async () => {
    if (selectedIds.size === 0) return;
    setRemoving(true);
    await removeMultiple(Array.from(selectedIds));
    setRemoving(false);
    setShowConfirmModal(false);
    setSelectionMode(false);
    setSelectedIds(new Set());
  };

  if (isAuthLoading) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="favorites-state-card">
            <PawIcon size={28} withCircle circleBg="var(--color-pastel-pink)" />
            <h2>Loading Favorites...</h2>
            <p>Checking your saved pets.</p>
          </div>
        </div>
      </section>
    );
  }

  if (!isLoggedIn) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="favorites-state-card">
            <div className="favorites-state-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="#FCACD1" width="36" height="36">
                <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
              </svg>
            </div>
            <h1>Save Your Favorite Pets</h1>
            <p>
              Log in or create an account to save your favorite companions and
              access them from any device.
            </p>
            <div className="favorites-state-actions">
              <Link to="/login" className="btn btn-primary">
                Log In
              </Link>
              <Link to="/register" className="btn btn-secondary">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <header className="favorites-header">
          <div className="favorites-header-text">
            <div className="favorites-title-row">
              <PawIcon size={24} withCircle circleBg="var(--color-pastel-pink)" />
              <h1>Your Favorites</h1>
            </div>
            <p>
              Pets you have saved for adoption. Come back anytime to meet or
              chat about them.
            </p>
          </div>

          {favoritePets.length > 0 && (
            <div className="favorites-toolbar">
              {!selectionMode ? (
                <button
                  type="button"
                  className="btn btn-secondary favorites-select-btn"
                  onClick={enterSelectionMode}
                >
                  Select
                </button>
              ) : (
                <div className="favorites-selection-controls">
                  <span className="favorites-selected-count">
                    {selectedIds.size} selected
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary favorites-control-btn"
                    onClick={handleSelectAll}
                  >
                    {allSelected ? 'Deselect All' : 'Select All'}
                  </button>
                  <button
                    type="button"
                    className="btn favorites-remove-btn"
                    disabled={selectedIds.size === 0}
                    onClick={() => setShowConfirmModal(true)}
                  >
                    Remove Selected
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary favorites-control-btn"
                    onClick={exitSelectionMode}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </header>

        {loading ? (
          <div className="favorites-state-card">
            <PawIcon size={28} withCircle circleBg="var(--color-pastel-pink)" />
            <h2>Loading your favorites...</h2>
            <p>Fetching your saved pets.</p>
          </div>
        ) : favoritePets.length === 0 ? (
          <div className="favorites-state-card">
            <div className="favorites-state-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FCACD1"
                strokeWidth="2"
                width="40"
                height="40"
              >
                <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
              </svg>
            </div>
            <h2>You haven&apos;t found your favorites yet!</h2>
            <p>
              Tap the heart icon on any pet listing to save them here for later.
            </p>
            <Link to="/pets" className="btn btn-primary">
              Find a Pet
            </Link>
          </div>
        ) : (
          <div className="favorites-grid">
            {favoritePets.map((pet) => {
              const petId = String(pet.id || pet._id);
              const isSelected = selectedIds.has(petId);

              return (
                <article
                  key={petId}
                  className={`pet-card favorites-card ${
                    selectionMode ? 'is-selectable' : ''
                  } ${isSelected ? 'is-selected' : ''}`}
                  onClick={
                    selectionMode ? () => toggleSelectPet(petId) : undefined
                  }
                >
                  <div className="pet-card-image-wrap">
                    <img
                      src={pet.image}
                      alt={`${pet.name}, ${pet.species}`}
                      className="pet-card-image"
                    />
                    <span className="pet-card-species">{pet.species}</span>

                    {selectionMode ? (
                      <label
                        className="fav-select-checkbox-wrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          className="fav-select-checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectPet(petId)}
                          aria-label={`Select ${pet.name}`}
                        />
                        <span className="fav-select-indicator" />
                      </label>
                    ) : (
                      <FavoriteHeartButton pet={pet} />
                    )}
                  </div>

                  <div className="pet-card-body">
                    <h2 className="pet-card-name">{pet.name}</h2>

                    <dl className="pet-card-meta">
                      <div className="pet-meta-row">
                        <dt>Age</dt>
                        <dd>{pet.age}</dd>
                      </div>
                      <div className="pet-meta-row">
                        <dt>Gender</dt>
                        <dd>{pet.gender || 'Unknown'}</dd>
                      </div>
                      <div className="pet-meta-row">
                        <dt>Location</dt>
                        <dd>{pet.location}</dd>
                      </div>
                    </dl>

                    <div
                      className="favorites-card-actions"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Link
                        to={`/pets/${petId}`}
                        className="btn btn-paw-tab favorites-adopt-btn"
                      >
                        <img
                          src="/assets/pawfinder-paw.png"
                          alt=""
                          aria-hidden="true"
                          className="btn-paw-sticker"
                        />
                        <span>Adopt {pet.name}</span>
                      </Link>
                      <button
                        type="button"
                        className="btn btn-secondary favorites-action-btn"
                        onClick={() =>
                          navigate('/chats', {
                            state: {
                              petId,
                              petName: pet.name,
                              petSpecies: pet.species,
                            },
                          })
                        }
                      >
                        <img
                          src="/assets/favorites-chat-clean.png"
                          alt=""
                          aria-hidden="true"
                          className="favorites-chat-sticker"
                        />
                        <span>Chat</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {showConfirmModal && (
        <div
          className="favorites-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="favorites-confirm-title"
        >
          <div className="favorites-modal">
            <h2 id="favorites-confirm-title">Remove Selected Favorites?</h2>
            <p>
              Are you sure you want to remove {selectedIds.size}{' '}
              {selectedIds.size === 1 ? 'pet' : 'pets'} from your favorites?
            </p>
            <div className="favorites-modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowConfirmModal(false)}
                disabled={removing}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn favorites-remove-btn"
                onClick={handleConfirmRemove}
                disabled={removing}
              >
                {removing ? 'Removing...' : 'Remove'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Favorites;
