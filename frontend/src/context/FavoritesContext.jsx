import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useAuth } from './AuthContext';
import {
  addFavoriteApi,
  fetchFavorites,
  removeFavoriteApi,
  removeMultipleFavoritesApi,
} from '../utils/favoritesApi';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { token, isLoggedIn } = useAuth();
  const [favoritePets, setFavoritePets] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [loading, setLoading] = useState(false);

  const loadFavorites = useCallback(async () => {
    if (!isLoggedIn || !token) {
      setFavoritePets([]);
      setFavoriteIds(new Set());
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await fetchFavorites(token);
      setFavoritePets(data.favorites);
      setFavoriteIds(new Set(data.favoriteIds.map(String)));
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn, token]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const isFavorite = useCallback(
    (petId) => {
      if (!petId) return false;
      return favoriteIds.has(String(petId));
    },
    [favoriteIds]
  );

  const toggleFavorite = useCallback(
    async (pet) => {
      if (!isLoggedIn || !token) {
        return { requiresAuth: true };
      }

      const petId = String(pet.id || pet._id);
      const currentlyFav = favoriteIds.has(petId);

      // Optimistic update
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (currentlyFav) {
          next.delete(petId);
        } else {
          next.add(petId);
        }
        return next;
      });

      if (currentlyFav) {
        setFavoritePets((prev) =>
          prev.filter((item) => String(item.id || item._id) !== petId)
        );
      } else {
        setFavoritePets((prev) => [
          { ...pet, id: petId },
          ...prev.filter((item) => String(item.id || item._id) !== petId),
        ]);
      }

      try {
        if (currentlyFav) {
          await removeFavoriteApi(petId, token);
        } else {
          await addFavoriteApi(petId, token);
        }
        return { success: true, favorited: !currentlyFav };
      } catch (error) {
        // Revert on failure
        await loadFavorites();
        return { success: false, error: error.message };
      }
    },
    [isLoggedIn, token, favoriteIds, loadFavorites]
  );

  const removeMultiple = useCallback(
    async (petIds) => {
      if (!isLoggedIn || !token || !petIds.length) {
        return { success: false };
      }

      const idSet = new Set(petIds.map(String));

      // Optimistic update
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        idSet.forEach((id) => next.delete(id));
        return next;
      });
      setFavoritePets((prev) =>
        prev.filter((item) => !idSet.has(String(item.id || item._id)))
      );

      try {
        await removeMultipleFavoritesApi(Array.from(idSet), token);
        return { success: true };
      } catch (error) {
        await loadFavorites();
        return { success: false, error: error.message };
      }
    },
    [isLoggedIn, token, loadFavorites]
  );

  return (
    <FavoritesContext.Provider
      value={{
        favoritePets,
        favoriteIds,
        loading,
        isFavorite,
        toggleFavorite,
        removeMultiple,
        refreshFavorites: loadFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
