import { useEffect, useState } from 'react'
import { fetchRecentEarthquakes } from '../services/usgsApi'
import { transformFeed } from '../utils/transformEarthquake'

function useEarthquakes() {
  const [earthquakes, setEarthquakes] = useState([])
  const [generated, setGenerated] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchRecentEarthquakes(controller.signal)
      .then((data) => {
        const feed = transformFeed(data)
        setEarthquakes(feed.earthquakes)
        setGenerated(feed.generated)
        setStatus('success')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setStatus('error')
      })

    return () => controller.abort()
  }, [reloadCount])

  function retry() {
    setStatus('loading')
    setError(null)
    setReloadCount((count) => count + 1)
  }

  return { earthquakes, generated, status, error, retry }
}

export default useEarthquakes