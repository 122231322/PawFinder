const CURSOR_STORAGE_KEY = 'pawfinder-custom-cursor';

export function getCustomCursorEnabled() {
  try {
    return localStorage.getItem(CURSOR_STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function applyCustomCursor(enabled) {
  document.documentElement.setAttribute(
    'data-paw-cursor',
    enabled ? 'on' : 'off'
  );
}

export function setCustomCursorEnabled(enabled) {
  try {
    localStorage.setItem(CURSOR_STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions)
  }
  applyCustomCursor(enabled);
}
