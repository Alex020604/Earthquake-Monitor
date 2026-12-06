import { useEffect, useState } from 'react'
import { fetchEarthquakeById } from '../services/usgsApi'
import { transformEarthquake } from '../utils/transformEarthquake'

function useEarthquakeDetail(id, cachedEarthquake) {
  const [result, setResult] = useState({ id: null, status: 'loading', earthquake: null, error: null })
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    if (cachedEarthquake) return

    const controller = new AbortController()

    fetchEarthquakeById(id, controller.signal)
      .then((data) => {
        setResult({
          id,
          status: data ? 'success' : 'not_found',
          earthquake: data ? transformEarthquake(data) : null,
          error: null,
        })
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setResult({ id, status: 'error', earthquake: null, error: err.message })
      })

    return () => controller.abort()
  }, [id, cachedEarthquake, reloadCount])

  function retry() {
    setResult((current) => ({ ...current, id: null }))
    setReloadCount((count) => count + 1)
  }

  if (cachedEarthquake) {
    return { status: 'success', earthquake: cachedEarthquake, error: null, retry }
  }

  if (result.id !== id) {
    return { status: 'loading', earthquake: null, error: null, retry }
  }

  return { ...result, retry }
}

export default useEarthquakeDetail