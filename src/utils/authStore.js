/**
 * authStore.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Authentication logic: login, logout, session management,
 * rate limiting, and password change.
 *
 * All functions are pure / async — swap the credential check for an API
 * call in Phase 2 without touching any UI component.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import {
  DEFAULT_USERS,
  ROLES,
  RATE_LIMIT,
  SESSION,
  STORAGE_KEYS,
} from '../config/authConfig';

// ── Crypto helpers ────────────────────────────────────────────────────────────

// Pure JS SHA-256 implementation as a fallback for non-secure contexts
function sha256PureJs(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  const lengthProperty = 'length';
  let i, j;
  let result = '';
  const words = [];
  const asciiLength = ascii[lengthProperty];
  let hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) {
        isComposite[i] = 1;
      }
      hash[primeCounter] = (mathPow(candidate, .5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += '\x80';
  while ((ascii[lengthProperty] % 64) - 56) {
    ascii += '\x00';
  }
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return ''; // ASCII check
    words[i >> 2] |= j << ((3 - (i % 4)) * 8);
  }
  words[words[lengthProperty]] = ((asciiLength * 8) / maxWord) | 0;
  words[words[lengthProperty]] = (asciiLength * 8);
  for (j = 0; j < words[lengthProperty]; ) {
    const w = words.slice(j, j += 16);
    const oldHash = hash.slice(0);
    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7]
        + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & hash[5]) ^ (~e & hash[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (
            w[i - 16]
            + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
            + w[i - 7]
            + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0
        );
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
        + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }
  for (i = 0; i < 8; i++) {
    let val = hash[i];
    if (val < 0) val += maxWord;
    result += val.toString(16).padStart(8, '0');
  }
  return result;
}

/**
 * Hash a plain-text string with SHA-256 using the Web Crypto API.
 * Falls back to pure JS if Web Crypto is unavailable.
 */
export async function sha256(text) {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(text);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      console.warn('Web Crypto SHA-256 failed, falling back to pure JS:', e);
    }
  }
  return sha256PureJs(text);
}

// ── Rate Limiting ─────────────────────────────────────────────────────────────

function getRateLimitData(username) {
  const norm = (username || '').trim().toLowerCase();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.rateLimit(norm));
    return raw
      ? JSON.parse(raw)
      : { attempts: 0, lockouts: 0, lockedUntil: null };
  } catch {
    return { attempts: 0, lockouts: 0, lockedUntil: null };
  }
}

function saveRateLimitData(username, data) {
  const norm = (username || '').trim().toLowerCase();
  localStorage.setItem(STORAGE_KEYS.rateLimit(norm), JSON.stringify(data));
}

/**
 * Check if a username is currently rate-limited.
 * Returns { locked: bool, secondsRemaining: number, isBanned: bool }
 */
export function checkRateLimit(username) {
  const norm = (username || '').trim().toLowerCase();
  const data = getRateLimitData(norm);
  const now = Date.now();

  if (data.lockedUntil && now < data.lockedUntil) {
    const secondsRemaining = Math.ceil((data.lockedUntil - now) / 1000);
    const isBanned = data.lockouts >= RATE_LIMIT.maxLockouts;
    return { locked: true, secondsRemaining, isBanned };
  }

  // Lockout expired — clear it but keep the lockout count
  if (data.lockedUntil && now >= data.lockedUntil) {
    saveRateLimitData(norm, { ...data, attempts: 0, lockedUntil: null });
  }

  return { locked: false, secondsRemaining: 0, isBanned: false };
}

/** Get the number of failed attempts for a user (returns 0 if lockout expired). */
export function getFailedAttempts(username) {
  if (!username) return 0;
  const norm = username.trim().toLowerCase();
  const data = getRateLimitData(norm);
  const now = Date.now();
  if (data.lockedUntil && now >= data.lockedUntil) {
    return 0;
  }
  return data.attempts;
}

/** Record a failed login attempt. Returns updated rate limit state. */
function recordFailedAttempt(username) {
  const norm = (username || '').trim().toLowerCase();
  const data = getRateLimitData(norm);
  const now = Date.now();

  // Clear expired lockout
  if (data.lockedUntil && now >= data.lockedUntil) {
    data.attempts = 0;
    data.lockedUntil = null;
  }

  data.attempts += 1;

  if (data.attempts >= RATE_LIMIT.maxAttempts) {
    data.lockouts += 1;
    const isBanned = data.lockouts >= RATE_LIMIT.maxLockouts;
    const durationMs = isBanned
      ? RATE_LIMIT.banHours * 60 * 60 * 1000
      : RATE_LIMIT.lockoutMinutes * 60 * 1000;
    data.lockedUntil = now + durationMs;
    data.attempts = 0;
  }

  saveRateLimitData(norm, data);
  return getRateLimitData(norm);
}

/** Reset rate limit on successful login. */
function clearRateLimit(username) {
  const norm = (username || '').trim().toLowerCase();
  localStorage.removeItem(STORAGE_KEYS.rateLimit(norm));
}

// ── Credential resolution ─────────────────────────────────────────────────────

/**
 * Get the effective password hash for a user.
 * Checks localStorage override first (set when director changes password),
 * then falls back to the hardcoded default hash.
 */
function getEffectivePasswordHash(user) {
  const override = localStorage.getItem(STORAGE_KEYS.passwordOverride(user.id));
  return override || user.passwordHash;
}

/** Find a user by username (case-insensitive). */
function findUser(username) {
  return DEFAULT_USERS.find(
    (u) => u.username.toLowerCase() === username.toLowerCase().trim()
  ) || null;
}

// ── Audit log ─────────────────────────────────────────────────────────────────

function addAuditEntry(entry) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.auditLog);
    const log = raw ? JSON.parse(raw) : [];
    log.unshift({ ...entry, timestamp: new Date().toISOString(), id: crypto.randomUUID() });
    // Keep only the last 100 entries
    if (log.length > 100) log.splice(100);
    localStorage.setItem(STORAGE_KEYS.auditLog, JSON.stringify(log));
  } catch { /* silent fail */ }
}

export function getAuditLog() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.auditLog);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// ── Session management ────────────────────────────────────────────────────────

function createSession(user) {
  const session = {
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
    permissions: ROLES[user.role]?.permissions || [],
    loginAt: new Date().toISOString(),
    lastActivity: Date.now(),
    expiresAt: Date.now() + SESSION.timeoutMinutes * 60 * 1000,
  };
  sessionStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
  return session;
}

/** Get current session. Returns null if not logged in or session expired. */
export function getSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.session);
    if (!raw) return null;
    const session = JSON.parse(raw);

    // Check expiry
    if (Date.now() > session.expiresAt) {
      sessionStorage.removeItem(STORAGE_KEYS.session);
      return null;
    }

    // Refresh last activity + extend expiry on access
    session.lastActivity = Date.now();
    session.expiresAt = Date.now() + SESSION.timeoutMinutes * 60 * 1000;
    sessionStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));

    return session;
  } catch {
    return null;
  }
}

export function isDirectorLoggedIn() {
  const session = getSession();
  return session !== null;
}

export function logout() {
  sessionStorage.removeItem(STORAGE_KEYS.session);
}

// ── Login ─────────────────────────────────────────────────────────────────────

/**
 * Attempt to log in.
 *
 * Returns:
 *   { success: true,  session, user }
 *   { success: false, error: string, rateLimitState }
 */
export async function login(username, password) {
  const norm = (username || '').trim().toLowerCase();
  // 1. Check rate limit
  const rlState = checkRateLimit(norm);
  if (rlState.locked) {
    const minutes = Math.ceil(rlState.secondsRemaining / 60);
    const msg = rlState.isBanned
      ? `Account banned for 24 hours due to too many failed attempts.`
      : `Too many failed attempts. Try again in ${minutes} minute${minutes !== 1 ? 's' : ''}.`;
    return { success: false, error: msg, rateLimitState: rlState };
  }

  // 2. Find user
  const user = findUser(norm);
  if (!user) {
    // Don't reveal whether username exists
    recordFailedAttempt(norm);
    return {
      success: false,
      error: 'Invalid username or password.',
      rateLimitState: checkRateLimit(norm),
    };
  }

  // 3. Hash entered password and compare
  const enteredHash = await sha256(password);
  const storedHash  = getEffectivePasswordHash(user);

  if (enteredHash !== storedHash) {
    const newRlData = recordFailedAttempt(norm);
    const remaining = RATE_LIMIT.maxAttempts - newRlData.attempts;
    const newRlState = checkRateLimit(norm);

    let error = 'Invalid username or password.';
    if (!newRlState.locked && remaining > 0) {
      error += ` ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`;
    } else if (newRlState.locked) {
      const minutes = Math.ceil(newRlState.secondsRemaining / 60);
      error = newRlState.isBanned
        ? 'Account banned for 24 hours.'
        : `Too many failed attempts. Locked for ${minutes} minute${minutes !== 1 ? 's' : ''}.`;
    }

    addAuditEntry({
      type: 'LOGIN_FAILED',
      username: norm,
      userAgent: navigator.userAgent,
    });

    return { success: false, error, rateLimitState: newRlState };
  }

  // 4. Success
  clearRateLimit(norm);
  const session = createSession(user);

  addAuditEntry({
    type: 'LOGIN_SUCCESS',
    username: user.username,
    role: user.role,
    userAgent: navigator.userAgent,
  });

  return { success: true, session, user };
}

// ── Change Password ───────────────────────────────────────────────────────────

/**
 * Change password for the currently logged-in user.
 *
 * Returns { success: bool, error?: string }
 */
export async function changePassword(currentPassword, newPassword) {
  const session = getSession();
  if (!session) return { success: false, error: 'Not logged in.' };

  const user = findUser(session.username);
  if (!user) return { success: false, error: 'User not found.' };

  // Verify current password
  const currentHash = await sha256(currentPassword);
  const storedHash  = getEffectivePasswordHash(user);

  if (currentHash !== storedHash) {
    return { success: false, error: 'Current password is incorrect.' };
  }

  // Validate new password strength
  const strengthError = validatePasswordStrength(newPassword);
  if (strengthError) return { success: false, error: strengthError };

  // Hash and save new password
  const newHash = await sha256(newPassword);
  localStorage.setItem(STORAGE_KEYS.passwordOverride(user.id), newHash);

  addAuditEntry({
    type: 'PASSWORD_CHANGED',
    username: user.username,
    role: user.role,
  });

  return { success: true };
}

/**
 * Reset password to factory default (clears localStorage override).
 * Only callable by a DIRECTOR session.
 */
export function resetPasswordToDefault(userId) {
  localStorage.removeItem(STORAGE_KEYS.passwordOverride(userId));
  addAuditEntry({ type: 'PASSWORD_RESET_TO_DEFAULT', userId });
}

// ── Password strength ─────────────────────────────────────────────────────────

export function validatePasswordStrength(password) {
  if (password.length < 8)
    return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(password))
    return 'Password must contain at least one uppercase letter.';
  if (!/[a-z]/.test(password))
    return 'Password must contain at least one lowercase letter.';
  if (!/[0-9]/.test(password))
    return 'Password must contain at least one number.';
  if (!/[^A-Za-z0-9]/.test(password))
    return 'Password must contain at least one special character (e.g. @, #, !).';
  return null; // valid
}

// ── Permission helpers ────────────────────────────────────────────────────────

export function hasPermission(session, permission) {
  return session?.permissions?.includes(permission) ?? false;
}
