import type { LocationPoint } from './location'

export type TransportProfile = 'foot-walking' | 'driving-car'

export interface RouteStep {
  instruction: string
  distanceMeters: number
  durationSeconds: number | null
}

export interface RouteResult {
  distanceKm: number
  durationMinutes: number
  coordinates: [number, number][]
  steps: RouteStep[]
}

export interface GeocodeResult {
  label: string
  latitude: number
  longitude: number
}

export interface RouteRequest {
  profile: TransportProfile
  start: [number, number]
  end: [number, number]
}

export type OriginSource = 'gps' | 'manual' | 'search' | null

export interface OriginState {
  point: LocationPoint | null
  source: OriginSource
}
