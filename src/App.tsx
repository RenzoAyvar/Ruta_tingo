import { useMemo, useState } from 'react'
import { Clock3, LocateFixed, MapPin, Navigation, Search, X } from 'lucide-react'
import touristPlacesData from './data/touristPlaces.json'
import MapView from './components/MapView'
import { useGeolocation } from './hooks/useGeolocation'
import { useRouting } from './hooks/useRouting'
import { geocodeAddress } from './services/routingService'
import type { TouristPlace, PlaceCategory } from './types/touristPlace'
import type { LocationPoint } from './types/location'
import type { GeocodeResult, TransportProfile } from './types/route'

const places = touristPlacesData as TouristPlace[]
const categories: Array<'Todas' | PlaceCategory> = ['Todas', 'Naturaleza', 'Miradores', 'Fauna', 'Lagunas', 'Urbano']

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'Todas' | PlaceCategory>('Todas')
  const [selectedPlace, setSelectedPlace] = useState<TouristPlace | null>(null)
  const [origin, setOrigin] = useState<LocationPoint | null>(null)
  const [originSource, setOriginSource] = useState<'gps' | 'manual' | 'search' | null>(null)
  const [manualMode, setManualMode] = useState(false)
  const [profile, setProfile] = useState<TransportProfile>('foot-walking')
  const [addressQuery, setAddressQuery] = useState('')
  const [addressResults, setAddressResults] = useState<GeocodeResult[]>([])
  const [addressError, setAddressError] = useState<string | null>(null)
  const [addressLoading, setAddressLoading] = useState(false)
  const geolocation = useGeolocation()
  const routing = useRouting()

  const filteredPlaces = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return places.filter(place => {
      const matchesCategory = category === 'Todas' || place.category === category
      const matchesQuery = !normalized || `${place.name} ${place.description} ${place.address}`.toLowerCase().includes(normalized)
      return matchesCategory && matchesQuery
    })
  }, [query, category])

  const destination = selectedPlace?.coordinatesVerified && selectedPlace.latitude != null && selectedPlace.longitude != null
    ? { latitude: selectedPlace.latitude, longitude: selectedPlace.longitude }
    : null

  const chooseGps = () => {
    setManualMode(false)
    geolocation.getLocation(point => { setOrigin(point); setOriginSource('gps') })
  }

  const chooseManual = (point: LocationPoint) => {
    setOrigin(point)
    setOriginSource('manual')
    setManualMode(false)
  }

  const searchAddress = async (event: React.FormEvent) => {
    event.preventDefault()
    const text = addressQuery.trim()
    if (text.length < 3) {
      setAddressError('Ingresa al menos 3 caracteres.')
      return
    }
    setAddressLoading(true)
    setAddressError(null)
    setAddressResults([])
    try {
      setAddressResults(await geocodeAddress(text))
    } catch (error) {
      setAddressError(error instanceof Error ? error.message : 'No se pudo buscar la dirección.')
    } finally {
      setAddressLoading(false)
    }
  }

  const selectAddress = (result: GeocodeResult) => {
    setOrigin({ latitude: result.latitude, longitude: result.longitude })
    setOriginSource('search')
    setAddressResults([])
  }

  const calculate = () => {
    if (!origin || !destination) return
    routing.requestRoute(profile, [origin.longitude, origin.latitude], [destination.longitude, destination.latitude])
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <header className="brand"><div className="brand-mark"><img src="/public/images/logo_Ruta_tingo_simple.png" alt="Ruta Tingo" /></div><div><strong>Ruta Tingo</strong><span>Explora Tingo María</span></div></header>
        <label className="search-field"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar atractivo" aria-label="Buscar atractivo" /></label>
        <div className="category-row">{categories.map(item => <button key={item} className={category === item ? 'chip active' : 'chip'} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="place-list">
          {filteredPlaces.map(place => (
            <button className={selectedPlace?.id === place.id ? 'place-card active' : 'place-card'} key={place.id} onClick={() => setSelectedPlace(place)}>
              <img src={place.image} alt="" /><span className="place-copy"><strong>{place.name}</strong><small>{place.category} · {place.estimatedVisitMinutes} min</small></span>
              {place.coordinatesVerified ? <MapPin size={17} /> : <span className="pending-dot" title="Coordenadas pendientes" />}
            </button>
          ))}
          {filteredPlaces.length === 0 && <p className="empty-state">No se encontraron atractivos.</p>}
        </div>
        <section className="origin-section">
          <h2>Punto de partida</h2>
          <button className="origin-button" onClick={chooseGps} disabled={geolocation.loading}><LocateFixed size={18} />{geolocation.loading ? 'Obteniendo ubicación...' : 'Usar mi ubicación'}</button>
          <button className={manualMode ? 'origin-button active' : 'origin-button'} onClick={() => setManualMode(value => !value)}><MapPin size={18} />{manualMode ? 'Haz clic en el mapa' : 'Elegir origen en el mapa'}</button>
          <form className="address-search" onSubmit={searchAddress}><input value={addressQuery} onChange={event => setAddressQuery(event.target.value)} placeholder="Buscar dirección" aria-label="Buscar dirección" /><button type="submit" aria-label="Buscar dirección"><Search size={17} /></button></form>
          {addressLoading && <p className="form-status">Buscando...</p>}{addressError && <p className="form-status error">{addressError}</p>}
          {addressResults.length > 0 && <div className="address-results">{addressResults.map(result => <button key={`${result.latitude}-${result.longitude}`} onClick={() => selectAddress(result)}>{result.label}</button>)}</div>}
          {geolocation.error && <p className="form-status error">{geolocation.error}</p>}
          {origin && <p className="origin-status"><span />Origen: {originSource === 'gps' ? 'ubicación actual' : originSource === 'manual' ? 'punto seleccionado' : 'dirección encontrada'}</p>}
        </section>
      </aside>

      <section className="map-area">
        <MapView places={places} selectedPlace={selectedPlace} origin={origin} destination={destination} route={routing.route} manualMode={manualMode} onSelectPlace={setSelectedPlace} onManualOrigin={chooseManual} originSource={originSource} />
        {manualMode && <div className="manual-banner">Toca el mapa para fijar el origen <button onClick={() => setManualMode(false)} aria-label="Cancelar"><X size={16} /></button></div>}
        {selectedPlace && <article className="place-details"><button className="close-details" onClick={() => setSelectedPlace(null)} aria-label="Cerrar ficha"><X size={18} /></button><img src={selectedPlace.image} alt="" /><div className="detail-copy"><span className="detail-category">{selectedPlace.category}</span><h2>{selectedPlace.name}</h2><p>{selectedPlace.description}</p><small><MapPin size={14} />{selectedPlace.address}</small>{!selectedPlace.coordinatesVerified && <p className="verification-note">Coordenadas no verificadas. La ruta no está disponible hasta comprobar su ubicación.</p>}</div></article>}
        <aside className="route-panel">
          <div className="transport-selector"><button className={profile === 'foot-walking' ? 'active' : ''} onClick={() => setProfile('foot-walking')}><Navigation size={16} />Caminata</button><button className={profile === 'driving-car' ? 'active' : ''} onClick={() => setProfile('driving-car')}>Automóvil</button></div>
          <button className="calculate-button" onClick={calculate} disabled={!origin || !destination || routing.loading}>{routing.loading ? 'Calculando...' : 'Cómo llegar'}</button>
          {routing.error && <p className="route-status error">{routing.error}</p>} {!origin && <p className="route-status">Selecciona un punto de partida.</p>} {!destination && <p className="route-status">Selecciona un atractivo con coordenadas verificadas.</p>}
          {routing.route && <div className="route-result"><div className="route-summary"><strong>{routing.route.distanceKm.toFixed(1)} km</strong><span><Clock3 size={15} />{routing.route.durationMinutes} min</span></div><ol>{routing.route.steps.map((step, index) => <li key={index}><strong>{step.instruction}</strong>{step.distanceMeters > 0 && <small>{(step.distanceMeters / 1000).toFixed(1)} km</small>}</li>)}</ol></div>}
        </aside>
      </section>
    </main>
  )
}

export default App
