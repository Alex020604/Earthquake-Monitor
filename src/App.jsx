import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SavedPage from './pages/SavedPage'
import EventDetailPage from './pages/EventDetailPage'
import NotFoundPage from './pages/NotFoundPage'

const MapPage = lazy(() => import('./pages/MapPage'))

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
                <Route
          path="map"
          element={
            <Suspense fallback={<Typography role="status">Loading map…</Typography>}>
              <MapPage />
            </Suspense>
          }
        />
        <Route path="saved" element={<SavedPage />} />
        <Route path="event/:id" element={<EventDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App