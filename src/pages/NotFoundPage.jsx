import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'

function NotFoundPage() {
  return (
    <>
      <PageHeading title="Page not found" />
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        The page you are looking for does not exist.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/">
        Back to Home
      </Button>
    </>
  )
}

export default NotFoundPage