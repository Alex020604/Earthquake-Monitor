const PREFIX = 'earthquake-monitor:'

export function readStorage(key) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    return raw === null ? null : JSON.parse(raw)
  } catch {
    return null
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage may be full or disabled (for example in private mode). The app still works without saving.
  }
}