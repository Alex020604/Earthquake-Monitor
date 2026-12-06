import { useEffect, useReducer } from 'react'
import { readStorage, writeStorage } from '../services/storage'

function usePersistentReducer(reducer, storageKey, loadState) {
  const [state, dispatch] = useReducer(reducer, storageKey, (key) => loadState(readStorage(key)))

  useEffect(() => {
    writeStorage(storageKey, state)
  }, [storageKey, state])

  return [state, dispatch]
}

export default usePersistentReducer