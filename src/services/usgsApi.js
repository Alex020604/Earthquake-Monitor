const FEED_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/1.0_week.geojson'

export async function fetchRecentEarthquakes(signal) {
  const response = await fetch(FEED_URL, { signal })

  if (!response.ok) {
    throw new Error(`USGS request failed with status ${response.status}`)
  }

  return response.json()
}