import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import {
  EXTERIOR_ZONES,
  GRAVEDAD_META,
  INTERIOR_ZONES,
  getZoneLabel,
} from '../constants/workshop';

const EXTERIOR_SHAPES = [
  { id: 'paragolpes_delantero', x: 95, y: 24, w: 170, h: 34, rx: 14, label: 'Frontal' },
  { id: 'capo_motor', x: 105, y: 64, w: 150, h: 96, rx: 12, label: 'Motor / Capó' },
  { id: 'aleta_del_izq', x: 52, y: 64, w: 46, h: 74, rx: 10, label: 'Aleta DI' },
  { id: 'aleta_del_der', x: 262, y: 64, w: 46, h: 74, rx: 10, label: 'Aleta DD' },
  { id: 'rueda_freno_del_izq', x: 24, y: 144, w: 70, h: 76, rx: 12, label: 'Rueda DI' },
  { id: 'rueda_freno_del_der', x: 266, y: 144, w: 70, h: 76, rx: 12, label: 'Rueda DD' },
  { id: 'parabrisas', x: 105, y: 166, w: 150, h: 62, rx: 10, label: 'Parabrisas' },
  { id: 'techo', x: 108, y: 234, w: 144, h: 166, rx: 14, label: 'Techo' },
  { id: 'puerta_del_izq', x: 42, y: 228, w: 58, h: 176, rx: 10, label: 'Lateral I' },
  { id: 'puerta_del_der', x: 260, y: 228, w: 58, h: 176, rx: 10, label: 'Lateral D' },
  { id: 'rueda_freno_tras_izq', x: 24, y: 412, w: 70, h: 76, rx: 12, label: 'Rueda TI' },
  { id: 'rueda_freno_tras_der', x: 266, y: 412, w: 70, h: 76, rx: 12, label: 'Rueda TD' },
  { id: 'porton_trasero', x: 105, y: 408, w: 150, h: 112, rx: 12, label: 'Portón' },
  { id: 'paragolpes_trasero', x: 95, y: 528, w: 170, h: 36, rx: 14, label: 'Trasera' },
];

const INTERIOR_SHAPES = [
  { id: 'cuadro_instrumentos', x: 64, y: 70, w: 108, h: 62, rx: 10, label: 'Cuadro' },
  { id: 'salpicadero_acompanante', x: 188, y: 70, w: 108, h: 62, rx: 10, label: 'Guantera' },
  { id: 'volante_direccion', x: 68, y: 144, w: 100, h: 66, rx: 12, label: 'Volante' },
  { id: 'consola_central', x: 180, y: 144, w: 112, h: 74, rx: 12, label: 'Consola / OBD' },
  { id: 'asiento_conductor', x: 66, y: 228, w: 88, h: 112, rx: 12, label: 'Conductor' },
  { id: 'palanca_freno_mano', x: 162, y: 234, w: 38, h: 104, rx: 10, label: 'Cambio' },
  { id: 'asiento_acompanante', x: 208, y: 228, w: 88, h: 112, rx: 12, label: 'Acompañ.' },
  { id: 'banqueta_trasera', x: 66, y: 356, w: 228, h: 98, rx: 14, label: 'Plazas Tras.' },
  { id: 'maletero_bateria', x: 72, y: 468, w: 216, h: 94, rx: 14, label: 'Maletero' },
];

export default function VehicleDamageMap({
  averias,
  selectedZone,
  onSelectZone,
  onAddFaultInZone,
}) {
  const [vista, setVista] = useState('exterior');

  const zoneSummary = useMemo(() => {
    const map = {};
    for (const av of averias) {
      if (av.estado !== 'Abierta' || !av.zona_mapa) continue;
      const key = `${av.vista_mapa}:${av.zona_mapa}`;
      const prev = map[key];
      const priority = GRAVEDAD_META[av.gravedad]?.priority || 1;
      if (!prev) {
        map[key] = {
          count: 1,
          maxSeverity: av.gravedad,
          maxPriority: priority,
        };
      } else {
        prev.count += 1;
        if (priority > prev.maxPriority) {
          prev.maxPriority = priority;
          prev.maxSeverity = av.gravedad;
        }
      }
    }
    return map;
  }, [averias]);

  const shapes = vista === 'exterior' ? EXTERIOR_SHAPES : INTERIOR_SHAPES;
  const zonesCatalog = vista === 'exterior' ? EXTERIOR_ZONES : INTERIOR_ZONES;

  const activeZoneId =
    selectedZone && selectedZone.vista === vista ? selectedZone.zonaId : null;

  const selectedCount = activeZoneId
    ? zoneSummary[`${vista}:${activeZoneId}`]?.count || 0
    : 0;

  return (
    <div className="workshop-card p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-white">Mapa interactivo de daños</h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Pulsa una zona para filtrar averías o registrar un daño nuevo
          </p>
        </div>

        <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            type="button"
            onClick={() => setVista('exterior')}
            className={`min-h-[44px] px-4 rounded-lg text-sm font-bold transition-colors ${
              vista === 'exterior'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Exterior
          </button>
          <button
            type="button"
            onClick={() => setVista('interior')}
            className={`min-h-[44px] px-4 rounded-lg text-sm font-bold transition-colors ${
              vista === 'interior'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Interior
          </button>
        </div>
      </div>

      {/* Lienzo SVG */}
      <div className="relative rounded-2xl bg-slate-950 border border-slate-800 p-3 flex justify-center">
        <svg
          viewBox="0 0 360 592"
          className="w-full max-w-[330px] h-auto select-none"
          role="img"
          aria-label={`Mapa interactivo ${vista} del vehículo`}
        >
          {/* Silueta de referencia del vehículo */}
          <rect
            x="44"
            y="18"
            width="272"
            height="554"
            rx="42"
            fill="#0b1220"
            stroke="#334155"
            strokeWidth="2.5"
          />

          {/* Retrovisores en vista exterior */}
          {vista === 'exterior' && (
            <>
              <rect x="20" y="156" width="20" height="30" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
              <rect x="320" y="156" width="20" height="30" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            </>
          )}

          {/* Indicador frente del vehículo */}
          <text
            x="180"
            y="12"
            textAnchor="middle"
            fill="#64748b"
            fontSize="10"
            fontWeight="700"
            letterSpacing="2"
          >
            DELANTERA
          </text>
          <text
            x="180"
            y="586"
            textAnchor="middle"
            fill="#64748b"
            fontSize="10"
            fontWeight="700"
            letterSpacing="2"
          >
            TRASERA
          </text>

          {/* Zonas interactivas */}
          {shapes.map((shape) => {
            const info = zoneSummary[`${vista}:${shape.id}`];
            const isSelected = activeZoneId === shape.id;
            const sevMeta = info ? GRAVEDAD_META[info.maxSeverity] : null;

            const fillColor = sevMeta
              ? `${sevMeta.hex}44`
              : isSelected
                ? 'rgba(245, 158, 11, 0.22)'
                : 'rgba(30, 41, 59, 0.65)';
            const strokeColor = isSelected
              ? '#f59e0b'
              : sevMeta
                ? sevMeta.hex
                : '#475569';
            const strokeWidth = isSelected ? 3 : sevMeta ? 2.2 : 1.5;

            return (
              <g
                key={shape.id}
                onClick={() =>
                  onSelectZone(
                    isSelected ? null : { vista, zonaId: shape.id }
                  )
                }
                className="cursor-pointer group"
              >
                <rect
                  x={shape.x}
                  y={shape.y}
                  width={shape.w}
                  height={shape.h}
                  rx={shape.rx}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  className="transition-all duration-150 group-hover:opacity-90"
                />
                <text
                  x={shape.x + shape.w / 2}
                  y={shape.y + shape.h / 2 + 4}
                  textAnchor="middle"
                  fill={sevMeta || isSelected ? '#f8fafc' : '#cbd5e1'}
                  fontSize="11"
                  fontWeight="700"
                  pointerEvents="none"
                >
                  {shape.label}
                </text>

                {info && (
                  <g pointerEvents="none">
                    <circle
                      cx={shape.x + shape.w - 11}
                      cy={shape.y + 11}
                      r="10"
                      fill={sevMeta?.hex || '#ef4444'}
                      stroke="#020617"
                      strokeWidth="2"
                    />
                    <text
                      x={shape.x + shape.w - 11}
                      y={shape.y + 15}
                      textAnchor="middle"
                      fill="#020617"
                      fontSize="11"
                      fontWeight="900"
                    >
                      {info.count}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Leyenda de gravedad */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300 pt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          Leve
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-orange-500" />
          Moderada
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-500" />
          Grave
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-slate-600 border border-slate-400" />
          Sin averías abiertas
        </span>
      </div>

      {/* Zona seleccionada */}
      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        {activeZoneId ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                  Zona seleccionada ({vista})
                </p>
                <p className="text-sm font-bold text-white">
                  {getZoneLabel(vista, activeZoneId)}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200">
                {selectedCount} abierta{selectedCount === 1 ? '' : 's'}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => onAddFaultInZone(vista, activeZoneId)}
                className="workshop-btn-primary flex-1 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Añadir avería en esta zona</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectZone(null)}
                className="workshop-btn-secondary text-sm"
              >
                Ver todas
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              Toca cualquier área del esquema ({zonesCatalog.length} zonas en vista{' '}
              {vista}) para filtrar o añadir un daño.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
