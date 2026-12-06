import Typography from '@mui/material/Typography'
import PageHeading from '../components/PageHeading'

function HomePage() {
  return (
    <>
      <PageHeading title="Recent earthquakes" />
      <Typography color="text.secondary">The earthquake table will be shown here.</Typography>
    </>
  )
}

export default HomePage