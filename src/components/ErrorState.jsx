import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Button from '@mui/material/Button'

function ErrorState({ message, onRetry }) {
  return (
    <Alert
      severity="error"
      action={
        onRetry && (
          <Button color="inherit" size="small" onClick={onRetry} sx={{ whiteSpace: 'nowrap' }}>
            Try again
          </Button>
        )
      }
    >
      <AlertTitle>{message}</AlertTitle>
      Please check your internet connection and try again. If the problem continues, the USGS service may be
      temporarily unavailable.
    </Alert>
  )
}

export default ErrorState