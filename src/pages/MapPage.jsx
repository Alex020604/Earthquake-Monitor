import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'
import FilterBar from '../components/FilterBar'
import EarthquakeMap from '../components/EarthquakeMap'
import MagnitudeLegend from '../components/MagnitudeLegend'
import useFilters from '../hooks/useFilters'
import { filterEarthquakes } from '../utils/filterEarthquakes'

function MapPage() {
  const { earthquakes, generated, status, error, retry } = useOutletContext()
  const { filters } = useFilters()

  const visibleEarthquakes = useMemo(
    () => filterEarthquakes(earthquakes, filters),
    [earthquakes, filters],
  )

  return (
    <>
      <PageHeading title="World map" />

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
          <FilterBar generated={generated} />

          <Typography color="text.secondary" aria-live="polite" sx={{ mb: 2 }}>
            Showing {visibleEarthquakes.length} of {earthquakes.length} earthquakes. Select a circle to see
            details. The same earthquakes are listed in the table on the Home page.
          </Typography>

          <EarthquakeMap earthquakes={visibleEarthquakes} />
          <MagnitudeLegend />
        </>
      )}
    </>
  )
}

export default MapPage