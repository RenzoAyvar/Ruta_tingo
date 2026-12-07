import { useEffect } from 'react'
import { MapContainer, Marker, Polyline, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import type { TouristPlace } from '../types/touristPlace'
import type { LocationPoint } from '../types/location'
import type { RouteResult } from '../types/route'

interface Props {
  places: TouristPlace[]
  selectedPlace: TouristPlace | null
  origin: LocationPoint | null
  destination: LocationPoint | null
  route: RouteResult | null
  manualMode: boolean
  onSelectPlace: (place: TouristPlace) => void
  onManualOrigin: (point: LocationPoint) => void
  originSource: 'gps' | 'manual' | 'search' | null
}

const placeIcon = L.divIcon({ className: 'custom-map-marker place-marker', html: '<span></span>', iconSize: [26, 26], iconAnchor: [13, 13] })
const originIcon = L.divIcon({ className: 'custom-map-marker origin-marker', html: '<span></span>', iconSize: [28, 28], iconAnchor: [14, 14] })
const destinationIcon = L.divIcon({ className: 'custom-map-marker destination-marker', html: '<span></span>', iconSize: [30, 38], iconAnchor: [15, 38] })

function MapClickHandler({ enabled, onPoint }: { enabled: boolean; onPoint: (point: LocationPoint) => void }) {
  useMapEvents({
    click(event) {
      if (enabled) onPoint({ latitude: event.latlng.lat, longitude: event.latlng.lng })
    },
  })
  return null
}

function MapUpdater({ center, zoom }: { center: [number, number] | null; zoom?: number }) {
  const map = useMap()
  useEffect(() => {
    if (center) map.flyTo(center, zoom ?? 14, { duration: 0.8 })
  }, [center, map, zoom])
  return null
}

export default function MapView({ places, selectedPlace, origin, destination, route, manualMode, onSelectPlace, onManualOrigin }: Props) {
  const center: [number, number] = selectedPlace?.latitude != null && selectedPlace.longitude != null
    ? [selectedPlace.latitude, selectedPlace.longitude]
    : origin ? [origin.latitude, origin.longitude] : [-9.295, -76.002]

  return (
    <MapContainer
      center={[-9.295, -76.002]}
      zoom={13}
      scrollWheelZoom
      className={manualMode ? 'map-canvas manual-select' : 'map-canvas'}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler enabled={manualMode} onPoint={onManualOrigin} />
      <MapUpdater center={center} />

      {places.filter(place => place.coordinatesVerified && place.latitude != null && place.longitude != null).map(place => (
        <Marker
          key={place.id}
          position={[place.latitude as number, place.longitude as number]}
          icon={placeIcon}
          eventHandlers={{ click: () => onSelectPlace(place) }}
        />
      ))}

      {origin && <Marker position={[origin.latitude, origin.longitude]} icon={originIcon} />}
      {destination && <Marker position={[destination.latitude, destination.longitude]} icon={destinationIcon} />}
      {route && <Polyline positions={route.coordinates} pathOptions={{ color: '#0F766E', weight: 6, opacity: 0.9 }} />}
    </MapContainer>
  )
}
