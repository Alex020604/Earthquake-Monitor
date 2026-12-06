import { Fragment } from 'react'
import { Link as RouterLink, useOutletContext, useParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import useSavedEvents from '../hooks/useSavedEvents'
import PageHeading from '../components/PageHeading'
import MagnitudeBadge from '../components/MagnitudeBadge'
import useEarthquakeDetail from '../hooks/useEarthquakeDetail'
import { getMagnitudeLevel } from '../utils/magnitude'
import { formatCoordinates, formatDepth, formatUtcDateTime } from '../utils/formatters'

function BackButton() {
  return (
    <Button component={RouterLink} to="/" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
      Back to list
    </Button>
  )
}

function EventDetailPage() {
  const { id } = useParams()
  const { earthquakes } = useOutletContext()
  const cachedEarthquake = earthquakes.find((item) => item.id === id)
  const { status, earthquake, error, retry } = useEarthquakeDetail(id, cachedEarthquake)
  const { isSaved, toggleSaved } = useSavedEvents()

  if (status === 'loading') {
    return (
      <Box role="status" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <CircularProgress size={24} />
        <Typography>Loading earthquake details…</Typography>
      </Box>
    )
  }

  if (status === 'not_found') {
    return (
      <>
        <BackButton />
        <PageHeading title="Earthquake not found" />
        <Typography color="text.secondary">
          We could not find an earthquake with the ID “{id}”. The link may be wrong or the event may have
          been removed by USGS.
        </Typography>
      </>
    )
  }

  if (status === 'error') {
    return (
      <>
        <BackButton />
        <PageHeading title="Earthquake details" />
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={retry}>
              Try again
            </Button>
          }
        >
          Could not load earthquake details. {error}
        </Alert>
      </>
    )
  }

  const level = getMagnitudeLevel(earthquake.magnitude)
  const saved = isSaved(earthquake.id)

  const details = [
    { label: 'Date & time (UTC)', value: formatUtcDateTime(earthquake.time) },
    {
      label: 'Magnitude',
      value: (
        <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
          <MagnitudeBadge magnitude={earthquake.magnitude} />
          {earthquake.magnitudeType} · {level.label}
        </Box>
      ),
    },
    { label: 'Depth', value: earthquake.depthKm == null ? '—' : `${formatDepth(earthquake.depthKm)} km` },
    { label: 'Coordinates', value: formatCoordinates(earthquake.latitude, earthquake.longitude) },
    {
      label: 'Review status',
      value: earthquake.status === 'reviewed' ? 'Reviewed by a seismologist' : 'Automatic (not reviewed yet)',
    },
    { label: 'Tsunami flag', value: earthquake.tsunami ? 'Yes' : 'No' },
    { label: 'Event ID', value: earthquake.id },
  ]

  return (
    <>
      <BackButton />
      <PageHeading title={earthquake.place} />
            <Button
        variant={saved ? 'contained' : 'outlined'}
        startIcon={saved ? <StarIcon /> : <StarBorderIcon />}
        onClick={() => toggleSaved(earthquake)}
        sx={{ mb: 3 }}
      >
        {saved ? 'Saved' : 'Save earthquake'}
      </Button>

      <Box
        component="dl"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '220px 1fr' },
          m: 0,
          mb: 3,
          border: 1,
          borderColor: 'divider',
        }}
      >
        {details.map((item, index) => {
          const background = index % 2 === 0 ? '#F2F2F2' : '#FFFFFF'

          return (
            <Fragment key={item.label}>
              <Box component="dt" sx={{ fontWeight: 600, px: 2, pt: 1.5, pb: { xs: 0.5, sm: 1.5 }, bgcolor: background }}>
                {item.label}
              </Box>
              <Box component="dd" sx={{ m: 0, px: 2, pt: { xs: 0, sm: 1.5 }, pb: 1.5, bgcolor: background }}>
                {item.value}
              </Box>
            </Fragment>
          )
        })}
      </Box>

      {earthquake.url && (
        <Link
          href={earthquake.url}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 600 }}
        >
          View this event on the USGS website (opens in a new tab)
          <OpenInNewIcon fontSize="small" aria-hidden="true" />
        </Link>
      )}
    </>
  )
}

export default EventDetailPage