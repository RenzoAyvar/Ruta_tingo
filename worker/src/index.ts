interface Env {
  ORS_API_KEY: string
  ALLOWED_ORIGIN: string
}

const corsHeaders = (origin: string, allowedOrigin: string) => ({
  'Access-Control-Allow-Origin': origin === allowedOrigin || allowedOrigin === '*' ? origin : 'null',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
})

function json(body: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers })
}

function validCoordinate(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

async function logDirectionsProviderError(response: Response, apiKey: string) {
  let detail = 'El proveedor devolvió un error sin detalle legible.'

  try {
    const data: unknown = await response.clone().json()
    if (data && typeof data === 'object') {
      const error = (data as Record<string, unknown>).error
      if (typeof error === 'string') detail = error
      else if (error && typeof error === 'object') {
        const message = (error as Record<string, unknown>).message
        if (typeof message === 'string') detail = message
      }
    }
  } catch {
    detail = 'El proveedor devolvió un error que no está en formato JSON.'
  }

  const safeDetail = detail.split(apiKey).join('[redacted]').slice(0, 300)
  console.error(`[ORS directions] HTTP ${response.status}: ${safeDetail}`)
}

async function orsFetch(url: string, env: Env, body?: unknown) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(url, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: env.ORS_API_KEY, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })
    return response
  } finally {
    clearTimeout(timeout)
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const origin = request.headers.get('Origin') || ''
    const headers = corsHeaders(origin, env.ALLOWED_ORIGIN || '*')

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (request.method !== 'POST') return json({ error: 'Método no permitido.' }, 405, headers)
    if (!request.headers.get('Content-Type')?.includes('application/json')) return json({ error: 'Se requiere Content-Type JSON.' }, 415, headers)

    const length = Number(request.headers.get('Content-Length') || 0)
    if (length > 16_384) return json({ error: 'El cuerpo de la solicitud es demasiado grande.' }, 413, headers)

    let body: any
    try { body = await request.json() } catch { return json({ error: 'JSON inválido.' }, 400, headers) }

    if (url.pathname === '/api/geocode') {
      const text = typeof body?.text === 'string' ? body.text.trim() : ''
      if (text.length < 3 || text.length > 200) return json({ error: 'La búsqueda debe tener entre 3 y 200 caracteres.' }, 400, headers)
      if (!env.ORS_API_KEY) return json({ error: 'El proveedor de rutas no está configurado.' }, 503, headers)

      try {
        const response = await orsFetch(`https://api.heigit.org/pelias/v1/search?text=${encodeURIComponent(text)}&size=5&boundary.country=PE&boundary.circle.lat=-9.295&boundary.circle.lon=-76.002&boundary.circle.radius=100`, env)
        if (!response.ok) return json({ error: 'No se pudo consultar el proveedor de ubicaciones.' }, 502, headers)
        const data = await response.json() as any
        const features = Array.isArray(data?.features) ? data.features : []
        const results = features.slice(0, 5).map((feature: any) => ({
          label: feature?.properties?.label || 'Ubicación encontrada',
          latitude: feature?.geometry?.coordinates?.[1],
          longitude: feature?.geometry?.coordinates?.[0],
        })).filter((item: any) => validCoordinate(item.latitude) && validCoordinate(item.longitude))
        return json(results, 200, headers)
      } catch { return json({ error: 'El proveedor de ubicaciones no respondió.' }, 504, headers) }
    }

    if (url.pathname === '/api/directions') {
      const profile = body?.profile
      if (profile !== 'foot-walking' && profile !== 'driving-car') return json({ error: 'Perfil de transporte no permitido.' }, 400, headers)
      const start = body?.start
      const end = body?.end
      if (!Array.isArray(start) || !Array.isArray(end) || start.length !== 2 || end.length !== 2) return json({ error: 'Origen y destino requeridos.' }, 400, headers)
      if (![start[0], start[1], end[0], end[1]].every(validCoordinate)) return json({ error: 'Coordenadas inválidas.' }, 400, headers)
      if (Math.abs(start[0]) > 180 || Math.abs(end[0]) > 180 || Math.abs(start[1]) > 90 || Math.abs(end[1]) > 90) return json({ error: 'Coordenadas fuera de rango.' }, 400, headers)
      if (!env.ORS_API_KEY) return json({ error: 'El proveedor de rutas no está configurado.' }, 503, headers)

      try {
        const response = await orsFetch(`https://api.heigit.org/openrouteservice/v2/directions/${profile}/geojson`, env, { coordinates: [start, end], instructions: true, language: 'es', units: 'km' })
        if (response.status === 404) return json({ error: 'No se encontró una ruta para estos puntos.' }, 404, headers)
        if (!response.ok) {
          await logDirectionsProviderError(response, env.ORS_API_KEY)
          return json({ error: 'No se pudo calcular la ruta con el proveedor.' }, 502, headers)
        }
        const data = await response.json() as any
        const feature = data?.features?.[0]
        const summary = feature?.properties?.summary
        const segments = feature?.properties?.segments
        if (!summary || !Array.isArray(feature?.geometry?.coordinates)) {
          console.error('[ORS directions] La respuesta no contiene una ruta GeoJSON válida.')
          return json({ error: 'El proveedor no devolvió una ruta válida.' }, 502, headers)
        }
        const steps = segments?.flatMap((segment: any) => segment?.steps || []).map((step: any) => ({
          instruction: step?.instruction || 'Continúe por la vía indicada',
          distanceMeters: Number(step?.distance || 0),
          durationSeconds: typeof step?.duration === 'number' ? step.duration : null,
        })) || []
        const result = {
          distanceKm: Number(summary.distance) / 1000,
          durationMinutes: Math.round(Number(summary.duration) / 60),
          coordinates: feature.geometry.coordinates.map((point: number[]) => [point[1], point[0]]),
          steps,
        }
        return json(result, 200, headers)
      } catch { return json({ error: 'El proveedor de rutas no respondió.' }, 504, headers) }
    }

    return json({ error: 'Endpoint no encontrado.' }, 404, headers)
  },
}
