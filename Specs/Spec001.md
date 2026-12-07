# SPEC-001 — RUTAS TINGO
## Plataforma web de turismo y navegación de Tingo María

**Versión:** 1.0  
**Estado:** Requisitos para implementación  
**Tipo de proyecto:** MVP (Minimum Viable Product)  
**Ubicación:** Tingo María, provincia de Leoncio Prado, Huánuco, Perú.

---

# 1. DESCRIPCIÓN DEL PROYECTO

## 1.1. Objetivo general

Desarrollar una aplicación web denominada **Rutas Tingo**, orientada a facilitar la exploración de atractivos turísticos de Tingo María y sus alrededores.

La aplicación permitirá a los visitantes visualizar lugares turísticos en un mapa interactivo, consultar información de cada atractivo y obtener indicaciones para llegar desde su ubicación actual o desde un punto de partida seleccionado manualmente.

La experiencia debe ser similar a una versión simplificada de Google Maps, pero especializada en turismo local.

## 1.2. Problema que busca resolver

Los visitantes pueden tener dificultades para:

- Encontrar atractivos turísticos de Tingo María.
- Conocer su ubicación geográfica.
- Identificar cómo llegar desde su ubicación actual.
- Consultar alternativas de desplazamiento.
- Encontrar información turística centralizada.

Rutas Tingo busca centralizar estas funciones en una sola plataforma.

## 1.3. Objetivos específicos

1. Mostrar un mapa interactivo de Tingo María.
2. Presentar un catálogo de ocho atractivos turísticos.
3. Permitir la búsqueda de lugares turísticos.
4. Mostrar información descriptiva de cada atractivo.
5. Obtener la ubicación del visitante mediante GPS.
6. Permitir seleccionar manualmente el origen en el mapa.
7. Permitir buscar una dirección como punto de partida.
8. Calcular rutas para caminata y automóvil.
9. Dibujar las rutas sobre el mapa.
10. Mostrar distancia, duración estimada e instrucciones de recorrido.
11. Ofrecer una interfaz adaptable a computadoras y celulares.

---

# 2. ALCANCE DEL MVP

## 2.1. Funcionalidades incluidas

El MVP debe incluir:

- Mapa interactivo.
- Catálogo turístico de ocho lugares.
- Marcadores personalizados.
- Buscador de atractivos.
- Filtros por categoría.
- Fichas informativas de atractivos.
- Geolocalización GPS.
- Selección manual del origen en el mapa.
- Búsqueda de direcciones.
- Selección de medio de transporte.
- Cálculo de rutas.
- Visualización de recorridos.
- Distancia y duración estimada.
- Indicaciones paso a paso.
- Diseño responsive.
- Manejo de errores y permisos de ubicación.
- Publicación mediante servicios gratuitos.

## 2.2. Funcionalidades fuera del MVP

No implementar inicialmente:

- Registro de usuarios.
- Inicio de sesión.
- Sistema de calificaciones.
- Comentarios.
- Reservas turísticas.
- Pagos.
- Panel administrativo.
- Aplicación Android o iOS nativa.
- Navegación por voz.
- Funcionamiento sin conexión.
- Recomendaciones mediante inteligencia artificial.
- Seguimiento avanzado de rutas con recálculo automático.

No agregar funcionalidades fuera del alcance sin autorización.

---

# 3. STACK TECNOLÓGICO OBLIGATORIO

Utilizar tecnologías gratuitas y de código abierto siempre que sea posible.

| Componente | Tecnología |
|---|---|
| Lenguaje frontend | TypeScript |
| Framework frontend | React |
| Entorno de desarrollo | Vite |
| Estilos | CSS3 o Tailwind CSS |
| Iconos | Lucide React |
| Librería cartográfica | Leaflet |
| Integración React-Leaflet | React Leaflet |
| Datos cartográficos | OpenStreetMap |
| Motor de rutas | openrouteservice |
| Geocodificación | openrouteservice Geocoding |
| Geolocalización | Browser Geolocation API |
| Backend | Cloudflare Workers |
| Datos turísticos | Archivo JSON |
| Control de versiones | Git |
| Repositorio | GitHub |
| Hosting frontend | Cloudflare Pages |

## 3.1. Restricciones tecnológicas

- No utilizar Google Maps API.
- No utilizar Google Directions API.
- No utilizar servicios de mapas de pago.
- No implementar una base de datos para el MVP.
- No utilizar Kubernetes.
- No implementar microservicios.
- No utilizar Docker como requisito para ejecutar el proyecto.
- No almacenar claves privadas en el frontend.
- No depender de servicios gratuitos sin revisar sus límites de utilización.

## 3.2. Requisitos de versiones

Utilizar versiones estables y compatibles entre sí de React, Vite, TypeScript, Leaflet y React Leaflet.

El proyecto debe especificar las versiones instaladas en `package-lock.json`.

Verificar la compatibilidad de Node.js requerida por la versión de Vite seleccionada.

---

# 4. ARQUITECTURA DEL SISTEMA

Implementar una arquitectura frontend-first con un backend ligero para proteger las credenciales de openrouteservice.

## 4.1. Arquitectura lógica

```text
                    USUARIO
                       |
                       v
             APLICACIÓN WEB REACT
                       |
          +------------+------------+
          |            |            |
          v            v            v
       LEAFLET      GEOLOCATION    CATÁLOGO
        MAPA          API           JSON
          |
          v
       SERVICIOS DE APLICACIÓN
          |
          v
      CLOUDFLARE WORKER
          |
          +---------------------+
          |                     |
          v                     v
    ORS DIRECTIONS         ORS GEOCODING
          |                     |
          v                     v
      CÁLCULO DE RUTA       BÚSQUEDA DE
      Y DIRECCIONES         UBICACIONES
          |
          v
      RESPUESTA AL FRONTEND
          |
          v
      LEAFLET + INDICACIONES
```

## 4.2. Responsabilidades del frontend

- Renderizar la interfaz.
- Mostrar el mapa.
- Cargar los atractivos turísticos.
- Gestionar las búsquedas.
- Gestionar el estado del origen y destino.
- Solicitar permisos de geolocalización.
- Solicitar cálculos de rutas.
- Mostrar resultados.
- Mostrar errores.
- Adaptar la interfaz a diferentes dispositivos.

## 4.3. Responsabilidades del Worker

- Proteger la API Key de openrouteservice.
- Recibir solicitudes del frontend.
- Validar parámetros.
- Consultar el servicio de geocodificación.
- Consultar el servicio de rutas.
- Transformar las respuestas externas a un formato interno uniforme.
- Devolver respuestas JSON.
- Manejar errores de proveedores externos.
- Aplicar restricciones básicas de CORS.

No almacenar datos personales ni ubicaciones de los usuarios en el Worker.

---

# 5. DISEÑO DE LA INTERFAZ

## 5.1. Identidad visual

Nombre: Rutas Tingo.

Concepto visual: turismo, naturaleza, exploración y orientación geográfica.

Paleta sugerida:

- Verde oscuro: #0F766E.
- Verde claro: #DDF3E8.
- Fondo: #F5F8F6.
- Blanco: #FFFFFF.
- Texto principal: #172B2A.
- Texto secundario: #71817D.
- Azul de ubicación GPS: #2678E8.

Utilizar una interfaz moderna, limpia y minimalista.

Evitar diseños recargados, exceso de tarjetas o elementos innecesarios.

## 5.2. Vista de escritorio

La interfaz debe dividirse en dos áreas principales:

### Panel lateral izquierdo

Debe incluir:

- Logotipo de Rutas Tingo.
- Nombre de la plataforma.
- Buscador de atractivos.
- Filtros por categoría.
- Listado de lugares turísticos.
- Sección para seleccionar el punto de partida.
- Botón para obtener ubicación GPS.
- Campo para buscar direcciones.
- Opción para seleccionar el origen en el mapa.

Ancho orientativo: 340-400 píxeles.

### Mapa principal

Debe ocupar el espacio restante.

Incluir:

- Mapa de OpenStreetMap.
- Marcadores turísticos.
- Marcador de ubicación actual.
- Marcador de origen.
- Marcador de destino.
- Línea de recorrido.
- Controles de zoom.
- Panel de información del destino.
- Panel de instrucciones de ruta.

## 5.3. Vista móvil

En dispositivos móviles:

- El mapa debe ocupar la mayor parte de la pantalla.
- El buscador debe ser accesible desde la parte superior.
- El listado de atractivos debe mostrarse mediante un panel inferior.
- Las fichas de lugares deben utilizar un diseño compacto.
- Los controles deben tener dimensiones táctiles adecuadas.
- Las indicaciones deben mostrarse en un panel deslizable.
- No debe existir desplazamiento horizontal de la página.

La aplicación debe poder utilizarse cómodamente en pantallas desde 320 píxeles de ancho.

---

# 6. CATÁLOGO TURÍSTICO

El catálogo inicial tendrá ocho atractivos.

Lugares candidatos:

1. Cueva de las Lechuzas.
2. Mirador de la Cruz San Francisco.
3. Jardín Botánico de la UNAS.
4. Aguas Sulfurosas de Jacintillo.
5. Laguna de los Milagros.
6. Serpentario Animals Paradise.
7. Alameda Perú.
8. Parque Nacional Tingo María.

La existencia, nombre oficial, ubicación, acceso y condiciones de visita de cada atractivo deben verificarse antes de publicar el catálogo.

## 6.1. Modelo de datos

Cada atractivo debe contener:

```json
{
  "id": "cueva-lechuzas",
  "name": "Cueva de las Lechuzas",
  "category": "Naturaleza",
  "description": "Descripción del atractivo turístico.",
  "address": "Tingo María, Huánuco, Perú",
  "latitude": null,
  "longitude": null,
  "image": "/images/cueva-lechuzas.jpg",
  "estimatedVisitMinutes": 60,
  "coordinatesVerified": false
}
```

Las coordenadas no deben inventarse.

Cada punto debe verificarse mediante una fuente geográfica confiable antes de habilitar el cálculo de rutas.

El campo `coordinatesVerified` debe indicar si la ubicación ha sido comprobada.

Los atractivos sin coordenadas verificadas deben seguir apareciendo en el catálogo, pero no deben permitir calcular rutas.

## 6.2. Categorías iniciales

- Naturaleza.
- Miradores.
- Fauna.
- Lagunas.
- Urbano.

El catálogo debe poder ampliarse sin modificar los componentes de presentación.

---

# 7. FUNCIONALIDAD DE MAPAS

## 7.1. Integración de Leaflet

Utilizar React Leaflet.

Configurar OpenStreetMap como proveedor de teselas.

URL:

```text
https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
```

Atribución obligatoria:

```text
© OpenStreetMap contributors
```

El mapa debe:

- Centrarse inicialmente en Tingo María.
- Permitir zoom.
- Permitir desplazamiento.
- Mostrar marcadores turísticos.
- Mostrar la ubicación del visitante.
- Dibujar rutas.
- Actualizar la vista al seleccionar destinos.

Centro inicial aproximado:

```text
Latitud: -9.295
Longitud: -76.002
```

Esta coordenada es únicamente un centro inicial aproximado del mapa, no la ubicación exacta de ningún atractivo.

Respetar las políticas de uso del servicio público de teselas de OpenStreetMap. No implementar descargas masivas, precarga de teselas ni mecanismos de caché que incumplan sus condiciones.

---

# 8. FUNCIONALIDAD DE GEOLOCALIZACIÓN

Implementar la API nativa del navegador:

```javascript
navigator.geolocation.getCurrentPosition()
navigator.geolocation.watchPosition()
```

## 8.1. Obtener ubicación actual

Al pulsar el botón "Usar mi ubicación":

1. Solicitar permiso de ubicación.
2. Obtener latitud y longitud.
3. Guardar las coordenadas en el estado de la aplicación.
4. Mostrar un marcador especial en el mapa.
5. Centrar el mapa en la posición obtenida.
6. Establecer dicha ubicación como origen de la ruta.

Configurar opciones razonables:

- `enableHighAccuracy: true`.
- `timeout: 12000`.
- `maximumAge: 10000`.

## 8.2. Selección manual del origen

Implementar un modo de selección manual.

Funcionamiento:

1. El usuario pulsa "Elegir origen en el mapa".
2. La aplicación activa el modo de selección.
3. El usuario pulsa sobre cualquier punto del mapa.
4. El sistema captura las coordenadas.
5. Se establece ese punto como origen.
6. Se muestra un marcador de origen.
7. Se desactiva el modo de selección.

Diferenciar visualmente:

- Ubicación del usuario.
- Origen manual.
- Destino turístico.

## 8.3. Búsqueda de direcciones

Permitir buscar direcciones mediante un campo de texto.

La búsqueda se realizará a través del Worker y openrouteservice Geocoding.

Requisitos:

- Mínimo tres caracteres.
- Máximo cinco resultados.
- Priorizar resultados de Perú.
- Priorizar geográficamente Tingo María.
- Mostrar resultados en una lista desplegable.
- Permitir seleccionar un resultado.
- Establecer sus coordenadas como origen.

No realizar consultas por cada pulsación de teclado. Ejecutar la búsqueda al enviar el formulario o con un mecanismo de debounce y límites apropiados.

## 8.4. Manejo de errores

Contemplar:

- Permiso denegado.
- Ubicación no disponible.
- Tiempo de espera agotado.
- Navegador sin soporte.
- Ubicación imprecisa.
- Fallo de geocodificación.

Cuando el GPS falle, permitir utilizar selección manual o búsqueda de dirección.

La geolocalización requiere HTTPS en producción.

---

# 9. MOTOR DE RUTAS

Utilizar openrouteservice.

Sitio oficial:

https://openrouteservice.org/

Documentación:

https://openrouteservice.org/dev/#/api-docs

## 9.1. Perfiles de transporte

Implementar dos perfiles:

| Medio | Perfil |
|---|---|
| Caminata | foot-walking |
| Automóvil | driving-car |

El usuario podrá cambiar de perfil antes de calcular la ruta.

No utilizar un perfil de automóvil para representar rutas peatonales.

## 9.2. Solicitud de ruta

Endpoint externo:

```http
POST https://api.openrouteservice.org/v2/directions/{profile}/geojson
```

Ejemplo de cuerpo:

```json
{
  "coordinates": [
    [-76.002, -9.295],
    [-76.019, -9.354]
  ],
  "instructions": true,
  "language": "es",
  "units": "km"
}
```

Las coordenadas deben enviarse en orden:

```text
[longitud, latitud]
```

La solicitud debe realizarse desde el Worker, nunca directamente desde el frontend.

## 9.3. Resultado esperado

El frontend debe recibir:

- Distancia total en kilómetros.
- Duración estimada en minutos.
- Coordenadas del recorrido.
- Instrucciones paso a paso.
- Distancia de cada instrucción.
- Duración de cada segmento cuando esté disponible.

La geometría debe convertirse a coordenadas compatibles con Leaflet:

```text
[latitud, longitud]
```

## 9.4. Presentación de la ruta

Mostrar:

- Línea de recorrido.
- Marcador de origen.
- Marcador de destino.
- Distancia total.
- Duración estimada.
- Perfil de transporte.
- Lista ordenada de instrucciones.

Utilizar un color destacado para la ruta.

## 9.5. Estados de la ruta

Implementar los siguientes estados:

- Sin origen.
- Sin destino.
- Calculando.
- Ruta disponible.
- Ruta no encontrada.
- Error del servicio.
- Perfil no compatible.

Si el proveedor no encuentra un recorrido, mostrar un mensaje claro.

Nunca dibujar una ruta inventada o una línea recta como sustituto de un recorrido calculado.

---

# 10. API INTERNA DEL CLOUDFLARE WORKER

Implementar dos endpoints.

## 10.1. Geocodificación

```http
POST /api/geocode
```

Solicitud:

```json
{
  "text": "Plaza de Armas de Tingo María"
}
```

Respuesta:

```json
[
  {
    "label": "Ubicación encontrada",
    "latitude": -9.295,
    "longitude": -76.002
  }
]
```

## 10.2. Cálculo de rutas

```http
POST /api/directions
```

Solicitud:

```json
{
  "profile": "foot-walking",
  "start": [-76.002, -9.295],
  "end": [-76.019, -9.354]
}
```

Respuesta:

```json
{
  "distanceKm": 5.2,
  "durationMinutes": 75,
  "coordinates": [
    [-9.295, -76.002],
    [-9.300, -76.010],
    [-9.354, -76.019]
  ],
  "steps": [
    {
      "instruction": "Continúe por la vía principal",
      "distanceMeters": 350,
      "durationSeconds": 300
    }
  ]
}
```

Los valores del ejemplo son ilustrativos. No deben utilizarse como resultados reales.

## 10.3. Validaciones obligatorias

El Worker debe validar:

- Método HTTP.
- Tipo de contenido.
- Perfil permitido.
- Coordenadas numéricas.
- Rangos válidos de latitud y longitud.
- Longitud del texto de búsqueda.
- Tamaño del cuerpo.
- Origen CORS autorizado.

No aceptar perfiles arbitrarios ni URLs externas proporcionadas por el cliente.

No revelar la API Key en las respuestas o registros.

## 10.4. Seguridad

La API Key debe almacenarse como secreto del Worker:

```bash
npx wrangler secret put ORS_API_KEY
```

No colocarla en:

- Archivos `.env` del frontend.
- Variables `VITE_*`.
- Código JavaScript público.
- Repositorios Git.
- Archivos JSON.
- Respuestas de API.

Para desarrollo local se puede utilizar `worker/.dev.vars`, excluido de Git.

El Worker debe implementar:

- CORS limitado al dominio autorizado.
- Validación de solicitudes.
- Manejo de errores.
- Límites razonables de solicitudes.
- Timeouts para proveedores externos cuando corresponda.

CORS no debe considerarse un mecanismo de autenticación ni de protección contra abuso.

---

# 11. ESTRUCTURA DEL PROYECTO

Utilizar la siguiente estructura:

```text
rutas-tingo/
│
├── public/
│   ├── images/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── TouristPlaceCard.tsx
│   │   ├── PlaceDetails.tsx
│   │   ├── MapView.tsx
│   │   ├── RoutePanel.tsx
│   │   ├── NavigationInstructions.tsx
│   │   ├── OriginSelector.tsx
│   │   └── TransportSelector.tsx
│   │
│   ├── data/
│   │   └── touristPlaces.json
│   │
│   ├── hooks/
│   │   ├── useGeolocation.ts
│   │   └── useRouting.ts
│   │
│   ├── services/
│   │   ├── routingService.ts
│   │   ├── geocodingService.ts
│   │   └── locationService.ts
│   │
│   ├── types/
│   │   ├── touristPlace.ts
│   │   ├── route.ts
│   │   └── location.ts
│   │
│   ├── utils/
│   │   ├── distance.ts
│   │   └── formatDuration.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── worker/
│   ├── src/
│   │   └── index.ts
│   ├── wrangler.toml
│   ├── package.json
│   └── .gitignore
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── .gitignore
└── README.md
```

Se pueden crear componentes adicionales si son necesarios, pero se debe conservar la separación de responsabilidades.

---

# 12. EXPERIENCIA DE USUARIO

## 12.1. Flujo principal

El flujo principal debe ser:

1. El visitante abre Rutas Tingo.
2. Visualiza el mapa centrado en Tingo María.
3. Consulta los atractivos turísticos.
4. Busca o selecciona un lugar.
5. Abre la ficha informativa.
6. Selecciona "Cómo llegar".
7. Elige el origen mediante GPS, búsqueda o mapa.
8. Selecciona caminata o automóvil.
9. Solicita el cálculo de la ruta.
10. La aplicación muestra el recorrido.
11. El visitante consulta las instrucciones.

No obligar al usuario a conceder acceso GPS para utilizar la aplicación.

## 12.2. Información del atractivo

Cada ficha debe presentar:

- Nombre.
- Fotografía.
- Categoría.
- Descripción.
- Dirección o referencia.
- Botón "Cómo llegar".

No inventar fotografías, coordenadas, horarios, precios o datos turísticos.

Si falta información, utilizar un estado de contenido no disponible o una imagen de sustitución genérica.

## 12.3. Indicaciones

Las instrucciones deben mostrarse en español.

Cada instrucción debe incluir, cuando esté disponible:

- Acción.
- Calle o vía.
- Distancia.
- Duración.

No afirmar que existe navegación GPS guiada en tiempo real en esta primera versión.

La ubicación GPS se puede actualizar mientras el usuario utiliza la página, pero el recálculo automático de rutas queda fuera del MVP.

---

# 13. REQUISITOS NO FUNCIONALES

## 13.1. Rendimiento

- Evitar dependencias innecesarias.
- Cargar imágenes optimizadas.
- Evitar renderizados innecesarios del mapa.
- No cargar todas las imágenes en resolución original.
- Mostrar estados de carga.
- Mantener la interfaz fluida en dispositivos de gama media.

## 13.2. Compatibilidad

Probar en:

- Google Chrome.
- Microsoft Edge.
- Firefox.
- Navegadores móviles Android.
- Safari móvil, cuando esté disponible para pruebas.

## 13.3. Responsive design

Resoluciones de referencia:

- Móvil: 320-767 px.
- Tablet: 768-1023 px.
- Escritorio: 1024 px en adelante.

## 13.4. Accesibilidad

- Contraste adecuado.
- Etiquetas accesibles.
- Botones con nombres descriptivos.
- Navegación por teclado en controles principales.
- Estados de error comprensibles.
- No depender únicamente de colores para comunicar información.

## 13.5. Privacidad

- Solicitar ubicación solamente cuando sea necesaria.
- Explicar para qué se utiliza.
- No almacenar el historial de ubicaciones.
- No enviar coordenadas a servicios distintos de los necesarios para calcular la ruta.
- No solicitar información personal innecesaria.

---

# 14. DESPLIEGUE

## 14.1. Frontend

Publicar en Cloudflare Pages.

Configuración:

```text
Build command: npm run build
Build directory: dist
```

Variable de entorno:

```text
VITE_API_BASE_URL=https://URL-DEL-WORKER
```

## 14.2. Backend

Publicar Cloudflare Worker.

Configuración:

```bash
cd worker
npm install
npx wrangler secret put ORS_API_KEY
npx wrangler deploy
```

Configurar el dominio permitido mediante `ALLOWED_ORIGIN`.

## 14.3. GitHub

Mantener el código fuente en un repositorio GitHub.

No subir:

- API Keys.
- Archivos `.dev.vars`.
- Credenciales.
- Variables secretas.
- Directorios node_modules.
- Archivos de compilación dist.

Incluir `.env.example` sin credenciales reales.

---

# 15. PLAN DE IMPLEMENTACIÓN

Implementar el proyecto por etapas.

## FASE 1 — Inicialización

- Crear proyecto React con Vite.
- Configurar TypeScript.
- Instalar dependencias.
- Crear estructura de carpetas.
- Configurar estilos base.
- Crear identidad visual de Rutas Tingo.

Resultado: aplicación ejecutándose localmente.

## FASE 2 — Mapa turístico

- Integrar Leaflet.
- Configurar OpenStreetMap.
- Crear catálogo JSON.
- Incorporar ocho atractivos.
- Crear marcadores.
- Implementar buscador.
- Implementar filtros.
- Implementar fichas informativas.

Resultado: mapa turístico funcional.

## FASE 3 — Origen y geolocalización

- Implementar GPS.
- Implementar selección manual.
- Implementar búsqueda de direcciones.
- Mostrar marcador de origen.
- Validar errores y permisos.

Resultado: origen seleccionable mediante tres métodos.

## FASE 4 — Motor de rutas

- Crear Cloudflare Worker.
- Configurar API Key.
- Implementar endpoint de geocodificación.
- Implementar endpoint de rutas.
- Integrar perfiles de caminata y automóvil.
- Dibujar recorridos.
- Mostrar distancia y duración.
- Mostrar indicaciones.

Resultado: cálculo de rutas funcional.

## FASE 5 — Responsive y pruebas

- Optimizar diseño móvil.
- Probar los navegadores.
- Probar permisos GPS.
- Probar los dos perfiles.
- Probar rutas entre diferentes puntos.
- Corregir errores.
- Optimizar recursos.

Resultado: MVP listo para demostración.

## FASE 6 — Publicación

- Subir proyecto a GitHub.
- Publicar Worker.
- Configurar variables.
- Publicar frontend.
- Verificar URL pública.
- Documentar ejecución y despliegue.

Resultado: Rutas Tingo accesible públicamente.

---

# 16. PRUEBAS Y CRITERIOS DE ACEPTACIÓN

El proyecto no se considera terminado hasta cumplir los siguientes criterios.

| ID | Prueba | Criterio de aceptación |
|---|---|---|
| T01 | Inicio | La página carga correctamente. |
| T02 | Mapa | Se muestra el mapa de Tingo María. |
| T03 | Catálogo | Se muestran ocho atractivos. |
| T04 | Marcadores | Los puntos verificados aparecen en el mapa. |
| T05 | Búsqueda | El buscador filtra atractivos. |
| T06 | Ficha | Cada atractivo muestra su información. |
| T07 | GPS | Se obtiene la ubicación con permiso. |
| T08 | GPS denegado | La aplicación permite métodos alternativos. |
| T09 | Origen manual | Se puede seleccionar un punto del mapa. |
| T10 | Dirección | Se pueden buscar direcciones. |
| T11 | Caminata | Se calcula una ruta peatonal válida. |
| T12 | Automóvil | Se calcula una ruta vehicular válida. |
| T13 | Geometría | La ruta se dibuja correctamente. |
| T14 | Distancia | Se muestra la distancia devuelta por el proveedor. |
| T15 | Duración | Se muestra la duración estimada. |
| T16 | Instrucciones | Se muestran instrucciones en español. |
| T17 | Cambio de destino | Se puede calcular otra ruta. |
| T18 | Móvil | La interfaz funciona en smartphones. |
| T19 | Seguridad | La API Key no aparece en el frontend. |
| T20 | Publicación | La aplicación funciona mediante HTTPS. |

Las pruebas de rutas deben utilizar coordenadas reales verificadas y comprobar que los perfiles seleccionados correspondan al medio de transporte.

---

# 17. RESTRICCIONES Y CONSIDERACIONES IMPORTANTES

1. El proyecto debe funcionar sin servicios de pago obligatorios.
2. Los servicios gratuitos tienen cuotas y políticas de uso.
3. No se debe garantizar disponibilidad permanente de proveedores públicos.
4. La aplicación necesita conexión a Internet para consultar mapas y rutas.
5. El mapa debe conservar la atribución de OpenStreetMap.
6. No se deben inventar coordenadas.
7. No se deben mostrar rutas que el motor no haya calculado.
8. No se deben presentar tiempos de ruta como garantías.
9. Los caminos turísticos deben comprobarse antes de recomendar su uso.
10. No se debe confundir una ruta vehicular con una peatonal.
11. El GPS depende del dispositivo, permisos y calidad de señal.
12. La aplicación debe informar cuando no pueda calcular una ruta.

---

# 18. ENTREGABLES

La IA desarrolladora debe entregar:

1. Código fuente completo del frontend.
2. Código fuente completo del Cloudflare Worker.
3. Catálogo JSON de ocho atractivos.
4. Interfaz responsive.
5. Integración funcional de Leaflet.
6. Integración de openrouteservice.
7. Funcionalidades GPS, selección manual y búsqueda.
8. Sistema de cálculo de rutas para ambos perfiles.
9. Instrucciones paso a paso.
10. Archivo README.md.
11. Archivo .env.example.
12. Archivo .gitignore.
13. Instrucciones de instalación.
14. Instrucciones de ejecución local.
15. Instrucciones de despliegue.
16. Pruebas básicas y resultados.
17. Listado de limitaciones conocidas.

---

# 19. INSTRUCCIONES PARA LA IA DESARROLLADORA

Actúa como un ingeniero de software senior especializado en React, TypeScript, sistemas cartográficos, Leaflet, APIs de geolocalización y Cloudflare Workers.

Debes implementar el proyecto Rutas Tingo siguiendo este SPEC.

## Reglas de desarrollo

1. No te limites a generar ejemplos o pseudocódigo.
2. Implementa archivos funcionales y completos.
3. Respeta la arquitectura y tecnologías establecidas.
4. No introduzcas dependencias innecesarias.
5. No inventes coordenadas ni información turística.
6. No expongas claves de API.
7. No simules respuestas exitosas de rutas.
8. Maneja los errores de servicios externos.
9. Mantén TypeScript en modo estricto.
10. Utiliza componentes reutilizables.
11. Mantén separadas las responsabilidades.
12. Implementa primero el funcionamiento y después los detalles visuales.
13. No declares una fase terminada sin verificar sus criterios de aceptación.
14. No sustituyas funcionalidades solicitadas por botones decorativos o simulaciones.

## Orden obligatorio de trabajo

Trabaja en este orden:

1. Inspeccionar el entorno y repositorio existente, si lo hay.
2. Crear o adaptar la estructura del proyecto.
3. Implementar la Fase 1.
4. Verificar compilación.
5. Implementar la Fase 2.
6. Verificar mapa y catálogo.
7. Implementar la Fase 3.
8. Verificar los tres métodos de selección del origen.
9. Implementar la Fase 4.
10. Verificar rutas reales con openrouteservice.
11. Implementar la Fase 5.
12. Ejecutar pruebas.
13. Corregir errores.
14. Implementar la Fase 6 y documentar el despliegue.

Al terminar cada fase:

- Indicar archivos creados y modificados.
- Indicar funcionalidades implementadas.
- Ejecutar las pruebas correspondientes.
- Informar errores pendientes.
- No avanzar ocultando fallos de etapas anteriores.

## Criterio final

El proyecto se considera aprobado cuando un visitante puede entrar a Rutas Tingo, seleccionar uno de los atractivos turísticos con ubicación verificada, definir un origen mediante GPS, mapa o dirección, seleccionar caminata o automóvil, calcular una ruta real y consultar su recorrido e instrucciones dentro de la propia aplicación.

**Prioridad principal: funcionalidad real, bajo costo, seguridad y experiencia de usuario.**