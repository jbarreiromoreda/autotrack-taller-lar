function bytesToBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(base64Url) {
  let base64 = String(base64Url || '').replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4 !== 0) {
    base64 += '=';
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeVehicleSharePayload(vehicle) {
  if (!vehicle) return '';
  const compact = {
    ma: vehicle.marca || '',
    mo: vehicle.modelo || '',
    ve: vehicle.version || '',
    mt: vehicle.matricula || '',
    vn: vehicle.vin || '',
    cm: vehicle.codigo_motor || '',
    an: vehicle.anio || null,
    km: vehicle.kilometraje ?? 0,
    co: vehicle.color || '',
    ub: vehicle.ubicacion || 'Sin asignar',
    es: vehicle.estado || 'Operativo',
  };

  try {
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    return bytesToBase64Url(bytes);
  } catch {
    return '';
  }
}

export function decodeVehicleSharePayload(encoded) {
  if (!encoded) return null;
  try {
    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || !parsed.ma || !parsed.mo) {
      return null;
    }
    return {
      marca: String(parsed.ma || ''),
      modelo: String(parsed.mo || ''),
      version: String(parsed.ve || ''),
      matricula: String(parsed.mt || ''),
      vin: String(parsed.vn || ''),
      codigo_motor: String(parsed.cm || ''),
      anio: parsed.an ?? null,
      kilometraje: parsed.km ?? 0,
      color: String(parsed.co || ''),
      ubicacion: String(parsed.ub || 'Sin asignar'),
      estado: String(parsed.es || 'Operativo'),
    };
  } catch {
    return null;
  }
}
