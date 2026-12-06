import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'
import FilterBar from '../components/FilterBar'
import EarthquakeMap from '../components/EarthquakeMap'
import MagnitudeLegend from '../components/MagnitudeLegend'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import useFilters from '../hooks/useFilters'
import { filterEarthquakes } from '../utils/filterEarthquakes'

function MapPage() {
    
  const { earthquakes, generated, status, retry } = useOutletContext()
  const { filters } = useFilters()

  const visibleEarthquakes = useMemo(
    () => filterEarthquakes(earthquakes, filters),
    [earthquakes, filters],
  )

  return (
    <>
      <PageHeading title="World map" />

      {status === 'loading' && <LoadingState message="Loading earthquakes…" />}

      {status === 'error' && <ErrorState message="Could not load earthquake data." onRetry={retry} />}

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