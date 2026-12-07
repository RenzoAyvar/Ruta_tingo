import { useState } from 'react'
import type { LocationPoint } from '../types/location'

export function useGeolocation() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getLocation = (onLocation: (point: LocationPoint) => void) => {
    if (!navigator.geolocation) {
      setError('Este navegador no admite geolocalización.')
      return
    }

    setLoading(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLoading(false)
        onLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude })
      },
      (geoError) => {
        setLoading(false)
        if (geoError.code === 1) setError('Permiso de ubicación denegado. Puedes elegir otro origen.')
        else if (geoError.code === 2) setError('La ubicación no está disponible.')
        else setError('Se agotó el tiempo de espera para obtener tu ubicación.')
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 },
    )
  }

  return { getLocation, loading, error }
}
