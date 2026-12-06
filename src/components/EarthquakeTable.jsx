import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Link from '@mui/material/Link'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TablePagination from '@mui/material/TablePagination'
import TableRow from '@mui/material/TableRow'
import TableSortLabel from '@mui/material/TableSortLabel'
import MagnitudeBadge from './MagnitudeBadge'
import SaveButton from './SaveButton'
import { formatCoordinate, formatDepth, formatUtcDateTime } from '../utils/formatters'

const ROWS_PER_PAGE = 25

const COLUMNS = [
  { id: 'time', label: 'Date & time (UTC)', sortable: true },
  { id: 'latitude', label: 'Lat', align: 'right' },
  { id: 'longitude', label: 'Lon', align: 'right' },
  { id: 'depthKm', label: 'Depth (km)', align: 'right', sortable: true },
  { id: 'magnitude', label: 'Mag', align: 'center', sortable: true },
  { id: 'place', label: 'Region' },
  { id: 'save', label: 'Save', align: 'center' },
]

function EarthquakeTable({ earthquakes, sortBy, sortDirection, onSortChange }) {
  const [page, setPage] = useState(0)

  const lastPage = Math.max(0, Math.ceil(earthquakes.length / ROWS_PER_PAGE) - 1)
  const currentPage = Math.min(page, lastPage)
  const visibleRows = earthquakes.slice(
    currentPage * ROWS_PER_PAGE,
    (currentPage + 1) * ROWS_PER_PAGE,
  )

  function handleSort(columnId) {
    const nextDirection = sortBy === columnId && sortDirection === 'desc' ? 'asc' : 'desc'
    onSortChange(columnId, nextDirection)
    setPage(0)
  }

  return (
    <>
      <TableContainer sx={{ border: 1, borderColor: 'divider' }}>
        <Table size="small" aria-label="Recent earthquakes">
          <TableHead>
            <TableRow>
              {COLUMNS.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  sortDirection={sortBy === column.id ? sortDirection : false}
                  sx={{
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    borderBottom: '2px solid',
                    borderBottomColor: 'primary.main',
                  }}
                >
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortBy === column.id}
                      direction={sortBy === column.id ? sortDirection : 'desc'}
                      onClick={() => handleSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {visibleRows.map((earthquake) => (
              <TableRow
                key={earthquake.id}
                hover
                sx={{ '&:nth-of-type(even)': { bgcolor: '#F2F2F2' } }}
              >
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatUtcDateTime(earthquake.time)}</TableCell>
                <TableCell align="right">{formatCoordinate(earthquake.latitude)}</TableCell>
                <TableCell align="right">{formatCoordinate(earthquake.longitude)}</TableCell>
                <TableCell align="right">{formatDepth(earthquake.depthKm)}</TableCell>
                <TableCell align="center">
                  <MagnitudeBadge magnitude={earthquake.magnitude} />
                </TableCell>
                <TableCell sx={{ minWidth: 240 }}>
                  <Link
                    component={RouterLink}
                    to={`/event/${earthquake.id}`}
                    color="inherit"
                    underline="hover"
                    sx={{ fontWeight: 600 }}
                  >
                    {earthquake.place}
                  </Link>
                </TableCell>
                <TableCell align="center" padding="checkbox">
                  <SaveButton earthquake={earthquake} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={earthquakes.length}
        page={currentPage}
        onPageChange={(_event, newPage) => setPage(newPage)}
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPageOptions={[]}
      />
    </>
  )
}

export default EarthquakeTable