export const initialFilters = {
  search: '',
  minMagnitude: 'all',
  depth: 'all',
  startDate: '',
  endDate: '',
  sortBy: 'time',
  sortDirection: 'desc',
}

export function filtersReducer(state, action) {
  switch (action.type) {
    case 'changed_field':
      return { ...state, [action.field]: action.value }
    case 'changed_sort':
      return { ...state, sortBy: action.sortBy, sortDirection: action.sortDirection }
    case 'reset':
      return initialFilters
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
const SAVED_FIELDS = ['search', 'minMagnitude', 'depth', 'sortBy', 'sortDirection']

export function loadFilters(stored) {
  const filters = { ...initialFilters }

  if (!stored || typeof stored !== 'object') {
    return filters
  }

  for (const field of SAVED_FIELDS) {
    if (typeof stored[field] === 'string') {
      filters[field] = stored[field]
    }
  }

  return filters
}