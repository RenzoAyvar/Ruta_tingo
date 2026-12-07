export type PlaceCategory = 'Naturaleza' | 'Miradores' | 'Fauna' | 'Lagunas' | 'Urbano'

export interface TouristPlace {
  id: string
  name: string
  category: PlaceCategory
  description: string
  address: string
  latitude: number | null
  longitude: number | null
  image: string
  estimatedVisitMinutes: number
  coordinatesVerified: boolean
}
