import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

function EmptyState({ title, message, action }) {
  return (
    <Box sx={{ border: 1, borderColor: 'divider', p: 4, textAlign: 'center' }}>
      <Typography component="h2" sx={{ fontWeight: 600, mb: 1 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: action ? 2 : 0 }}>
        {message}
      </Typography>
      {action}
    </Box>
  )
}

export default EmptyState