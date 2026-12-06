import { useContext } from 'react'
import { SavedEventsContext } from '../context/SavedEventsContext'

function useSavedEvents() {
  const context = useContext(SavedEventsContext)

  if (!context) {
    throw new Error('useSavedEvents must be used inside SavedEventsProvider')
  }

  const { savedEvents, dispatch } = context

  return {
    savedEvents,
    isSaved: (id) => savedEvents.some((item) => item.id === id),
    toggleSaved: (earthquake) => dispatch({ type: 'toggled', earthquake }),
    removeSaved: (id) => dispatch({ type: 'removed', id }),
    clearSaved: () => dispatch({ type: 'cleared' }),
  }
}

export default useSavedEvents