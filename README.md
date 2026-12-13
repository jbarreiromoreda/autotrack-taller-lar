# AutoTrack Taller · CS Automoción · Colegio Lar

Aplicación web responsive para la gestión, control y trazabilidad de los vehículos de prácticas del **Ciclo Formativo de Grado Superior en Automoción (Colegio Lar)**. Diseñada con estética de taller en modo oscuro y botones grandes táctiles para manejarla cómodamente desde el móvil o tablet con guantes junto al elevador.

## Funcionalidades principales

- **Panel general de vehículos (`/`):**
  - Vista en **Tarjetas** y **Lista**.
  - Buscador instantáneo por matrícula, marca, modelo, estado, VIN, código de motor o ubicación.
  - Filtros rápidos y KPIs clicables por estado: `Operativo`, `En reparación`, `En espera de piezas`, `No arranca`.
- **Selector inteligente de alta y edición de vehículos:**
  - Autocompletado en cascada por marca, modelo, motorización habitual (`1.9 TDI`, `2.0 TDI`, `1.6 HDi`, `1.5 dCi`, `1.4 TSI`, `1.0 EcoBoost`, etc.) y códigos de motor (`BXE`, `DDYA`, `CRLB`, `K9K`, `DV6TED4`, etc.), manteniendo en todo momento la escritura libre manual.
- **Generador de código QR por vehículo (`/vehiculo/:id`):**
  - Ruta única por vehículo lista para abrir directamente al escanear desde el móvil.
  - Tarjeta imprimible optimizada para salpicadero con matrícula, modelo, bastidor, código de motor, ubicación y QR.
  - En **Modo Demo**, el QR embebe los datos básicos del vehículo (`?d=...`) para que otro teléfono móvil pueda importarlo automáticamente al escanearlo; en **Modo Supabase**, la URL se sincroniza en tiempo real con la base de datos.
  - Descarga en SVG y copia rápida del enlace.
- **Ficha técnica e identificación editable:**
  - Marca, modelo, versión, matrícula, bastidor (VIN), código de motor, año, kilometraje, color y ubicación en el taller (elevador/puesto).
  - Chequeo rápido táctil de **líquidos**, **batería** y **neumáticos** con notas y notas generales.
- **Gestión completa de averías, sugerencias DTC y mapa interactivo:**
  - 13 sistemas de automoción completos (`Motor`, `Turbo y admisión`, `Alimentación e inyección`, `Escape y anticontaminación`, `Refrigeración`, `Electricidad y electrónica`, `Encendido y precalentamiento`, `Transmisión y embrague`, `Frenos`, `Suspensión y dirección`, `Climatización`, `Carrocería exterior / Iluminación`, `Habitáculo / Interior`).
  - Sugerencia automática de sistema en vivo al escribir el síntoma, síntomas frecuentes y códigos DTC habituales clicables.
  - Esquema interactivo **Exterior** (14 zonas) e **Interior** (9 zonas) con indicadores de color según gravedad.
- **Historial de reparaciones (Trazabilidad):**
  - Línea cronológica con fecha, tarea realizada, piezas sustituidas, estado (`Pendiente`, `En curso`, `Completado`), alumnado responsable y observaciones técnicas.
- **Galería de fotos:**
  - Captura directa con cámara móvil (`capture="environment"`) o subida desde galería, compresión automática en cliente y categorías (`Antes`, `Después`, `Pieza dañada`, `Esquema / Diagnosis`, `General`).

---

## Arranque rápido en Modo Demo (sin configurar base de datos)

La aplicación incluye **5 vehículos realistas**, averías, intervenciones y capturas técnicas de ejemplo precargadas en `localStorage` para funcionar desde el primer segundo. También puedes exportar/importar copias en JSON desde el botón superior **Modo Demo (Local)**.

Requisitos: **Node.js 18+** (recomendado Node.js LTS).

```bash
npm install
npm run dev
```

### Escaneo QR con móviles en la red local del taller

El servidor Vite se inicia con `host: true` en el puerto `5173`.
Para que los teléfonos del taller puedan abrir la URL del código QR en red local, accede desde el ordenador usando su IP local (por ejemplo `http://192.168.1.50:5173`) antes de imprimir las etiquetas QR, o despliega la aplicación en un dominio HTTPS (Vercel, Netlify, Cloudflare Pages).

---

## Conexión con Supabase (producción / multi-dispositivo)

1. Crea un proyecto gratuito en [Supabase](https://supabase.com/).
2. Abre el **SQL Editor** de tu proyecto, pega el contenido de [`supabase/schema.sql`](supabase/schema.sql) y ejecútalo.
   - Se crearán las tablas `vehiculos`, `averias`, `reparaciones` y `fotos`, sus índices, triggers `updated_at`, políticas RLS y el bucket público `vehiculos-fotos`.
3. En **Project Settings → API**, copia la **Project URL** y la clave pública **anon public**.
4. Crea un archivo `.env` en la raíz del proyecto a partir de `.env.example`:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anon-publica
```

5. Reinicia `npm run dev` (o vuelve a compilar con `npm run build`). El indicador superior cambiará automáticamente de **Modo Demo (Local)** a **Supabase Conectado**.
