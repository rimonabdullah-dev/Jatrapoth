// Shared formatting helpers.

export function formatDate(value) {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('en-US');
}

// "24 Dec" — accepts "2026-12-24" or "2026-12-24T10:30" (read as local time).
export function shortDate(value) {
  if (!value) return '';
  const local = value.includes('T') ? value : `${value}T00:00`;
  return new Date(local).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

// Today's date as "YYYY-MM-DD" in the user's own time zone.
export function today() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
