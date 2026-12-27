const API_BASE = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'
  }/api/reports`;
const TOKENS_KEY = 'pawfinder-owner-tokens';

export function getOwnerTokens() {
  try {
    return JSON.parse(localStorage.getItem(TOKENS_KEY) || '{}');
  } catch {
    return {};
  }
}

export function getOwnerToken(reportId) {
  return getOwnerTokens()[reportId] || null;
}

export function saveOwnerToken(reportId, token) {
  const tokens = getOwnerTokens();
  tokens[reportId] = token;
  localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
}

export function removeOwnerToken(reportId) {
  const tokens = getOwnerTokens();
  if (tokens[reportId]) {
    delete tokens[reportId];
    localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
  }
}

export async function fetchReports() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Failed to load listings.');
  return res.json();
}

export async function fetchReportById(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error('Listing not found.');
  return res.json();
}

export async function createReport(payload) {
  const authToken = localStorage.getItem('pawfinder-token');
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const res = await fetch(API_BASE, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to submit report.');
  saveOwnerToken(data.report.id, data.ownerToken);
  return data.report;
}

export async function updateReport(id, payload) {
  const token = getOwnerToken(id);
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-owner-token': token || '',
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update listing.');
  return data;
}

export async function refreshReport(id) {
  const token = getOwnerToken(id);
  const res = await fetch(`${API_BASE}/${id}/refresh`, {
    method: 'POST',
    headers: {
      'x-owner-token': token || '',
    },
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.error || 'Failed to refresh listing.');
    err.status = res.status;
    err.remainingSeconds = data.remainingSeconds;
    throw err;
  }
  return data;
}

export async function deleteReport(id) {
  const authToken = localStorage.getItem('pawfinder-token');
  const ownerToken = getOwnerToken(id);
  const headers = {};
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }
  if (ownerToken) {
    headers['x-owner-token'] = ownerToken;
  }

  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Failed to delete listing.');
  }
  removeOwnerToken(id);
  return data;
}
