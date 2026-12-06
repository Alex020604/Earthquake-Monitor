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
export function formatCoordinates(latitude, longitude) {
  if (latitude == null || longitude == null) return '—'

  const lat = `${Math.abs(latitude).toFixed(2)}° ${latitude >= 0 ? 'N' : 'S'}`
  const lon = `${Math.abs(longitude).toFixed(2)}° ${longitude >= 0 ? 'E' : 'W'}`

  return `${lat}, ${lon}`
}