import { FiltersContext } from './FiltersContext'
import { filtersReducer, loadFilters } from './filtersReducer'
import usePersistentReducer from '../hooks/usePersistentReducer'

function FiltersProvider({ children }) {
  const [filters, dispatch] = usePersistentReducer(filtersReducer, 'filters', loadFilters)

  return (
    <FiltersContext.Provider value={{ filters, dispatch }}>
      {children}
    </FiltersContext.Provider>
  )
}

export default FiltersProvider