import { Outlet } from 'react-router-dom'
import Container from '@mui/material/Container'
import Header from './Header'

function Layout() {
  return (
    <>
      <Header />
      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </>
  )
}

export default Layout