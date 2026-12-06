import { Outlet, useLocation } from 'react-router-dom'
import Container from '@mui/material/Container'
import Header from './Header'
import ErrorBoundary from './ErrorBoundary'
import useEarthquakes from '../hooks/useEarthquakes'

function Layout() {
  const earthquakeData = useEarthquakes()
  const location = useLocation()

  return (
    <>
      <Header />
      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <ErrorBoundary key={location.pathname}>
          <Outlet context={earthquakeData} />
        </ErrorBoundary>
      </Container>
    </>
  )
}

export default Layout