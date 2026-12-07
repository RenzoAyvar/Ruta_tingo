import { useState } from 'react'
import { calculateRoute } from '../services/routingService'
import type { RouteRequest, RouteResult, TransportProfile } from '../types/route'

export function useRouting() {
  const [route, setRoute] = useState<RouteResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const requestRoute = async (profile: TransportProfile, start: [number, number], end: [number, number]) => {
    setLoading(true)
    setError(null)
    setRoute(null)
    try {
      const request: RouteRequest = { profile, start, end }
      setRoute(await calculateRoute(request))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo calcular la ruta.')
    } finally {
      setLoading(false)
    }
  }

  return { route, loading, error, requestRoute }
}
