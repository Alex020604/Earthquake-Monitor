import { Outlet, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Header from './Header'
import ErrorBoundary from './ErrorBoundary'
import useEarthquakes from '../hooks/useEarthquakes'

function Layout() {
  const earthquakeData = useEarthquakes()
  const location = useLocation()

  return (
    <>
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          left: 16,
          top: -100,
          zIndex: 2000,
          px: 2,
          py: 1,
          bgcolor: '#FFFFFF',
          color: 'primary.dark',
          fontWeight: 700,
          '&:focus': { top: 16 },
        }}
      >
        Skip to main content
      </Box>

      <Header />

      <Container
        component="main"
        id="main-content"
        tabIndex={-1}
        maxWidth="lg"
        sx={{ py: 4, '&:focus': { outline: 'none' } }}
      >
        <ErrorBoundary key={location.pathname}>
          <Outlet context={earthquakeData} />
        </ErrorBoundary>
      </Container>
    </>
  )
}

export default Layout