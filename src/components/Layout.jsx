import { Outlet } from 'react-router-dom'
import Container from '@mui/material/Container'
import Header from './Header'
import useEarthquakes from '../hooks/useEarthquakes'

function Layout() {
  const earthquakeData = useEarthquakes()

  return (
    <>
      <Header />
      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Outlet context={earthquakeData} />
      </Container>
    </>
  )
}

export default Layout