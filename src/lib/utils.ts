import { DIFFICULTY_BADGE } from './constants';

/**
 * Format cooking time into a human-readable string.
 * e.g. 90 → "1h 30m" | 45 → "45 min"
 */
export const formatCookingTime = (minutes: number): string => {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

/**
 * Truncate a string to a given length with ellipsis.
 */
export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + '…';
};

/**
 * Return the correct badge variant for a difficulty level.
 */
export const getDifficultyVariant = (
  difficulty: string
): 'success' | 'warning' | 'danger' => {
  return DIFFICULTY_BADGE[difficulty] ?? 'info';
};

/**
 * Format a date string to a locale-friendly display.
 */
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Extract initials from a name (up to 2 characters).
 */
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Build query string from a params object, omitting empty values.
 */
export const buildQueryString = (params: Record<string, string | number | undefined>): string => {
  const filtered = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== '' && v !== null
  );
  if (filtered.length === 0) return '';
  return '?' + new URLSearchParams(filtered.map(([k, v]) => [k, String(v)])).toString();
};
