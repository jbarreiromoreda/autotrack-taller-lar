export const ESTADOS_VEHICULO = [
  'Operativo',
  'En reparación',
  'En espera de piezas',
  'No arranca',
];

export const ESTADO_VEHICULO_META = {
  Operativo: {
    label: 'Operativo',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    dotClass: 'bg-emerald-400',
    cardBorderClass: 'border-emerald-500/30',
    kpiAccent: 'text-emerald-400',
  },
  'En reparación': {
    label: 'En reparación',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    dotClass: 'bg-amber-400',
    cardBorderClass: 'border-amber-500/30',
    kpiAccent: 'text-amber-400',
  },
  'En espera de piezas': {
    label: 'En espera de piezas',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
    dotClass: 'bg-sky-400',
    cardBorderClass: 'border-sky-500/30',
    kpiAccent: 'text-sky-400',
  },
  'No arranca': {
    label: 'No arranca',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    dotClass: 'bg-rose-400',
    cardBorderClass: 'border-rose-500/30',
    kpiAccent: 'text-rose-400',
  },
};

export const SISTEMAS_AVERIA_DETALLE = [
  {
    id: 'Motor',
    descripcion: 'Bloque, culata, distribución, lubricación',
    defaultView: 'exterior',
    defaultZones: ['capo_motor'],
  },
  {
    id: 'Turbo y admisión',
    descripcion: 'Turbo, intercooler, colector, caudalímetro',
    defaultView: 'exterior',
    defaultZones: ['capo_motor', 'paragolpes_delantero'],
  },
  {
    id: 'Alimentación e inyección',
    descripcion: 'Inyectores, bomba, rampa, filtro',
    defaultView: 'exterior',
    defaultZones: ['capo_motor', 'paragolpes_trasero'],
  },
  {
    id: 'Escape y anticontaminación',
    descripcion: 'EGR, FAP, catalizador, sonda lambda',
    defaultView: 'exterior',
    defaultZones: ['paragolpes_trasero', 'capo_motor'],
  },
  {
    id: 'Refrigeración',
    descripcion: 'Radiador, bomba de agua, termostato, electroventilador',
    defaultView: 'exterior',
    defaultZones: ['paragolpes_delantero', 'capo_motor'],
  },
  {
    id: 'Electricidad y electrónica',
    descripcion: 'Batería, alternador, arranque, cableado, fusibles, ECU',
    defaultView: 'interior',
    defaultZones: ['cuadro_instrumentos', 'consola_central', 'maletero_bateria'],
  },
  {
    id: 'Encendido y precalentamiento',
    descripcion: 'Bujías, calentadores, bobinas',
    defaultView: 'exterior',
    defaultZones: ['capo_motor'],
  },
  {
    id: 'Transmisión y embrague',
    descripcion: 'Embrague, caja de cambios, palieres, bimasa',
    defaultView: 'interior',
    defaultZones: ['palanca_freno_mano'],
  },
  {
    id: 'Frenos',
    descripcion: 'Discos, pastillas, pinzas, ABS/ESP, líquido',
    defaultView: 'exterior',
    defaultZones: [
      'rueda_freno_del_izq',
      'rueda_freno_del_der',
      'rueda_freno_tras_izq',
      'rueda_freno_tras_der',
    ],
  },
  {
    id: 'Suspensión y dirección',
    descripcion: 'Amortiguadores, muelles, rótulas, cremallera',
    defaultView: 'exterior',
    defaultZones: [
      'rueda_freno_del_izq',
      'rueda_freno_del_der',
      'aleta_del_izq',
      'aleta_del_der',
    ],
  },
  {
    id: 'Climatización',
    descripcion: 'Compresor, condensador, gas',
    defaultView: 'interior',
    defaultZones: ['consola_central', 'salpicadero_acompanante'],
  },
  {
    id: 'Carrocería exterior / Iluminación',
    descripcion: 'Chapa, paragolpes, faros, lunas, retrovisores',
    defaultView: 'exterior',
    defaultZones: [
      'paragolpes_delantero',
      'aleta_del_izq',
      'aleta_del_der',
      'puerta_del_izq',
      'puerta_del_der',
      'parabrisas',
      'techo',
      'porton_trasero',
      'paragolpes_trasero',
    ],
  },
  {
    id: 'Habitáculo / Interior',
    descripcion: 'Salpicadero, cuadro, asientos, elevalunas, OBD-II',
    defaultView: 'interior',
    defaultZones: [
      'cuadro_instrumentos',
      'volante_direccion',
      'consola_central',
      'salpicadero_acompanante',
      'asiento_conductor',
      'asiento_acompanante',
      'banqueta_trasera',
      'maletero_bateria',
    ],
  },
];

export const SISTEMAS_AVERIA = SISTEMAS_AVERIA_DETALLE.map((s) => s.id);

const LEGACY_SYSTEM_MAP = {
  Electricidad: 'Electricidad y electrónica',
  'Suspensión/Dirección': 'Suspensión y dirección',
  Carrocería: 'Carrocería exterior / Iluminación',
  Diagnosis: 'Electricidad y electrónica',
};

export function normalizeSistema(sistema) {
  if (!sistema) return 'Motor';
  if (SISTEMAS_AVERIA.includes(sistema)) return sistema;
  return LEGACY_SYSTEM_MAP[sistema] || 'Motor';
}

export const ZONE_DEFAULT_SYSTEMS = {
  paragolpes_delantero: 'Carrocería exterior / Iluminación',
  capo_motor: 'Motor',
  parabrisas: 'Carrocería exterior / Iluminación',
  aleta_del_izq: 'Carrocería exterior / Iluminación',
  aleta_del_der: 'Carrocería exterior / Iluminación',
  rueda_freno_del_izq: 'Frenos',
  rueda_freno_del_der: 'Frenos',
  puerta_del_izq: 'Carrocería exterior / Iluminación',
  puerta_del_der: 'Carrocería exterior / Iluminación',
  techo: 'Carrocería exterior / Iluminación',
  rueda_freno_tras_izq: 'Frenos',
  rueda_freno_tras_der: 'Frenos',
  porton_trasero: 'Carrocería exterior / Iluminación',
  paragolpes_trasero: 'Carrocería exterior / Iluminación',
  cuadro_instrumentos: 'Habitáculo / Interior',
  volante_direccion: 'Suspensión y dirección',
  consola_central: 'Habitáculo / Interior',
  salpicadero_acompanante: 'Habitáculo / Interior',
  asiento_conductor: 'Habitáculo / Interior',
  asiento_acompanante: 'Habitáculo / Interior',
  palanca_freno_mano: 'Transmisión y embrague',
  banqueta_trasera: 'Habitáculo / Interior',
  maletero_bateria: 'Electricidad y electrónica',
};

export const GRAVEDADES = ['Leve', 'Moderada', 'Grave'];

export const GRAVEDAD_META = {
  Leve: {
    label: 'Leve',
    priority: 1,
    hex: '#facc15',
    fillClass: 'fill-yellow-400/35 stroke-yellow-400',
    badgeClass: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/40',
    dotClass: 'bg-yellow-400',
  },
  Moderada: {
    label: 'Moderada',
    priority: 2,
    hex: '#f97316',
    fillClass: 'fill-orange-500/35 stroke-orange-400',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
    dotClass: 'bg-orange-400',
  },
  Grave: {
    label: 'Grave',
    priority: 3,
    hex: '#ef4444',
    fillClass: 'fill-rose-500/40 stroke-rose-400',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    dotClass: 'bg-rose-500',
  },
};

export const ESTADOS_AVERIA = ['Abierta', 'Resuelta'];

export const ESTADOS_REPARACION = ['Pendiente', 'En curso', 'Completado'];

export const ESTADO_REPARACION_META = {
  Pendiente: {
    badgeClass: 'bg-slate-700/70 text-slate-200 border-slate-600',
    dotClass: 'bg-slate-400',
  },
  'En curso': {
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    dotClass: 'bg-amber-400',
  },
  Completado: {
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    dotClass: 'bg-emerald-400',
  },
};

export const CATEGORIAS_FOTO = [
  'Antes',
  'Después',
  'Pieza dañada',
  'Esquema / Diagnosis',
  'General',
];

export const UBICACIONES_SUGERIDAS = [
  'Elevador 1 (2 columnas)',
  'Elevador 2 (Tijera)',
  'Elevador 3',
  'Foso',
  'Puesto Diagnosis',
  'Zona Carrocería',
  'Banco Eléctrico',
  'Patio Exterior',
];

export const OPCIONES_CHEQUEO = {
  liquidos: [
    { value: 'OK', label: 'OK', tone: 'emerald' },
    { value: 'Revisar', label: 'Revisar', tone: 'amber' },
    { value: 'Crítico', label: 'Crítico', tone: 'rose' },
  ],
  bateria: [
    { value: 'OK', label: 'OK', tone: 'emerald' },
    { value: 'Baja', label: 'Baja', tone: 'amber' },
    { value: 'Sustituir', label: 'Sustituir', tone: 'rose' },
  ],
  neumaticos: [
    { value: 'OK', label: 'OK', tone: 'emerald' },
    { value: 'Desgastados', label: 'Desgastados', tone: 'amber' },
    { value: 'Cambiar', label: 'Cambiar', tone: 'rose' },
  ],
};

export const EXTERIOR_ZONES = [
  { id: 'paragolpes_delantero', label: 'Paragolpes y frontal delantero', shortLabel: 'Frontal' },
  { id: 'capo_motor', label: 'Capó y vano motor', shortLabel: 'Motor / Capó' },
  { id: 'parabrisas', label: 'Parabrisas delantero', shortLabel: 'Parabrisas' },
  { id: 'aleta_del_izq', label: 'Aleta delantera izquierda', shortLabel: 'Aleta DI' },
  { id: 'aleta_del_der', label: 'Aleta delantera derecha', shortLabel: 'Aleta DD' },
  { id: 'rueda_freno_del_izq', label: 'Rueda / freno del. izq.', shortLabel: 'Rueda DI' },
  { id: 'rueda_freno_del_der', label: 'Rueda / freno del. der.', shortLabel: 'Rueda DD' },
  { id: 'puerta_del_izq', label: 'Puerta y lateral izq.', shortLabel: 'Lateral I' },
  { id: 'puerta_del_der', label: 'Puerta y lateral der.', shortLabel: 'Lateral D' },
  { id: 'techo', label: 'Techo y pilares', shortLabel: 'Techo' },
  { id: 'rueda_freno_tras_izq', label: 'Rueda / freno tras. izq.', shortLabel: 'Rueda TI' },
  { id: 'rueda_freno_tras_der', label: 'Rueda / freno tras. der.', shortLabel: 'Rueda TD' },
  { id: 'porton_trasero', label: 'Portón y luneta trasera', shortLabel: 'Portón' },
  { id: 'paragolpes_trasero', label: 'Paragolpes trasero y escape', shortLabel: 'Trasera' },
];

export const INTERIOR_ZONES = [
  { id: 'cuadro_instrumentos', label: 'Cuadro de instrumentos y testigos', shortLabel: 'Cuadro' },
  { id: 'volante_direccion', label: 'Volante, airbag y columna dirección', shortLabel: 'Volante' },
  { id: 'consola_central', label: 'Consola central, clima y OBD-II', shortLabel: 'Consola / OBD' },
  { id: 'salpicadero_acompanante', label: 'Salpicadero lado acompañante', shortLabel: 'Guantera' },
  { id: 'asiento_conductor', label: 'Asiento conductor y cinturón', shortLabel: 'Asiento Cond.' },
  { id: 'asiento_acompanante', label: 'Asiento acompañante y cinturón', shortLabel: 'Asiento Acomp.' },
  { id: 'palanca_freno_mano', label: 'Túnel central, cambio y freno mano', shortLabel: 'Cambio / Freno' },
  { id: 'banqueta_trasera', label: 'Plazas traseras y anclajes', shortLabel: 'Plazas Tras.' },
  { id: 'maletero_bateria', label: 'Maletero, módulo fusibles / batería', shortLabel: 'Maletero' },
];

export function getZoneLabel(vista, zonaId) {
  if (!zonaId) return 'Sin zona asignada';
  const pool = vista === 'interior' ? INTERIOR_ZONES : EXTERIOR_ZONES;
  const found = pool.find((z) => z.id === zonaId);
  if (found) return found.label;
  const fallback = [...EXTERIOR_ZONES, ...INTERIOR_ZONES].find((z) => z.id === zonaId);
  return fallback ? fallback.label : zonaId;
}
