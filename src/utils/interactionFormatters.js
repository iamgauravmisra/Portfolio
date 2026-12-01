const VISITOR_KEY = 'portfolio_visitor_id';
const AUTHOR_NAME_KEY = 'portfolio_commenter_name';
const AUTHOR_ROLE_KEY = 'portfolio_commenter_role';

function readStorage(key, fallback = '') {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Returns a persistent anonymous visitor token for reaction/like tracking.
 */
export function getOrCreateVisitorToken() {
  let token = readStorage(VISITOR_KEY);
  if (!token) {
    token =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    writeStorage(VISITOR_KEY, token);
  }
  return token;
}

export function getSavedCommenterProfile() {
  return {
    name: readStorage(AUTHOR_NAME_KEY),
    role: readStorage(AUTHOR_ROLE_KEY),
  };
}

export function saveCommenterProfile(name, role = '') {
  writeStorage(AUTHOR_NAME_KEY, name);
  writeStorage(AUTHOR_ROLE_KEY, role);
}

/**
 * Formats an ISO timestamp into a compact LinkedIn-style relative label.
 * @param {string} isoString
 */
export function formatRelativeTime(isoString) {
  if (!isoString) return 'Just now';
  const diffSec = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (diffSec < 60) return 'Just now';

  const units = [
    [60, 'm'],
    [3600, 'h'],
    [86400, 'd'],
    [604800, 'w'],
  ];

  for (let i = units.length - 1; i >= 0; i--) {
    const [seconds, suffix] = units[i];
    if (diffSec >= seconds) {
      const value = Math.floor(diffSec / seconds);
      if (suffix === 'w' && value >= 4) break;
      return `${value}${suffix}`;
    }
  }

  return new Date(isoString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Extracts up to two uppercase initials from a display name.
 * @param {string} name
 */
export function getInitials(name) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || '?'
  );
}

/**
 * Copies text to the clipboard using the async Clipboard API with a textarea fallback.
 * @param {string} text
 * @returns {Promise<boolean>}
 */
export async function copyTextToClipboard(text) {
  if (typeof window !== 'undefined' && window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
