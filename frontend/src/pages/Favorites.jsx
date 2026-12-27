import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { useLanguage } from '../context/LanguageContext';
import FavoriteHeartButton from '../components/FavoriteHeartButton';
import PawIcon from '../components/PawIcon';
import './Favorites.css';

function Favorites() {
  const { isLoggedIn, isAuthLoading } = useAuth();
  const { favoritePets, loading, removeMultiple } = useFavorites();
  const {
    t,
    localizeSpecies,
    localizeGender,
    localizeLocation,
    localizeAge,
  } = useLanguage();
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
            <h2>{t('common.loading')}</h2>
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
            <h1>{t('favorites.loginTitle')}</h1>
            <p>{t('favorites.loginDesc')}</p>
            <div className="favorites-state-actions">
              <Link to="/login" className="btn btn-primary">
                {t('auth.loginBtn')}
              </Link>
              <Link to="/register" className="btn btn-secondary">
                {t('auth.registerBtn')}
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
              <h1>{t('favorites.title')}</h1>
            </div>
            <p>{t('favorites.subtitle')}</p>
          </div>

          {favoritePets.length > 0 && (
            <div className="favorites-toolbar">
              {!selectionMode ? (
                <button
                  type="button"
                  className="btn btn-secondary favorites-select-btn"
                  onClick={enterSelectionMode}
                >
                  {t('favorites.selectMode')}
                </button>
              ) : (
                <div className="favorites-selection-controls">
                  <span className="favorites-selected-count">
                    {t('favorites.selectedCount', { count: selectedIds.size })}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary favorites-control-btn"
                    onClick={handleSelectAll}
                  >
                    {allSelected
                      ? t('favorites.deselectAll')
                      : t('favorites.selectAll')}
                  </button>
                  <button
                    type="button"
                    className="btn favorites-remove-btn"
                    disabled={selectedIds.size === 0}
                    onClick={() => setShowConfirmModal(true)}
                  >
                    {t('favorites.removeSelected')}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary favorites-control-btn"
                    onClick={exitSelectionMode}
                  >
                    {t('common.cancel')}
                  </button>
                </div>
              )}
            </div>
          )}
        </header>

        {loading ? (
          <div className="favorites-state-card">
            <PawIcon size={28} withCircle circleBg="var(--color-pastel-pink)" />
            <h2>{t('favorites.loadingTitle')}</h2>
            <p>{t('favorites.loadingDesc')}</p>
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
            <h2>{t('favorites.emptyTitle')}</h2>
            <p>{t('favorites.emptyDesc')}</p>
            <Link to="/pets" className="btn btn-primary">
              {t('favorites.browseBtn')}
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
                    <span className="pet-card-species">
                      {localizeSpecies(pet.species)}
                    </span>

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
                        <dt>{t('common.age')}</dt>
                        <dd>{localizeAge(pet.age)}</dd>
                      </div>
                      <div className="pet-meta-row">
                        <dt>{t('common.gender')}</dt>
                        <dd>{localizeGender(pet.gender)}</dd>
                      </div>
                      <div className="pet-meta-row">
                        <dt>{t('common.location')}</dt>
                        <dd>{localizeLocation(pet.location)}</dd>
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
                        <span>{t('common.adopt', { name: pet.name })}</span>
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
                        <span>{t('favorites.chatBtn')}</span>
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
            <h2 id="favorites-confirm-title">{t('favorites.modalTitle')}</h2>
            <p>{t('favorites.modalDesc', { count: selectedIds.size })}</p>
            <div className="favorites-modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowConfirmModal(false)}
                disabled={removing}
              >
                {t('common.cancel')}
              </button>
              <button
                type="button"
                className="btn favorites-remove-btn"
                onClick={handleConfirmRemove}
                disabled={removing}
              >
                {removing ? t('favorites.removing') : t('favorites.remove')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Favorites;
