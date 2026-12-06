import { useReducer } from 'react'
import { FiltersContext } from './FiltersContext'
import { filtersReducer, initialFilters } from './filtersReducer'

function FiltersProvider({ children }) {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters)

  return (
    <FiltersContext.Provider value={{ filters, dispatch }}>
      {children}
    </FiltersContext.Provider>
  )
}

export default FiltersProvider