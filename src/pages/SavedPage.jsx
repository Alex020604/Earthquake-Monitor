import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import PageHeading from '../components/PageHeading'
import MagnitudeBadge from '../components/MagnitudeBadge'
import useSavedEvents from '../hooks/useSavedEvents'
import { formatDepth, formatUtcDateTime } from '../utils/formatters'

function SavedPage() {
  const { savedEvents, removeSaved, clearSaved } = useSavedEvents()

  function handleClearAll() {
    if (window.confirm('Remove all saved earthquakes?')) {
      clearSaved()
    }
  }

  if (savedEvents.length === 0) {
    return (
      <>
        <PageHeading title="Saved earthquakes" />
        <Box sx={{ border: 1, borderColor: 'divider', p: 4, textAlign: 'center' }}>
          <Typography sx={{ fontWeight: 600, mb: 1 }}>No saved earthquakes yet</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Use the star next to an earthquake in the list to save it here.
          </Typography>
          <Button variant="contained" component={RouterLink} to="/">
            Browse earthquakes
          </Button>
        </Box>
      </>
    )
  }

  return (
    <>
      <PageHeading title="Saved earthquakes" />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
          mb: 2,
        }}
      >
        <Typography color="text.secondary">
          {savedEvents.length} saved on this device
        </Typography>
        <Button variant="outlined" onClick={handleClearAll}>
          Clear all
        </Button>
      </Box>

      <TableContainer sx={{ border: 1, borderColor: 'divider' }}>
        <Table size="small" aria-label="Saved earthquakes">
          <TableHead>
            <TableRow
              sx={{
                '& th': {
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  borderBottom: '2px solid',
                  borderBottomColor: 'primary.main',
                },
              }}
            >
              <TableCell>Date & time (UTC)</TableCell>
              <TableCell align="right">Depth (km)</TableCell>
              <TableCell align="center">Mag</TableCell>
              <TableCell>Region</TableCell>
              <TableCell align="center">Remove</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {savedEvents.map((event) => (
              <TableRow key={event.id} hover sx={{ '&:nth-of-type(even)': { bgcolor: '#F2F2F2' } }}>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatUtcDateTime(event.time)}</TableCell>
                <TableCell align="right">{formatDepth(event.depthKm)}</TableCell>
                <TableCell align="center">
                  <MagnitudeBadge magnitude={event.magnitude} />
                </TableCell>
                <TableCell sx={{ minWidth: 240 }}>
                  <Link
                    component={RouterLink}
                    to={`/event/${event.id}`}
                    color="inherit"
                    underline="hover"
                    sx={{ fontWeight: 600 }}
                  >
                    {event.place}
                  </Link>
                </TableCell>
                <TableCell align="center">
                  <Tooltip title="Remove from saved">
                    <IconButton
                      size="small"
                      aria-label={`Remove ${event.place} from saved`}
                      onClick={() => removeSaved(event.id)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}

export default SavedPage