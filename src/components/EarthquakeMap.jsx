import { useMemo } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import Link from '@mui/material/Link'
import { getMagnitudeLevel } from '../utils/magnitude'
import { formatDepth, formatMagnitude, formatUtcDateTime } from '../utils/formatters'

function getRadius(magnitude) {
  if (magnitude == null) return 3
  return Math.max(3, magnitude * 2.5)
}

function EarthquakeMap({ earthquakes }) {
  const markers = useMemo(
    () =>
      earthquakes
        .filter((earthquake) => earthquake.latitude != null && earthquake.longitude != null)
        .sort((a, b) => (a.magnitude ?? 0) - (b.magnitude ?? 0)),
    [earthquakes],
  )

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      minZoom={2}
      worldCopyJump
      preferCanvas
      style={{ height: '60vh', minHeight: 360, width: '100%' }}
    >
            <TileLayer
        attribution="Tiles &copy; Esri — Source: Esri, HERE, Garmin, USGS, NGA and the GIS user community"
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
      />

      {markers.map((earthquake) => {
        const level = getMagnitudeLevel(earthquake.magnitude)

        return (
          <CircleMarker
            key={earthquake.id}
            center={[earthquake.latitude, earthquake.longitude]}
            radius={getRadius(earthquake.magnitude)}
            pathOptions={{ color: '#5A0F0F', weight: 1, fillColor: level.background, fillOpacity: 0.85 }}
          >
            <Popup>
              <strong>{earthquake.place}</strong>
              <br />
              M {formatMagnitude(earthquake.magnitude)} · {formatDepth(earthquake.depthKm)} km deep
              <br />
              {formatUtcDateTime(earthquake.time)} UTC
              <br />
              <Link component={RouterLink} to={`/event/${earthquake.id}`}>
                View details
              </Link>
            </Popup>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}

export default EarthquakeMap