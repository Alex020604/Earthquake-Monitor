import Box from '@mui/material/Box'
import { formatMagnitude } from '../utils/formatters'
import { getMagnitudeLevel } from '../utils/magnitude'

function MagnitudeBadge({ magnitude }) {
  const level = getMagnitudeLevel(magnitude)

  return (
    <Box
      component="span"
      title={level.label}
      sx={{
        display: 'inline-block',
        minWidth: 44,
        px: 1,
        py: 0.25,
        textAlign: 'center',
        fontWeight: 700,
        bgcolor: level.background,
        color: level.color,
      }}
    >
      {formatMagnitude(magnitude)}
    </Box>
  )
}

export default MagnitudeBadge