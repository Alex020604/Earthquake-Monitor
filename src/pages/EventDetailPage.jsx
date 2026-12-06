import { Link as RouterLink, useParams } from 'react-router-dom'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'

function EventDetailPage() {
  const { id } = useParams()

  return (
    <>
      <PageHeading title="Earthquake details" />
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Event ID: {id}
      </Typography>
      <Button variant="outlined" component={RouterLink} to="/">
        Back to list
      </Button>
    </>
  )
}

export default EventDetailPage