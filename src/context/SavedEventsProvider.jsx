import { SavedEventsContext } from './SavedEventsContext'
import { loadSavedEvents, savedReducer } from './savedReducer'
import usePersistentReducer from '../hooks/usePersistentReducer'

function SavedEventsProvider({ children }) {
  const [savedEvents, dispatch] = usePersistentReducer(savedReducer, 'saved-events', loadSavedEvents)

  return (
    <SavedEventsContext.Provider value={{ savedEvents, dispatch }}>
      {children}
    </SavedEventsContext.Provider>
  )
}

export default SavedEventsProvider