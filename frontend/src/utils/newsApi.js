const API_BASE = `${
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
}/api/news`;

export async function fetchDailyAnimalNews({ signal } = {}) {
  const response = await fetch(API_BASE, { signal });

  if (!response.ok) {
    throw new Error('Unable to load daily animal news right now.');
  }

  const data = await response.json();
  return Array.isArray(data?.articles) ? data.articles : [];
}
