import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'
import FilterBar from '../components/FilterBar'
import EarthquakeTable from '../components/EarthquakeTable'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import useFilters from '../hooks/useFilters'
import { filterEarthquakes } from '../utils/filterEarthquakes'
import { sortEarthquakes } from '../utils/sortEarthquakes'
import { formatUtcDateTime } from '../utils/formatters'

function HomePage() {
  const { earthquakes, generated, status, retry } = useOutletContext()
  const { filters, dispatch } = useFilters()

  const visibleEarthquakes = useMemo(() => {
    const filtered = filterEarthquakes(earthquakes, filters)
    return sortEarthquakes(filtered, filters.sortBy, filters.sortDirection)
  }, [earthquakes, filters])

  function handleSortChange(sortBy, sortDirection) {
    dispatch({ type: 'changed_sort', sortBy, sortDirection })
  }

  function handleReset() {
    dispatch({ type: 'reset' })
  }

  return (
    <>
      <PageHeading title="Recent earthquakes" />

      {status === 'loading' && <LoadingState message="Loading earthquakes…" rows={8} />}

      {status === 'error' && <ErrorState message="Could not load earthquake data." onRetry={retry} />}

      {status === 'success' && (
        <>
          <FilterBar generated={generated} />

          <Typography color="text.secondary" aria-live="polite" sx={{ mb: 2 }}>
            Showing {visibleEarthquakes.length} of {earthquakes.length} earthquakes (M1.0+, past 7 days) · Feed
            updated {formatUtcDateTime(generated)} UTC
          </Typography>

          {visibleEarthquakes.length === 0 ? (
            <EmptyState
              title="No earthquakes match these filters"
              message="Try a lower magnitude, a different depth or a wider date range."
              action={
                <Button variant="contained" onClick={handleReset}>
                  Reset filters
                </Button>
              }
            />
          ) : (
            <EarthquakeTable
              earthquakes={visibleEarthquakes}
              sortBy={filters.sortBy}
              sortDirection={filters.sortDirection}
              onSortChange={handleSortChange}
            />
          )}
        </>
      )}
    </>
  )
}

export default HomePage