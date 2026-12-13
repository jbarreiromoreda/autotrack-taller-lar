import {
  CheckCircle2,
  Clock,
  Package,
  Wrench,
  XCircle,
} from 'lucide-react';
import {
  ESTADO_REPARACION_META,
  ESTADO_VEHICULO_META,
  GRAVEDAD_META,
} from '../constants/workshop';

const VEHICLE_ICONS = {
  Operativo: CheckCircle2,
  'En reparación': Wrench,
  'En espera de piezas': Package,
  'No arranca': XCircle,
};

export function VehicleStatusBadge({ estado, size = 'md' }) {
  const meta = ESTADO_VEHICULO_META[estado] || ESTADO_VEHICULO_META.Operativo;
  const Icon = VEHICLE_ICONS[estado] || CheckCircle2;
  const sizeClass =
    size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap ${meta.badgeClass} ${sizeClass}`}
    >
      <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      <span>{meta.label}</span>
    </span>
  );
}

export function SeverityBadge({ gravedad }) {
  const meta = GRAVEDAD_META[gravedad] || GRAVEDAD_META.Moderada;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold whitespace-nowrap ${meta.badgeClass}`}
    >
      <span className={`w-2 h-2 rounded-full ${meta.dotClass}`} />
      <span>{meta.label}</span>
    </span>
  );
}

export function FaultStatusBadge({ estado }) {
  const isResolved = estado === 'Resuelta';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold whitespace-nowrap ${
        isResolved
          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
          : 'bg-rose-500/15 text-rose-300 border-rose-500/40'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isResolved ? 'bg-emerald-400' : 'bg-rose-400'
        }`}
      />
      <span>{estado}</span>
    </span>
  );
}

export function RepairStatusBadge({ estado }) {
  const meta =
    ESTADO_REPARACION_META[estado] || ESTADO_REPARACION_META.Pendiente;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold whitespace-nowrap ${meta.badgeClass}`}
    >
      <Clock className="w-3.5 h-3.5" />
      <span>{estado}</span>
    </span>
  );
}
