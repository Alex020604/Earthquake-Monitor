export function transformEarthquake(feature) {
  const { id, properties = {}, geometry } = feature
  const [longitude, latitude, depthKm] = geometry?.coordinates ?? []

  return {
    id,
    magnitude: properties.mag ?? null,
    magnitudeType: properties.magType ?? '',
    place: properties.place || 'Unknown location',
    time: properties.time,
    latitude: latitude ?? null,
    longitude: longitude ?? null,
    depthKm: depthKm ?? null,
    status: properties.status ?? 'unknown',
    tsunami: properties.tsunami === 1,
    url: properties.url ?? '',
  }
}

export function transformFeed(data) {
  return {
    generated: data.metadata?.generated ?? Date.now(),
    earthquakes: (data.features ?? []).map(transformEarthquake),
  }
}