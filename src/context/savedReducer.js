export function savedReducer(state, action) {
  switch (action.type) {
    case 'toggled': {
      const alreadySaved = state.some((item) => item.id === action.earthquake.id)

      if (alreadySaved) {
        return state.filter((item) => item.id !== action.earthquake.id)
      }

      const { id, magnitude, place, time, depthKm } = action.earthquake
      return [{ id, magnitude, place, time, depthKm, savedAt: Date.now() }, ...state]
    }
    case 'removed':
      return state.filter((item) => item.id !== action.id)
    case 'cleared':
      return []
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

export function loadSavedEvents(stored) {
  if (!Array.isArray(stored)) {
    return []
  }

  return stored.filter(
    (item) =>
      item &&
      typeof item.id === 'string' &&
      typeof item.place === 'string' &&
      typeof item.time === 'number',
  )
}