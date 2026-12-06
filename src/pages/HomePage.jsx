import { useOutletContext } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'
import { formatUtcDateTime } from '../utils/formatters'

function HomePage() {
  const { earthquakes, generated, status, error, retry } = useOutletContext()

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
        <Typography color="text.secondary">
          {earthquakes.length} earthquakes of magnitude 1.0+ in the past 7 days · Feed updated{' '}
          {formatUtcDateTime(generated)} UTC
        </Typography>
      )}
    </>
  )
}

export default HomePage