import type { GeocodeResult, RouteRequest, RouteResult } from '../types/route'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    const data = await response.json().catch(() => null) as { error?: string } | null
    throw new Error(data?.error || 'No se pudo completar la solicitud.')
  }
  return response.json() as Promise<T>
}

export const geocodeAddress = (text: string) =>
  postJson<GeocodeResult[]>('/api/geocode', { text })

export const calculateRoute = (request: RouteRequest) =>
  postJson<RouteResult>('/api/directions', request)
