import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'
import FilterBar from '../components/FilterBar'
import EarthquakeTable from '../components/EarthquakeTable'
import useFilters from '../hooks/useFilters'
import { filterEarthquakes } from '../utils/filterEarthquakes'
import { sortEarthquakes } from '../utils/sortEarthquakes'
import { formatUtcDateTime, toUtcDateString } from '../utils/formatters'

const DAY_MS = 24 * 60 * 60 * 1000

function HomePage() {
  const { earthquakes, generated, status, error, retry } = useOutletContext()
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

      {status === 'loading' && (
        <Box role="status" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <CircularProgress size={24} />
          <Typography>Loading earthquakes…</Typography>
        </Box>
      )}

      {status === 'error' && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={retry}>
              Try again
            </Button>
          }
        >
          Could not load earthquake data. {error}
        </Alert>
      )}

      {status === 'success' && (
        <>
          <FilterBar
            minDate={toUtcDateString(generated - 7 * DAY_MS)}
            maxDate={toUtcDateString(generated)}
          />

          <Typography color="text.secondary" aria-live="polite" sx={{ mb: 2 }}>
            Showing {visibleEarthquakes.length} of {earthquakes.length} earthquakes (M1.0+, past 7 days) · Feed
            updated {formatUtcDateTime(generated)} UTC
          </Typography>

          {visibleEarthquakes.length === 0 ? (
            <Box sx={{ border: 1, borderColor: 'divider', p: 4, textAlign: 'center' }}>
              <Typography sx={{ fontWeight: 600, mb: 1 }}>No earthquakes match these filters</Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Try a lower magnitude, a different depth or a wider date range.
              </Typography>
              <Button variant="contained" onClick={handleReset}>
                Reset filters
              </Button>
            </Box>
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