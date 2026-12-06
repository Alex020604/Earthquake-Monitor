import Box from '@mui/material/Box'
import { getMagnitudeLevel } from '../utils/magnitude'

const LEGEND_ITEMS = [
  { label: 'Minor (below 3)', magnitude: 2 },
  { label: 'Light (3–4.4)', magnitude: 3.5 },
  { label: 'Moderate (4.5–5.9)', magnitude: 5 },
  { label: 'Strong (6+)', magnitude: 6.5 },
]

function MagnitudeLegend() {
  return (
    <Box
      component="ul"
      aria-label="Magnitude colours"
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, listStyle: 'none', p: 0, m: 0, mt: 2 }}
    >
      {LEGEND_ITEMS.map((item) => {
        const level = getMagnitudeLevel(item.magnitude)

        return (
          <Box component="li" key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              component="span"
              sx={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                bgcolor: level.background,
                border: '1px solid #5A0F0F',
              }}
            />
            {item.label}
          </Box>
        )
      })}
    </Box>
  )
}

export default MagnitudeLegend