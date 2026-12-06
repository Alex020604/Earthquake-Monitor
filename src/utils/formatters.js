export function formatUtcDateTime(value) {
  return new Date(value).toISOString().slice(0, 19).replace('T', ' ')
}
export function formatMagnitude(value) {
  return value == null ? '—' : value.toFixed(1)
}

export function formatDepth(value) {
  return value == null ? '—' : value.toFixed(1)
}

export function formatCoordinate(value) {
  return value == null ? '—' : value.toFixed(2)
}
export function toUtcDateString(value) {
  return new Date(value).toISOString().slice(0, 10)
}