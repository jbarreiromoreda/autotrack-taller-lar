-- ============================================================================
-- AutoTrack Taller · CS Automoción · Colegio Lar
-- Esquema SQL completo para Supabase (PostgreSQL + Storage + RLS)
-- Pega y ejecuta este script en el SQL Editor de tu proyecto Supabase.
-- ============================================================================

-- Extensión necesaria para gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Función auxiliar para actualizar automáticamente updated_at
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. Tabla: vehiculos
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.vehiculos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  marca text NOT NULL,
  modelo text NOT NULL,
  version text NOT NULL DEFAULT '',
  matricula text NOT NULL UNIQUE,
  vin text NOT NULL DEFAULT '',
  codigo_motor text NOT NULL DEFAULT '',
  anio integer,
  kilometraje integer NOT NULL DEFAULT 0,
  color text NOT NULL DEFAULT '',
  ubicacion text NOT NULL DEFAULT 'Sin asignar',
  estado text NOT NULL DEFAULT 'Operativo'
    CHECK (estado IN ('Operativo', 'En reparación', 'En espera de piezas', 'No arranca')),
  chequeo_liquidos text NOT NULL DEFAULT 'OK'
    CHECK (chequeo_liquidos IN ('OK', 'Revisar', 'Crítico')),
  chequeo_liquidos_nota text NOT NULL DEFAULT '',
  chequeo_bateria text NOT NULL DEFAULT 'OK'
    CHECK (chequeo_bateria IN ('OK', 'Baja', 'Sustituir')),
  chequeo_bateria_nota text NOT NULL DEFAULT '',
  chequeo_neumaticos text NOT NULL DEFAULT 'OK'
    CHECK (chequeo_neumaticos IN ('OK', 'Desgastados', 'Cambiar')),
  chequeo_neumaticos_nota text NOT NULL DEFAULT '',
  notas_generales text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_vehiculos_matricula ON public.vehiculos (matricula);
CREATE INDEX IF NOT EXISTS idx_vehiculos_estado ON public.vehiculos (estado);

DROP TRIGGER IF EXISTS trg_vehiculos_updated_at ON public.vehiculos;
CREATE TRIGGER trg_vehiculos_updated_at
  BEFORE UPDATE ON public.vehiculos
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. Tabla: averias
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.averias (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vehiculo_id uuid NOT NULL REFERENCES public.vehiculos(id) ON DELETE CASCADE,
  sintoma text NOT NULL,
  sistema text NOT NULL
    CHECK (sistema IN (
      'Motor',
      'Turbo y admisión',
      'Alimentación e inyección',
      'Escape y anticontaminación',
      'Refrigeración',
      'Electricidad y electrónica',
      'Encendido y precalentamiento',
      'Transmisión y embrague',
      'Frenos',
      'Suspensión y dirección',
      'Climatización',
      'Carrocería exterior / Iluminación',
      'Habitáculo / Interior'
    )),
  gravedad text NOT NULL DEFAULT 'Moderada'
    CHECK (gravedad IN ('Leve', 'Moderada', 'Grave')),
  estado text NOT NULL DEFAULT 'Abierta'
    CHECK (estado IN ('Abierta', 'Resuelta')),
  vista_mapa text NOT NULL DEFAULT 'exterior'
    CHECK (vista_mapa IN ('exterior', 'interior', 'ninguna')),
  zona_mapa text NOT NULL DEFAULT '',
  codigo_dtc text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_averias_vehiculo_id ON public.averias (vehiculo_id);
CREATE INDEX IF NOT EXISTS idx_averias_estado ON public.averias (estado);

DROP TRIGGER IF EXISTS trg_averias_updated_at ON public.averias;
CREATE TRIGGER trg_averias_updated_at
  BEFORE UPDATE ON public.averias
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Tabla: reparaciones
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.reparaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vehiculo_id uuid NOT NULL REFERENCES public.vehiculos(id) ON DELETE CASCADE,
  fecha date NOT NULL DEFAULT current_date,
  tarea text NOT NULL,
  piezas_sustituidas text NOT NULL DEFAULT '',
  estado text NOT NULL DEFAULT 'Pendiente'
    CHECK (estado IN ('Pendiente', 'En curso', 'Completado')),
  alumnos text NOT NULL DEFAULT '',
  observaciones text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reparaciones_vehiculo_id ON public.reparaciones (vehiculo_id);
CREATE INDEX IF NOT EXISTS idx_reparaciones_fecha ON public.reparaciones (fecha DESC);

DROP TRIGGER IF EXISTS trg_reparaciones_updated_at ON public.reparaciones;
CREATE TRIGGER trg_reparaciones_updated_at
  BEFORE UPDATE ON public.reparaciones
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Tabla: fotos
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.fotos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vehiculo_id uuid NOT NULL REFERENCES public.vehiculos(id) ON DELETE CASCADE,
  url text NOT NULL,
  storage_path text NOT NULL DEFAULT '',
  categoria text NOT NULL DEFAULT 'General'
    CHECK (categoria IN ('Antes', 'Después', 'Pieza dañada', 'Esquema / Diagnosis', 'General')),
  descripcion text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fotos_vehiculo_id ON public.fotos (vehiculo_id);

-- ----------------------------------------------------------------------------
-- 5. Storage: Bucket público para fotos del taller
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'vehiculos-fotos',
  'vehiculos-fotos',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 6. Seguridad (RLS)
-- ----------------------------------------------------------------------------
-- NOTA PARA EL AULA:
-- Las políticas siguientes permiten lectura y escritura abierta mediante la anon key
-- para agilizar el uso directo desde los móviles y tablets del taller sin login.
-- Si más adelante añades autenticación con Supabase Auth, sustituye "TO anon, authenticated"
-- por "TO authenticated" en todas las políticas de tablas y Storage.

ALTER TABLE public.vehiculos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.averias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reparaciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fotos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Acceso taller vehiculos" ON public.vehiculos;
CREATE POLICY "Acceso taller vehiculos"
  ON public.vehiculos
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Acceso taller averias" ON public.averias;
CREATE POLICY "Acceso taller averias"
  ON public.averias
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Acceso taller reparaciones" ON public.reparaciones;
CREATE POLICY "Acceso taller reparaciones"
  ON public.reparaciones
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Acceso taller fotos" ON public.fotos;
CREATE POLICY "Acceso taller fotos"
  ON public.fotos
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Políticas de Storage para el bucket vehiculos-fotos
DROP POLICY IF EXISTS "Lectura publica vehiculos-fotos" ON storage.objects;
CREATE POLICY "Lectura publica vehiculos-fotos"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'vehiculos-fotos');

DROP POLICY IF EXISTS "Subida taller vehiculos-fotos" ON storage.objects;
CREATE POLICY "Subida taller vehiculos-fotos"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'vehiculos-fotos');

DROP POLICY IF EXISTS "Borrado taller vehiculos-fotos" ON storage.objects;
CREATE POLICY "Borrado taller vehiculos-fotos"
  ON storage.objects
  FOR DELETE
  TO anon, authenticated
  USING (bucket_id = 'vehiculos-fotos');

-- ----------------------------------------------------------------------------
-- 7. Migración si ya creaste las tablas con versiones anteriores
-- ----------------------------------------------------------------------------
-- Si ya ejecutaste el script antiguo con los 6 sistemas previos, ejecuta esto
-- manualmente en el SQL Editor para actualizar el CHECK de public.averias:
--
-- ALTER TABLE public.averias DROP CONSTRAINT IF EXISTS averias_sistema_check;
-- UPDATE public.averias SET sistema = 'Electricidad y electrónica' WHERE sistema IN ('Electricidad', 'Diagnosis');
-- UPDATE public.averias SET sistema = 'Suspensión y dirección' WHERE sistema = 'Suspensión/Dirección';
-- UPDATE public.averias SET sistema = 'Carrocería exterior / Iluminación' WHERE sistema = 'Carrocería';
-- ALTER TABLE public.averias ADD CONSTRAINT averias_sistema_check CHECK (
--   sistema IN (
--     'Motor',
--     'Turbo y admisión',
--     'Alimentación e inyección',
--     'Escape y anticontaminación',
--     'Refrigeración',
--     'Electricidad y electrónica',
--     'Encendido y precalentamiento',
--     'Transmisión y embrague',
--     'Frenos',
--     'Suspensión y dirección',
--     'Climatización',
--     'Carrocería exterior / Iluminación',
--     'Habitáculo / Interior'
--   )
-- );
