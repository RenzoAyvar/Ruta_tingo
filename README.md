# Rutas Tingo

Aplicación web turística para Tingo María construida con React, TypeScript, Vite, Leaflet y Cloudflare Workers.

## Requisitos

- Node.js 20 o superior
- Cuenta gratuita de Cloudflare
- API Key de openrouteservice

## Desarrollo local

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

En otra terminal:

```powershell
cd worker
npm install
Copy-Item .dev.vars.example .dev.vars
npm run dev
```

El frontend usa `http://localhost:5173` y el Worker `http://localhost:8787` por defecto.

## Catálogo turístico

El catálogo contiene ocho lugares en `src/data/touristPlaces.json`. Las coordenadas están en `null` y `coordinatesVerified` está en `false` hasta recibir comprobación geográfica. No se inventaron coordenadas ni fotografías reales.

## Despliegue

### Cloudflare Worker

```powershell
cd worker
npx wrangler secret put ORS_API_KEY
npx wrangler deploy
```

### Cloudflare Pages

- Build command: `npm run build`
- Build directory: `dist`
- Variable: `VITE_API_BASE_URL=https://URL-DEL-WORKER`

## Limitaciones conocidas

- Las rutas reales requieren coordenadas verificadas y una API Key válida.
- ORS y OpenStreetMap tienen cuotas y políticas que deben revisarse.
- La geolocalización requiere HTTPS en producción.
- No se implementan seguimiento continuo ni navegación por voz.
