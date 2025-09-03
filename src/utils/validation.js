// src/utils/validation.js

/** --------- Primitives --------- **/

// Basic email pattern (tolerant but safe for UI validation)
export const isEmail = (v = "") =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(v.trim());

// Normalize a phone string (remove spaces, dashes, parentheses)
export const normalizePhone = (v = "") => v.replace(/[()\s-]/g, "");

// E.164-ish phone: optional leading +, 8–15 total digits (no leading 0 country code)
export const isPhone = (v = "") =>
  /^\+?[1-9]\d{7,14}$/.test(normalizePhone(v));

// URL validator that also accepts empty values (so optional link fields don’t go “invalid”).
// If present, we allow missing scheme by trying https:// as a fallback.
export const isUrl = (v = "") => {
  const s = v.trim();
  if (!s) return true; // keep your old behavior: empty is allowed
  try {
    const withScheme = /^https?:\/\//i.test(s) ? s : `https://${s}`;
    // Throws if invalid:
    // eslint-disable-next-line no-new
    new URL(withScheme);
    return true;
  } catch {
    return false;
  }
};

// Simple non-empty check
export const nonEmpty = (v = "") => !!v && v.trim().length > 0;

/** Date order validator (YYYY/MM/DD, YYYY-MM, or any Date-parsable string).
 *  Returns true when either is missing (so partial entries are not flagged). */
export function isChrono(start, end) {
  if (!start || !end) return true;
  const s = new Date(start);
  const e = new Date(end);
  if (isNaN(s) || isNaN(e)) return true; // don't hard-fail on partial/invalid; let UI handle format
  return s <= e;
}

/** --------- Composite validators used in forms --------- **/

export function basicsValidity(b = {}) {
  return {
    name: nonEmpty(b.name),
    role: nonEmpty(b.role),
    email: isEmail(b.email),
    phone: isPhone(b.phone),
    location: nonEmpty(b.location),
    summary: nonEmpty(b.summary),
  };
}

/** Experience item validity (use if/when you want inline flags). */
export function experienceValidity(x = {}) {
  return {
    title: nonEmpty(x.title),
    company: nonEmpty(x.company),
    dates: isChrono(x.start, x.end),
  };
}

/** Education item validity (optional helper). */
export function educationValidity(x = {}) {
  return {
    degree: nonEmpty(x.degree),
    school: nonEmpty(x.school),
    dates: isChrono(x.start, x.end),
  };
}

/** Links row validity (label optional, URL optional but must be valid if present). */
export function linkValidity(x = {}) {
  return {
    label: nonEmpty(x.label),        // flip to `true` if label should be optional
    url: isUrl(x.url),
  };
}

/** Utility to check if all fields in an object are truthy */
export const allValid = (obj = {}) => Object.values(obj).every(Boolean);
