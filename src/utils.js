/** Pick the current language from a localized value. */
export function localize(value, locale) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[locale] ?? value.en ?? '';
}

/** True only for values that are real http(s) links. Placeholders like "[ADD LINK]" are rejected. */
export function isRealLink(value) {
  return typeof value === 'string' && /^https?:\/\/\S+$/i.test(value.trim());
}

/** True when an image path is usable (not null and not a "[ADD …]" placeholder). */
export function isRealImage(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.trim().startsWith('[');
}

/**
 * Resolve a file in /public against Vite's base path.
 * Works in dev ("/") and on GitHub Pages ("/portfolio/").
 */
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
