import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import './FavoriteHeartButton.css';

function FavoriteHeartButton({ pet, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [animating, setAnimating] = useState(false);
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const petId = pet?.id || pet?._id;
  const favorited = isFavorite(petId);

  const handleClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (pending) return;
    setPending(true);

    try {
      const result = await toggleFavorite(pet);

      if (result?.requiresAuth) {
        navigate('/login', {
          state: {
            from: location.pathname,
            message: 'Please log in to save your favorite pets!',
          },
        });
        return;
      }

      if (result?.success && result.favorited) {
        setAnimating(true);
        setTimeout(() => setAnimating(false), 420);
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      type="button"
      className={`fav-heart-btn ${favorited ? 'is-favorited' : ''} ${
        animating ? 'is-animating' : ''
      } ${className}`.trim()}
      onClick={handleClick}
      aria-label={
        favorited
          ? `Remove ${pet?.name || 'pet'} from favorites`
          : `Add ${pet?.name || 'pet'} to favorites`
      }
      aria-pressed={favorited}
      title={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
    >
      <svg
        className="fav-heart-svg"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 21s-7-4.5-9.5-8.8C.6 8.8 2.5 4.5 6.4 4.5c2.2 0 4 1.2 5.6 3.1 1.6-1.9 3.4-3.1 5.6-3.1 3.9 0 5.8 4.3 3.9 7.7C19 16.5 12 21 12 21z" />
      </svg>
    </button>
  );
}

export default FavoriteHeartButton;
