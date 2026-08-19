/**
 * grievanceStore.js
 * Utility to save/load grievances from localStorage.
 * In production, replace this with real API calls.
 */

const STORAGE_KEY = 'divyayatra_grievances';
const AUTH_KEY = 'divyayatra_director_auth';

/* ── Grievance CRUD ── */

export function saveGrievance(data) {
  const all = getAllGrievances();
  const grievance = {
    ...data,
    submittedAt: new Date().toISOString(),
    status: 'Pending',
    isRead: false,
  };
  all.unshift(grievance); // newest first
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return grievance;
}

export function getAllGrievances() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function markAsRead(grievanceId) {
  const all = getAllGrievances();
  const updated = all.map((g) =>
    g.grievanceId === grievanceId ? { ...g, isRead: true } : g
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function updateStatus(grievanceId, status) {
  const all = getAllGrievances();
  const updated = all.map((g) =>
    g.grievanceId === grievanceId ? { ...g, status } : g
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteGrievance(grievanceId) {
  const all = getAllGrievances();
  const updated = all.filter((g) => g.grievanceId !== grievanceId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

/* ── Director Auth ── */

// Director password — change this to your preferred password
export const DIRECTOR_PASSWORD = 'Director@2024';

export function directorLogin(password) {
  if (password === DIRECTOR_PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, 'true');
    return true;
  }
  return false;
}

export function directorLogout() {
  sessionStorage.removeItem(AUTH_KEY);
}

export function isDirectorLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === 'true';
}
