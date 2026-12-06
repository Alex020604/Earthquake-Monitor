import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'
import EarthquakeTable from '../components/EarthquakeTable'
import { formatUtcDateTime } from '../utils/formatters'
import { sortEarthquakes } from '../utils/sortEarthquakes'

function HomePage() {
  const { earthquakes, generated, status, error, retry } = useOutletContext()
  const [sortBy, setSortBy] = useState('time')
  const [sortDirection, setSortDirection] = useState('desc')

  const sortedEarthquakes = useMemo(
    () => sortEarthquakes(earthquakes, sortBy, sortDirection),
    [earthquakes, sortBy, sortDirection],
  )

  function handleSortChange(nextSortBy, nextSortDirection) {
    setSortBy(nextSortBy)
    setSortDirection(nextSortDirection)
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
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {earthquakes.length} earthquakes of magnitude 1.0+ in the past 7 days · Feed updated{' '}
            {formatUtcDateTime(generated)} UTC
          </Typography>

          <EarthquakeTable
            earthquakes={sortedEarthquakes}
            sortBy={sortBy}
            sortDirection={sortDirection}
            onSortChange={handleSortChange}
          />
        </>
      )}
    </>
  )
}

export default HomePage