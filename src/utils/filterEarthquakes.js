import { toUtcDateString } from './formatters'

const DEPTH_RANGES = {
  shallow: [-Infinity, 70],
  intermediate: [70, 300],
  deep: [300, Infinity],
}

export function isDateRangeValid(startDate, endDate) {
  return !startDate || !endDate || startDate <= endDate
}

export function filterEarthquakes(earthquakes, filters) {
  const search = filters.search.trim().toLowerCase()
  const minMagnitude = filters.minMagnitude === 'all' ? null : Number(filters.minMagnitude)
  const depthRange = DEPTH_RANGES[filters.depth]
  const applyDates = isDateRangeValid(filters.startDate, filters.endDate)

  return earthquakes.filter((earthquake) => {
    if (search && !earthquake.place.toLowerCase().includes(search)) {
      return false
    }

    if (minMagnitude !== null && (earthquake.magnitude == null || earthquake.magnitude < minMagnitude)) {
      return false
    }

    if (depthRange) {
      const [minDepth, maxDepth] = depthRange
      if (earthquake.depthKm == null || earthquake.depthKm < minDepth || earthquake.depthKm >= maxDepth) {
        return false
      }
    }

    if (applyDates) {
      const day = toUtcDateString(earthquake.time)
      if (filters.startDate && day < filters.startDate) return false
      if (filters.endDate && day > filters.endDate) return false
    }

    return true
  })
}