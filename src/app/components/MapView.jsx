

'use client'
import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, CircleMarker, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Box, Button } from '@mui/material'


delete L.Icon.Default.prototype._getIconUrl;


const redLocationIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [25, 25],
  iconAnchor: [17, 35],
  popupAnchor: [0, -30]
});

function MapUpdater({ properties, userLocation }) {
  const map = useMap()

  useEffect(() => {
    if (!map) return

    const points = properties
      .filter(p => p.lat && p.lng)
      .map(p => [Number(p.lat), Number(p.lng)])

    if (userLocation) points.push([userLocation.lat, userLocation.lng])

    if (points.length > 0) {
      const bounds = L.latLngBounds(points)
      map.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [properties, userLocation, map])

  return null
}

export default function MapView({
  properties = [],
  onViewDetails = () => {},
  onEnquire = () => {},
  userLocation = null,
  onLocate = () => {},
}) {

  function handleFindMe() {
    if (!navigator.geolocation) return alert('Geolocation not supported')

    navigator.geolocation.getCurrentPosition(
      pos => {
        const loc = {
          lat: Number(pos.coords.latitude),
          lng: Number(pos.coords.longitude)
        }
        onLocate(loc)
      },
      err => alert('Location error: ' + err.message),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  return (
    <Box sx={{ height: { xs: '60vh', md: '75vh' }, position: 'relative' }}>
      
  
      <Box sx={{ position: 'absolute', right: 16, top: 16, zIndex: 999 }}>
        <Button variant="contained" onClick={handleFindMe}>
          Search Near Me
        </Button>
      </Box>

      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <MapUpdater properties={properties} userLocation={userLocation} />


        {userLocation && (
          <>
            <CircleMarker
              center={[userLocation.lat, userLocation.lng]}
              radius={8}
              pathOptions={{ color: '#000', fillColor: '#000' }}
            />
            <Circle
              center={[userLocation.lat, userLocation.lng]}
              radius={5000}
              pathOptions={{ color: '#1976d2', fillOpacity: 0.06 }}
            />
          </>
        )}

      
        {properties.map(p => (
          <React.Fragment key={p._id || p.id || p.title}>
            
         
            <Circle
              center={[Number(p.lat), Number(p.lng)]}
              radius={120}
              pathOptions={{
                color: '#ff0000',
                fillColor: '#ff0000',
                fillOpacity: 0.15,
                weight: 1
              }}
            />

            <Marker
              position={[Number(p.lat), Number(p.lng)]}
              icon={redLocationIcon}
            >
              <Popup>
                <div style={{ minWidth: 200 }}>
                  <h4 style={{ margin: 0 }}>{p.title}</h4>
                  <p style={{ margin: '6px 0' }}>
                    ₹{Number(p.price).toLocaleString()}
                  </p>

                  <div style={{ display: 'flex', gap: 8 }}>
                    <Button size="small" variant="outlined" onClick={() => onViewDetails(p)}>
                      View Details
                    </Button>
                    <Button size="small" variant="contained" onClick={() => onEnquire(p)}>
                      Enquire
                    </Button>
                  </div>
                </div>
              </Popup>
            </Marker>

          </React.Fragment>
        ))}

      </MapContainer>
    </Box>
  )
}
