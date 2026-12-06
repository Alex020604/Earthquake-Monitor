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