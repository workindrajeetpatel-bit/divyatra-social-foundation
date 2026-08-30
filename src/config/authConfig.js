/**
 * authConfig.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Central authentication configuration.
 *
 * SCALING GUIDE:
 *   Phase 1 (now)  : Credentials stored as SHA-256 hashes here + localStorage
 *   Phase 2 (later): Replace `USERS` lookup with  await fetch('/api/login', ...)
 *   Phase 3 (scale): Pull roles from DB, add JWT, OAuth, 2FA
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Role definitions ─────────────────────────────────────────────────────────
// Add new roles here when scaling to multiple admin types.
export const ROLES = {
  DIRECTOR: {
    key: 'DIRECTOR',
    label: 'Director',
    level: 10,                          // higher = more powerful
    permissions: [
      'view_grievances',
      'resolve_grievances',
      'manage_users',
      'change_password',
      'view_audit_log',
      'export_data',
    ],
  },
  ADMIN: {
    key: 'ADMIN',
    label: 'Admin',
    level: 5,
    permissions: [
      'view_grievances',
      'resolve_grievances',
      'view_audit_log',
    ],
  },
  MODERATOR: {
    key: 'MODERATOR',
    label: 'Moderator',
    level: 2,
    permissions: [
      'view_grievances',
    ],
  },
};

// ── User registry ─────────────────────────────────────────────────────────────
// SHA-256 hash of "Alpha@2022"
// Verify: https://emn178.github.io/online-tools/sha256.html
//
// To add a new user, append an entry to this array.
// When migrating to a backend, replace this array with an API call.
export const DEFAULT_USERS = [
  {
    id: 'user_director_001',
    username: 'director',
    // SHA-256("Alpha@2022")
    passwordHash: 'd2d21c01aa20ce46d5ef9655974f4b0b1c148ba2d2caaac6890490bf7ccee5a8',
    role: 'DIRECTOR',
    displayName: 'Director',
    notificationEmail: 'indrajeetpatel2308@gmail.com, divyayatrasocial@gmail.com',
    createdAt: '2025-01-01T00:00:00Z',
  },
];

// ── Rate limiting config ───────────────────────────────────────────────────────
export const RATE_LIMIT = {
  maxAttempts: 5,          // wrong attempts before first lockout
  lockoutMinutes: 15,      // duration of first lockout (minutes)
  maxLockouts: 3,          // lockouts before long ban
  banHours: 24,            // duration of long ban (hours)
};

// ── Session config ─────────────────────────────────────────────────────────────
export const SESSION = {
  timeoutMinutes: 120,     // auto-logout after this many minutes of inactivity
  storageKey: 'dvsf_session',
};

// ── localStorage keys ─────────────────────────────────────────────────────────
export const STORAGE_KEYS = {
  session: 'dvsf_session',
  passwordOverride: (userId) => `dvsf_pw_${userId}`,
  rateLimit: (username) => `dvsf_rl_${username}`,
  auditLog: 'dvsf_audit_log',
};
