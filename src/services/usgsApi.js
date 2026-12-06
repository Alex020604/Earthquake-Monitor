const FEED_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/1.0_week.geojson'

export async function fetchRecentEarthquakes(signal) {
  const response = await fetch(FEED_URL, { signal })

  if (!response.ok) {
    throw new Error(`USGS request failed with status ${response.status}`)
  }

  return response.json()
}
const EVENT_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query'

export async function fetchEarthquakeById(id, signal) {
  const params = new URLSearchParams({ eventid: id, format: 'geojson' })
  const response = await fetch(`${EVENT_URL}?${params}`, { signal })

  if (response.status === 400 || response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`USGS request failed with status ${response.status}`)
  }

  return response.json()
}