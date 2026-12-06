import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'

function LoadingState({ message = 'Loading…', rows = 0 }) {
  return (
    <Box role="status">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: rows > 0 ? 2 : 0 }}>
        <CircularProgress size={24} />
        <Typography>{message}</Typography>
      </Box>

      {Array.from({ length: rows }, (_item, index) => (
        <Skeleton key={index} variant="rectangular" height={36} sx={{ mb: 0.5 }} />
      ))}
    </Box>
  )
}

export default LoadingState