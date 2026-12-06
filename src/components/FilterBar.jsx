import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import SearchIcon from '@mui/icons-material/Search'
import useFilters from '../hooks/useFilters'
import { isDateRangeValid } from '../utils/filterEarthquakes'
import { toUtcDateString } from '../utils/formatters'

const MAGNITUDE_OPTIONS = [
  { value: 'all', label: 'All magnitudes' },
  { value: '2.5', label: '2.5 and above' },
  { value: '4.5', label: '4.5 and above' },
  { value: '6', label: '6.0 and above' },
]

const DEPTH_OPTIONS = [
  { value: 'all', label: 'All depths' },
  { value: 'shallow', label: 'Shallow (0–70 km)' },
  { value: 'intermediate', label: 'Intermediate (70–300 km)' },
  { value: 'deep', label: 'Deep (300+ km)' },
]
const DAY_MS = 24 * 60 * 60 * 1000

function FilterBar({ generated }) {
  const { filters, dispatch } = useFilters()
  const dateRangeValid = isDateRangeValid(filters.startDate, filters.endDate)
  const minDate = toUtcDateString(generated - 7 * DAY_MS)
  const maxDate = toUtcDateString(generated)

  function handleChange(event) {
    dispatch({ type: 'changed_field', field: event.target.name, value: event.target.value })
  }

  return (
    <Box
      component="form"
      role="search"
      aria-label="Filter earthquakes"
      onSubmit={(event) => event.preventDefault()}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr 1fr 1fr auto' },
        gap: 2,
        alignItems: 'start',
        p: 2,
        mb: 2,
        bgcolor: '#F2F2F2',
        '& .MuiOutlinedInput-root': { bgcolor: '#FFFFFF' },
      }}
    >
      <TextField
        name="search"
        label="Search region"
        size="small"
        value={filters.search}
        onChange={handleChange}
        slotProps={{
          htmlInput: { maxLength: 100 },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />

      <TextField
        select
        name="minMagnitude"
        label="Magnitude"
        size="small"
        value={filters.minMagnitude}
        onChange={handleChange}
      >
        {MAGNITUDE_OPTIONS.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        name="depth"
        label="Depth"
        size="small"
        value={filters.depth}
        onChange={handleChange}
      >
        {DEPTH_OPTIONS.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        type="date"
        name="startDate"
        label="From"
        size="small"
        value={filters.startDate}
        onChange={handleChange}
        slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: minDate, max: maxDate } }}
      />

      <TextField
        type="date"
        name="endDate"
        label="To"
        size="small"
        value={filters.endDate}
        onChange={handleChange}
        error={!dateRangeValid}
        helperText={dateRangeValid ? undefined : 'End date must be on or after the start date'}
        slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: minDate, max: maxDate } }}
      />

      <Button variant="outlined" onClick={() => dispatch({ type: 'reset' })} sx={{ height: 40 }}>
        Reset
      </Button>
    </Box>
  )
}

export default FilterBar