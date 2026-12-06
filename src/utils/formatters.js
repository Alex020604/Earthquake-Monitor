export function formatUtcDateTime(value) {
  return new Date(value).toISOString().slice(0, 19).replace('T', ' ')
}