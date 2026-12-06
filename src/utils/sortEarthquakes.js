export function sortEarthquakes(earthquakes, sortBy, sortDirection) {
  const direction = sortDirection === 'asc' ? 1 : -1

  return [...earthquakes].sort((a, b) => {
    const valueA = a[sortBy]
    const valueB = b[sortBy]

    if (valueA == null) return 1
    if (valueB == null) return -1

    return (valueA - valueB) * direction
  })
}