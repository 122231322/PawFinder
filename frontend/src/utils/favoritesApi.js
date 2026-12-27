const API_BASE = `${
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
}/api/favorites`;

function normalizePet(pet) {
  return {
    ...pet,
    id: pet.id || pet._id,
  };
}

export async function fetchFavorites(token) {
  const response = await fetch(API_BASE, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to load favorites.');
  }

  const data = await response.json();
  return {
    favorites: (data.favorites || []).map(normalizePet),
    favoriteIds: data.favoriteIds || [],
  };
}

export async function addFavoriteApi(petId, token) {
  const response = await fetch(`${API_BASE}/${petId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to add favorite.');
  }

  return response.json();
}

export async function removeFavoriteApi(petId, token) {
  const response = await fetch(`${API_BASE}/${petId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to remove favorite.');
  }

  return response.json();
}

export async function removeMultipleFavoritesApi(petIds, token) {
  const response = await fetch(`${API_BASE}/bulk-delete`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ petIds }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to remove selected favorites.');
  }

  return response.json();
}
