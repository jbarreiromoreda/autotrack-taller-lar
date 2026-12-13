import { SISTEMAS_AVERIA_DETALLE } from '../constants/workshop';

export const FAULT_SUGGESTIONS_BY_SYSTEM = {
  Motor: {
    keywords: [
      'motor',
      'no arranca',
      'culata',
      'distribucion',
      'correa',
      'cadena',
      'aceite',
      'lubricacion',
      'presion aceite',
      'compresion',
      'ralenti',
      'golpeteo',
      'ckp',
      'cmp',
      'cigueñal',
      'arbol de levas',
      'perdida de potencia',
    ],
    sintomas: [
      'Motor gira pero no arranca; revisar sincronización CKP/CMP',
      'Ralentí inestable y pérdida de compresión en cilindro',
      'Fuga de aceite por junta de tapa de balancines o cárter',
      'Ruido metálico en distribución o tensor hidráulico',
    ],
    dtcs: [
      { code: 'P0335', label: 'Sensor posición cigüeñal (CKP)' },
      { code: 'P0016', label: 'Correlación cigüeñal / árbol de levas' },
      { code: 'P0524', label: 'Presión de aceite de motor baja' },
      { code: 'P0011', label: 'Avance distribución variable excesivo' },
    ],
  },
  'Turbo y admisión': {
    keywords: [
      'turbo',
      'admision',
      'perdida de potencia',
      'potencia',
      'silbido',
      'soplado',
      'intercooler',
      'manguito',
      'caudalimetro',
      'maf',
      'map',
      'geometria',
      'mariposa',
      'modo emergencia',
      'limp mode',
    ],
    sintomas: [
      'Pérdida de potencia y entrada en modo emergencia bajo carga',
      'Silbido agudo al acelerar por fuga en manguito de intercooler',
      'Lectura errónea de caudalímetro (MAF) y respuesta lenta',
      'Geometría variable del turbo atascada por carbonilla',
    ],
    dtcs: [
      { code: 'P0299', label: 'Baja presión de sobrealimentación (turbo)' },
      { code: 'P0234', label: 'Sobrepresión en turbocompresor' },
      { code: 'P0101', label: 'Rango/rendimiento caudalímetro (MAF)' },
      { code: 'P0106', label: 'Sensor presión absoluta colector (MAP)' },
    ],
  },
  'Alimentación e inyección': {
    keywords: [
      'inyector',
      'inyeccion',
      'alimentacion',
      'combustible',
      'gasoil',
      'gasolina',
      'bomba',
      'aforador',
      'rampa',
      'rail',
      'common rail',
      'filtro combustible',
      'tirones',
      'no arranca',
      'perdida de potencia',
    ],
    sintomas: [
      'Tirones en aceleración y dificultad de arranque en frío',
      'Presión insuficiente en rampa Common Rail bajo demanda',
      'Retorno excesivo en inyector o cabeceo en ralentí',
      'Falta de cebado desde bomba eléctrica del depósito',
    ],
    dtcs: [
      { code: 'P0087', label: 'Presión rampa combustible demasiado baja' },
      { code: 'P0088', label: 'Presión rampa combustible demasiado alta' },
      { code: 'P0201', label: 'Circuito inyector cilindro 1' },
      { code: 'P0171', label: 'Mezcla demasiado pobre (Banco 1)' },
    ],
  },
  'Escape y anticontaminación': {
    keywords: [
      'egr',
      'fap',
      'dpf',
      'filtro particulas',
      'catalizador',
      'lambda',
      'sonda',
      'adblue',
      'scr',
      'humo negro',
      'humo blanco',
      'carbonilla',
      'emisiones',
      'escape',
      'perdida de potencia',
    ],
    sintomas: [
      'Testigo motor encendido y pérdida de potencia por válvula EGR obstruida',
      'Filtro de partículas (FAP/DPF) saturado con regeneraciones fallidas',
      'Humo negro en aceleración y olor fuerte en escape',
      'Fallo de lectura en sonda lambda o sensor de presión diferencial',
    ],
    dtcs: [
      { code: 'P0401', label: 'Flujo insuficiente válvula EGR' },
      { code: 'P2002', label: 'Eficiencia filtro partículas (FAP/DPF) baja' },
      { code: 'P0420', label: 'Eficiencia catalizador por debajo umbral' },
      { code: 'P0135', label: 'Circuito calefactor sonda lambda' },
    ],
  },
  Refrigeración: {
    keywords: [
      'refrigeracion',
      'refrigerante',
      'anticongelante',
      'calentamiento',
      'sobrecalentamiento',
      'temperatura',
      'radiador',
      'termostato',
      'bomba agua',
      'electroventilador',
      'manguito',
      'vaso expansion',
      'fuga agua',
    ],
    sintomas: [
      'Temperatura de refrigerante supera 100 °C en ralentí o subida',
      'Fuga de anticongelante en cuerpo de termostato o radiador',
      'Electroventilador no activa en segunda velocidad',
      'Motor tarda mucho en coger temperatura (termostato abierto)',
    ],
    dtcs: [
      { code: 'P0118', label: 'Señal alta sensor temperatura refrigerante' },
      { code: 'P0128', label: 'Termostato por debajo temperatura regulación' },
      { code: 'P0480', label: 'Circuito control electroventilador 1' },
      { code: 'P2181', label: 'Rendimiento sistema de refrigeración' },
    ],
  },
  'Electricidad y electrónica': {
    keywords: [
      'bateria',
      'alternador',
      'arranque',
      'motor de arranque',
      'cableado',
      'fusible',
      'rele',
      'ecu',
      'centralita',
      'can',
      'bsi',
      'frm',
      'descarga',
      'cortocircuito',
      'testigo',
      'no carga',
      'no arranca',
    ],
    sintomas: [
      'Batería se descarga en reposo por consumo parásito',
      'Alternador no carga (tensión en bornes inferior a 13.2 V)',
      'Pérdida de comunicación en bus CAN con centralita / módulo',
      'Motor de arranque hace clic pero no voltea el motor',
    ],
    dtcs: [
      { code: 'U0100', label: 'Pérdida comunicación con ECM/PCM' },
      { code: 'P0562', label: 'Tensión de alimentación del sistema baja' },
      { code: 'U0001', label: 'Bus de comunicación CAN alta velocidad' },
      { code: 'P0685', label: 'Circuito relé principal ECM/PCM' },
    ],
  },
  'Encendido y precalentamiento': {
    keywords: [
      'bujia',
      'bujias',
      'bobina',
      'encendido',
      'calentador',
      'calentadores',
      'precalentamiento',
      'fallo encendido',
      'misfire',
      'rateo',
      'arranque en frio',
    ],
    sintomas: [
      'Fallos de encendido (misfire) y tirones al acelerar',
      'Dificultad de arranque en frío y testigo de calentadores parpadeando',
      'Bobina de encendido con chispa débil o derivada a masa',
    ],
    dtcs: [
      { code: 'P0300', label: 'Fallos de encendido múltiples cilindros' },
      { code: 'P0301', label: 'Fallo de encendido cilindro 1' },
      { code: 'P0380', label: 'Circuito bujías precalentamiento A' },
      { code: 'P0351', label: 'Circuito primario/secundario bobina A' },
    ],
  },
  'Transmisión y embrague': {
    keywords: [
      'embrague',
      'bimasa',
      'volante motor',
      'caja cambios',
      'marchas',
      'palier',
      'homocinetica',
      'fuelle',
      'valvulina',
      'patina',
      'rasca',
      'diferencial',
      'dsg',
      'freno mano',
    ],
    sintomas: [
      'Embrague patina en marchas largas al exigir par motor',
      'Vibración y golpeteo metálico en ralentí (volante bimasa)',
      'Dificultad para engranar marchas o rascado al reducir',
      'Chasquido al girar por junta homocinética / palier dañado',
    ],
    dtcs: [
      { code: 'P0700', label: 'Solicitud testigo avería control transmisión' },
      { code: 'P0730', label: 'Relación de marcha incorrecta' },
      { code: 'P0810', label: 'Error control posición embrague' },
    ],
  },
  Frenos: {
    keywords: [
      'freno',
      'frenos',
      'disco',
      'discos',
      'pastilla',
      'pastillas',
      'pinza',
      'abs',
      'esp',
      'pedal esponjoso',
      'vibracion',
      'chirrido',
      'liquido frenos',
      'latiguillo',
      'captador rueda',
    ],
    sintomas: [
      'Testigos ABS / ESP encendidos por fallo en captador de rueda',
      'Vibración en volante y pedal al frenar a media/alta velocidad',
      'Pedal de freno esponjoso con posible aire o fuga en circuito',
      'Chirrido metálico por desgaste límite de pastillas de freno',
    ],
    dtcs: [
      { code: 'C0035', label: 'Sensor velocidad rueda del. izquierda' },
      { code: 'C0040', label: 'Sensor velocidad rueda del. derecha' },
      { code: 'C0550', label: 'Unidad de control electrónico ABS/ESP' },
    ],
  },
  'Suspensión y dirección': {
    keywords: [
      'suspension',
      'amortiguador',
      'muelle',
      'rotula',
      'trapecio',
      'silentblock',
      'cremallera',
      'direccion',
      'direccion asistida',
      'eps',
      'alineado',
      'holgura',
      'ruido baches',
      'copela',
      'bieleta',
    ],
    sintomas: [
      'Holgura en rótula o silentblock con golpe seco en baches',
      'Dirección asistida dura o con testigo EPS encendido',
      'Desgaste irregular en borde interior del neumático',
      'Pérdida de aceite en amortiguador delantero o trasero',
    ],
    dtcs: [
      { code: 'C0545', label: 'Sensor par dirección asistida (EPS)' },
      { code: 'C1277', label: 'Sensor ángulo de giro del volante' },
      { code: 'U0131', label: 'Pérdida comunicación módulo dirección' },
    ],
  },
  Climatización: {
    keywords: [
      'clima',
      'climatizacion',
      'aire acondicionado',
      'no enfria',
      'compresor',
      'condensador',
      'evaporador',
      'gas',
      'r134a',
      'r1234yf',
      'presostato',
      'calefaccion',
      'trampilla',
    ],
    sintomas: [
      'Aire acondicionado no enfría; embrague de compresor no acopla',
      'Fuga de gas refrigerante detectada en condensador o obús',
      'Baja presión en circuito de climatización (presostato abierto)',
      'Trampilla mezcladora de temperatura bloqueada en habitáculo',
    ],
    dtcs: [
      { code: 'P0532', label: 'Señal baja sensor presión refrigerante A/A' },
      { code: 'B1081', label: 'Servomotor trampilla de temperatura' },
      { code: 'P0645', label: 'Circuito control relé embrague compresor A/A' },
    ],
  },
  'Carrocería exterior / Iluminación': {
    keywords: [
      'carroceria',
      'chapa',
      'pintura',
      'abolladura',
      'roce',
      'golpe',
      'aleta',
      'puerta',
      'paragolpes',
      'faro',
      'piloto',
      'luz',
      'iluminacion',
      'intermitente',
      'parabrisas',
      'retrovisor',
      'laca',
    ],
    sintomas: [
      'Abolladura y pérdida de pintura/laca en panel exterior',
      'Faro delantero sin cruce o regulación de altura inoperativa',
      'Roce superficial o descuadre en paragolpes / soporte',
      'Impacto o fisura en parabrisas o espejo retrovisor',
    ],
    dtcs: [
      { code: 'B1499', label: 'Circuito luz de cruce / balasto faro' },
      { code: 'B2575', label: 'Circuito control faros / iluminación' },
    ],
  },
  'Habitáculo / Interior': {
    keywords: [
      'interior',
      'habitaculo',
      'salpicadero',
      'cuadro',
      'testigos',
      'asiento',
      'cinturon',
      'airbag',
      'elevalunas',
      'cerradura',
      'cierre centralizado',
      'obd',
      'conector',
      'claxon',
      'volante',
    ],
    sintomas: [
      'Conector OBD-II con pines holgados o soporte suelto',
      'Elevalunas o cierre centralizado sin respuesta en puerta',
      'Testigo de airbag encendido (pretensor o anillo de volante)',
      'Cuadro de instrumentos con fallos de retroiluminación o display',
    ],
    dtcs: [
      { code: 'B0001', label: 'Circuito despliegue airbag frontal conductor' },
      { code: 'B1000', label: 'Fallo interno unidad de control habitáculo' },
      { code: 'U0155', label: 'Pérdida comunicación con cuadro instrumentos' },
    ],
  },
};

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function suggestSystemsFromText(text) {
  const norm = normalizeText(text);
  if (norm.length < 2) return [];

  const matches = [];
  for (const detail of SISTEMAS_AVERIA_DETALLE) {
    const entry = FAULT_SUGGESTIONS_BY_SYSTEM[detail.id];
    if (!entry) continue;

    let score = 0;
    const normSys = normalizeText(detail.id);
    if (norm.includes(normSys)) {
      score += 4;
    }

    for (const kw of entry.keywords) {
      const normKw = normalizeText(kw);
      if (norm.includes(normKw)) {
        score += normKw.includes(' ') ? 3 : 2;
      } else if (normKw.includes(norm) && norm.length >= 3) {
        score += 1;
      }
    }

    if (score > 0) {
      matches.push({ sistema: detail.id, score });
    }
  }

  return matches
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((m) => m.sistema);
}

export function getSystemSuggestions(sistema) {
  const detail = SISTEMAS_AVERIA_DETALLE.find((s) => s.id === sistema);
  const entry = FAULT_SUGGESTIONS_BY_SYSTEM[sistema] || {
    sintomas: [],
    dtcs: [],
  };

  return {
    descripcion: detail?.descripcion || '',
    defaultView: detail?.defaultView || 'exterior',
    defaultZones: detail?.defaultZones || [],
    sintomas: entry.sintomas || [],
    dtcs: entry.dtcs || [],
  };
}

export function getRelatedZonesForSystem(sistema) {
  const detail = SISTEMAS_AVERIA_DETALLE.find((s) => s.id === sistema);
  return detail ? { vista: detail.defaultView, zones: detail.defaultZones } : { vista: 'exterior', zones: [] };
}
