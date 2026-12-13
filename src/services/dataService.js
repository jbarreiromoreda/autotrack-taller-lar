import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { normalizeSistema } from '../constants/workshop';
import {
  DEMO_AVERIAS,
  DEMO_FOTOS,
  DEMO_REPARACIONES,
  DEMO_VEHICULOS,
} from '../data/demoData';

const DEMO_STORAGE_KEY = 'autotrack_taller_demo_v1';
const STORAGE_BUCKET = 'vehiculos-fotos';
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

let memoryStoreFallback = null;

function createInitialStore() {
  return {
    vehiculos: structuredClone(DEMO_VEHICULOS),
    averias: structuredClone(DEMO_AVERIAS),
    reparaciones: structuredClone(DEMO_REPARACIONES),
    fotos: structuredClone(DEMO_FOTOS),
  };
}

function normalizeStore(parsed) {
  return {
    vehiculos: Array.isArray(parsed?.vehiculos) ? parsed.vehiculos : [],
    averias: Array.isArray(parsed?.averias)
      ? parsed.averias.map((a) => ({
          ...a,
          sistema: normalizeSistema(a.sistema),
        }))
      : [],
    reparaciones: Array.isArray(parsed?.reparaciones) ? parsed.reparaciones : [],
    fotos: Array.isArray(parsed?.fotos) ? parsed.fotos : [],
  };
}

function loadDemoStore() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) {
      const initial = memoryStoreFallback || createInitialStore();
      memoryStoreFallback = initial;
      saveDemoStore(initial);
      return initial;
    }
    const normalized = normalizeStore(JSON.parse(raw));
    memoryStoreFallback = normalized;
    return normalized;
  } catch {
    if (!memoryStoreFallback) {
      memoryStoreFallback = createInitialStore();
    }
    return memoryStoreFallback;
  }
}

function saveDemoStore(store) {
  memoryStoreFallback = store;
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    if (err && err.name === 'QuotaExceededError') {
      throw new Error(
        'Almacenamiento local lleno en Modo Demo. Elimina alguna foto antigua o conecta Supabase para subir más imágenes.'
      );
    }
    // En navegación privada estricta puede fallar localStorage; mantenemos respaldo en memoria.
  }
}

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function isValidUuid(value) {
  return UUID_REGEX.test(String(value || '').trim());
}

export function isDemoVehicleId(id) {
  const cleanId = String(id || '').trim().toLowerCase();
  return DEMO_VEHICULOS.some((v) => v.id.toLowerCase() === cleanId);
}

export function isDemoMode() {
  return !isSupabaseConfigured;
}

export function resetDemoData() {
  const fresh = createInitialStore();
  saveDemoStore(fresh);
  return fresh;
}

export function exportDemoDataJson() {
  const store = loadDemoStore();
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      ...store,
    },
    null,
    2
  );
}

export function importDemoDataJson(jsonString) {
  const parsed = JSON.parse(jsonString);
  if (!parsed || !Array.isArray(parsed.vehiculos)) {
    throw new Error('El archivo no contiene una copia válida de AutoTrack Taller.');
  }
  const normalized = normalizeStore(parsed);
  saveDemoStore(normalized);
  return normalized;
}

// ============================================================================
// VEHÍCULOS
// ============================================================================

export async function getVehiculos() {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    return [...store.vehiculos].sort((a, b) =>
      String(b.updated_at).localeCompare(String(a.updated_at))
    );
  }

  const { data, error } = await supabase
    .from('vehiculos')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getVehiculoById(id) {
  const cleanId = decodeURIComponent(String(id || '')).trim();
  if (!cleanId) return null;

  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    return (
      store.vehiculos.find(
        (v) => v.id === cleanId || v.id.toLowerCase() === cleanId.toLowerCase()
      ) || null
    );
  }

  // Evita error PostgreSQL 22P02 si se escanea un QR de Modo Demo (ej. "veh-001") con Supabase activo
  if (!isValidUuid(cleanId)) {
    return null;
  }

  const { data, error } = await supabase
    .from('vehiculos')
    .select('*')
    .eq('id', cleanId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function createVehiculo(payload, options = {}) {
  const now = new Date().toISOString();
  const forcedId = options.forcedId ? String(options.forcedId).trim() : '';
  const normalized = {
    marca: String(payload.marca || '').trim(),
    modelo: String(payload.modelo || '').trim(),
    version: String(payload.version || '').trim(),
    matricula: String(payload.matricula || '').trim().toUpperCase(),
    vin: String(payload.vin || '').trim().toUpperCase(),
    codigo_motor: String(payload.codigo_motor || '').trim().toUpperCase(),
    anio: payload.anio ? Number(payload.anio) : null,
    kilometraje: payload.kilometraje ? Number(payload.kilometraje) : 0,
    color: String(payload.color || '').trim(),
    ubicacion: String(payload.ubicacion || 'Sin asignar').trim(),
    estado: payload.estado || 'Operativo',
    chequeo_liquidos: payload.chequeo_liquidos || 'OK',
    chequeo_liquidos_nota: String(payload.chequeo_liquidos_nota || '').trim(),
    chequeo_bateria: payload.chequeo_bateria || 'OK',
    chequeo_bateria_nota: String(payload.chequeo_bateria_nota || '').trim(),
    chequeo_neumaticos: payload.chequeo_neumaticos || 'OK',
    chequeo_neumaticos_nota: String(payload.chequeo_neumaticos_nota || '').trim(),
    notas_generales: String(payload.notas_generales || '').trim(),
  };

  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    if (forcedId) {
      const existingById = store.vehiculos.find(
        (v) => v.id.toLowerCase() === forcedId.toLowerCase()
      );
      if (existingById) return existingById;
    }

    const duplicate = store.vehiculos.some(
      (v) => v.matricula.toUpperCase() === normalized.matricula
    );
    if (duplicate) {
      throw new Error(`Ya existe un vehículo con la matrícula ${normalized.matricula}.`);
    }
    const created = {
      id: forcedId || generateId('veh'),
      ...normalized,
      created_at: now,
      updated_at: now,
    };
    store.vehiculos.unshift(created);
    saveDemoStore(store);
    return created;
  }

  const insertRow =
    forcedId && isValidUuid(forcedId) ? { id: forcedId, ...normalized } : normalized;

  const { data, error } = await supabase
    .from('vehiculos')
    .insert([insertRow])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function importVehicleFromQr(id, vehiclePayload) {
  if (isSupabaseConfigured || !id || !vehiclePayload) return null;
  const cleanId = decodeURIComponent(String(id)).trim();
  const store = loadDemoStore();

  const existingById = store.vehiculos.find(
    (v) => v.id.toLowerCase() === cleanId.toLowerCase()
  );
  if (existingById) return existingById;

  const now = new Date().toISOString();
  const imported = {
    id: cleanId,
    marca: String(vehiclePayload.marca || '').trim(),
    modelo: String(vehiclePayload.modelo || '').trim(),
    version: String(vehiclePayload.version || '').trim(),
    matricula: String(vehiclePayload.matricula || '').trim().toUpperCase(),
    vin: String(vehiclePayload.vin || '').trim().toUpperCase(),
    codigo_motor: String(vehiclePayload.codigo_motor || '').trim().toUpperCase(),
    anio: vehiclePayload.anio ? Number(vehiclePayload.anio) : null,
    kilometraje: vehiclePayload.kilometraje ? Number(vehiclePayload.kilometraje) : 0,
    color: String(vehiclePayload.color || '').trim(),
    ubicacion: String(vehiclePayload.ubicacion || 'Sin asignar').trim(),
    estado: vehiclePayload.estado || 'Operativo',
    chequeo_liquidos: 'OK',
    chequeo_liquidos_nota: '',
    chequeo_bateria: 'OK',
    chequeo_bateria_nota: '',
    chequeo_neumaticos: 'OK',
    chequeo_neumaticos_nota: '',
    notas_generales: 'Importado automáticamente al escanear etiqueta QR en Modo Demo.',
    created_at: now,
    updated_at: now,
  };

  store.vehiculos.unshift(imported);
  saveDemoStore(store);
  return imported;
}

export async function updateVehiculo(id, updates) {
  const now = new Date().toISOString();
  const cleaned = { ...updates };
  if (typeof cleaned.matricula === 'string') {
    cleaned.matricula = cleaned.matricula.trim().toUpperCase();
  }
  if (typeof cleaned.vin === 'string') {
    cleaned.vin = cleaned.vin.trim().toUpperCase();
  }
  if (typeof cleaned.codigo_motor === 'string') {
    cleaned.codigo_motor = cleaned.codigo_motor.trim().toUpperCase();
  }
  if ('anio' in cleaned) {
    cleaned.anio = cleaned.anio ? Number(cleaned.anio) : null;
  }
  if ('kilometraje' in cleaned) {
    cleaned.kilometraje = cleaned.kilometraje ? Number(cleaned.kilometraje) : 0;
  }

  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    const index = store.vehiculos.findIndex((v) => v.id === id);
    if (index === -1) throw new Error('Vehículo no encontrado.');
    const updated = {
      ...store.vehiculos[index],
      ...cleaned,
      updated_at: now,
    };
    store.vehiculos[index] = updated;
    saveDemoStore(store);
    return updated;
  }

  const { data, error } = await supabase
    .from('vehiculos')
    .update(cleaned)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteVehiculo(id) {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    store.vehiculos = store.vehiculos.filter((v) => v.id !== id);
    store.averias = store.averias.filter((a) => a.vehiculo_id !== id);
    store.reparaciones = store.reparaciones.filter((r) => r.vehiculo_id !== id);
    store.fotos = store.fotos.filter((f) => f.vehiculo_id !== id);
    saveDemoStore(store);
    return true;
  }

  const { data: fotos } = await supabase
    .from('fotos')
    .select('storage_path')
    .eq('vehiculo_id', id);

  const paths = (fotos || []).map((f) => f.storage_path).filter(Boolean);
  if (paths.length > 0) {
    await supabase.storage.from(STORAGE_BUCKET).remove(paths);
  }

  const { error } = await supabase.from('vehiculos').delete().eq('id', id);
  if (error) throw error;
  return true;
}

// ============================================================================
// AVERÍAS Y DAÑOS
// ============================================================================

export async function getAllAverias() {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    return [...store.averias];
  }

  const { data, error } = await supabase
    .from('averias')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []).map((a) => ({ ...a, sistema: normalizeSistema(a.sistema) }));
}

export async function getAverias(vehiculoId) {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    return store.averias
      .filter((a) => a.vehiculo_id === vehiculoId)
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  }

  const { data, error } = await supabase
    .from('averias')
    .select('*')
    .eq('vehiculo_id', vehiculoId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []).map((a) => ({ ...a, sistema: normalizeSistema(a.sistema) }));
}

export async function createAveria(payload) {
  const now = new Date().toISOString();
  const normalized = {
    vehiculo_id: payload.vehiculo_id,
    sintoma: String(payload.sintoma || '').trim(),
    sistema: normalizeSistema(payload.sistema || 'Motor'),
    gravedad: payload.gravedad || 'Moderada',
    estado: payload.estado || 'Abierta',
    vista_mapa: payload.vista_mapa || 'ninguna',
    zona_mapa: String(payload.zona_mapa || '').trim(),
    codigo_dtc: String(payload.codigo_dtc || '').trim().toUpperCase(),
  };

  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    const created = {
      id: generateId('av'),
      ...normalized,
      created_at: now,
      updated_at: now,
    };
    store.averias.unshift(created);
    saveDemoStore(store);
    return created;
  }

  const { data, error } = await supabase
    .from('averias')
    .insert([normalized])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateAveria(id, updates) {
  const now = new Date().toISOString();
  const cleaned = { ...updates };
  if (cleaned.sistema) {
    cleaned.sistema = normalizeSistema(cleaned.sistema);
  }

  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    const index = store.averias.findIndex((a) => a.id === id);
    if (index === -1) throw new Error('Avería no encontrada.');
    const updated = {
      ...store.averias[index],
      ...cleaned,
      updated_at: now,
    };
    store.averias[index] = updated;
    saveDemoStore(store);
    return updated;
  }

  const { data, error } = await supabase
    .from('averias')
    .update(cleaned)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteAveria(id) {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    store.averias = store.averias.filter((a) => a.id !== id);
    saveDemoStore(store);
    return true;
  }

  const { error } = await supabase.from('averias').delete().eq('id', id);
  if (error) throw error;
  return true;
}

// ============================================================================
// REPARACIONES E INTERVENCIONES
// ============================================================================

export async function getReparaciones(vehiculoId) {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    return store.reparaciones
      .filter((r) => r.vehiculo_id === vehiculoId)
      .sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
  }

  const { data, error } = await supabase
    .from('reparaciones')
    .select('*')
    .eq('vehiculo_id', vehiculoId)
    .order('fecha', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function createReparacion(payload) {
  const now = new Date().toISOString();
  const normalized = {
    vehiculo_id: payload.vehiculo_id,
    fecha: payload.fecha || now.slice(0, 10),
    tarea: String(payload.tarea || '').trim(),
    piezas_sustituidas: String(payload.piezas_sustituidas || '').trim(),
    estado: payload.estado || 'Pendiente',
    alumnos: String(payload.alumnos || '').trim(),
    observaciones: String(payload.observaciones || '').trim(),
  };

  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    const created = {
      id: generateId('rep'),
      ...normalized,
      created_at: now,
      updated_at: now,
    };
    store.reparaciones.unshift(created);
    saveDemoStore(store);
    return created;
  }

  const { data, error } = await supabase
    .from('reparaciones')
    .insert([normalized])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateReparacion(id, updates) {
  const now = new Date().toISOString();
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    const index = store.reparaciones.findIndex((r) => r.id === id);
    if (index === -1) throw new Error('Intervención no encontrada.');
    const updated = {
      ...store.reparaciones[index],
      ...updates,
      updated_at: now,
    };
    store.reparaciones[index] = updated;
    saveDemoStore(store);
    return updated;
  }

  const { data, error } = await supabase
    .from('reparaciones')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteReparacion(id) {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    store.reparaciones = store.reparaciones.filter((r) => r.id !== id);
    saveDemoStore(store);
    return true;
  }

  const { error } = await supabase.from('reparaciones').delete().eq('id', id);
  if (error) throw error;
  return true;
}

// ============================================================================
// GALERÍA DE FOTOS
// ============================================================================

export async function getFotos(vehiculoId) {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    return store.fotos
      .filter((f) => f.vehiculo_id === vehiculoId)
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  }

  const { data, error } = await supabase
    .from('fotos')
    .select('*')
    .eq('vehiculo_id', vehiculoId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function uploadFoto({ vehiculoId, categoria, descripcion, dataUrl, blob, filename }) {
  const now = new Date().toISOString();
  const normalizedMeta = {
    vehiculo_id: vehiculoId,
    categoria: categoria || 'General',
    descripcion: String(descripcion || '').trim(),
  };

  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    const created = {
      id: generateId('fot'),
      ...normalizedMeta,
      url: dataUrl,
      storage_path: '',
      created_at: now,
    };
    store.fotos.unshift(created);
    saveDemoStore(store);
    return created;
  }

  const storagePath = `${vehiculoId}/${Date.now()}-${filename}`;
  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(storagePath, blob, {
      contentType: blob.type || 'image/jpeg',
      upsert: false,
    });

  if (uploadError) throw uploadError;

  const { data: publicData } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(storagePath);

  const { data, error: insertError } = await supabase
    .from('fotos')
    .insert([
      {
        ...normalizedMeta,
        url: publicData.publicUrl,
        storage_path: storagePath,
      },
    ])
    .select()
    .single();

  if (insertError) throw insertError;
  return data;
}

export async function deleteFoto(foto) {
  if (!isSupabaseConfigured) {
    const store = loadDemoStore();
    store.fotos = store.fotos.filter((f) => f.id !== foto.id);
    saveDemoStore(store);
    return true;
  }

  if (foto.storage_path) {
    await supabase.storage.from(STORAGE_BUCKET).remove([foto.storage_path]);
  }

  const { error } = await supabase.from('fotos').delete().eq('id', foto.id);
  if (error) throw error;
  return true;
}
