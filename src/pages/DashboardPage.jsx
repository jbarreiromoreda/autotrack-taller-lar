import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Car,
  ChevronRight,
  LayoutGrid,
  List,
  MapPin,
  Plus,
  QrCode,
  Search,
  ShieldAlert,
  Wrench,
  X,
} from 'lucide-react';
import {
  ESTADOS_VEHICULO,
  ESTADO_VEHICULO_META,
} from '../constants/workshop';
import {
  createVehiculo,
  getAllAverias,
  getVehiculos,
} from '../services/dataService';
import LicensePlate from '../components/LicensePlate';
import { VehicleStatusBadge } from '../components/StatusBadge';
import QRModal from '../components/QRModal';
import NewVehicleModal from '../components/NewVehicleModal';
import { useToast } from '../context/ToastContext';

export default function DashboardPage() {
  const { showToast } = useToast();
  const [vehiculos, setVehiculos] = useState([]);
  const [averias, setAverias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [viewMode, setViewMode] = useState('cards');

  const [qrVehicle, setQrVehicle] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [vehList, avList] = await Promise.all([
        getVehiculos(),
        getAllAverias(),
      ]);
      setVehiculos(vehList);
      setAverias(avList);
    } catch (err) {
      setError(err?.message || 'Error al cargar los vehículos del taller.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const countsByStatus = useMemo(() => {
    const counts = { Todos: vehiculos.length };
    for (const estado of ESTADOS_VEHICULO) {
      counts[estado] = 0;
    }
    for (const v of vehiculos) {
      counts[v.estado] = (counts[v.estado] || 0) + 1;
    }
    return counts;
  }, [vehiculos]);

  const faultStatsByVehicle = useMemo(() => {
    const map = {};
    for (const av of averias) {
      if (av.estado !== 'Abierta') continue;
      if (!map[av.vehiculo_id]) {
        map[av.vehiculo_id] = { open: 0, grave: 0 };
      }
      map[av.vehiculo_id].open += 1;
      if (av.gravedad === 'Grave') {
        map[av.vehiculo_id].grave += 1;
      }
    }
    return map;
  }, [averias]);

  const filteredVehiculos = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return vehiculos.filter((v) => {
      if (statusFilter !== 'Todos' && v.estado !== statusFilter) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        v.matricula,
        v.marca,
        v.modelo,
        v.version,
        v.estado,
        v.vin,
        v.codigo_motor,
        v.ubicacion,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [vehiculos, statusFilter, searchTerm]);

  const handleCreateVehicle = async (form) => {
    const created = await createVehiculo(form);
    setVehiculos((prev) => [created, ...prev]);
    showToast(`Vehículo ${created.marca} ${created.modelo} (${created.matricula}) registrado.`);
  };

  return (
    <div className="space-y-6">
      {/* Cabecera de panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Panel de Vehículos del Taller
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-1">
            Control de flota de prácticas, diagnosis, averías y trazabilidad QR
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewModal(true)}
          className="workshop-btn-primary w-full md:w-auto"
        >
          <Plus className="w-5 h-5" />
          <span>Nuevo Vehículo</span>
        </button>
      </div>

      {/* KPIs rápidos clicables */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <button
          type="button"
          onClick={() => setStatusFilter('Todos')}
          className={`workshop-card p-4 text-left transition-all ${
            statusFilter === 'Todos'
              ? 'border-amber-500 ring-1 ring-amber-500/50'
              : 'hover:border-slate-700'
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Flota
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">
              {countsByStatus.Todos}
            </span>
            <Car className="w-5 h-5 text-amber-400" />
          </div>
        </button>

        {ESTADOS_VEHICULO.map((estado) => {
          const meta = ESTADO_VEHICULO_META[estado];
          const active = statusFilter === estado;
          return (
            <button
              key={estado}
              type="button"
              onClick={() => setStatusFilter(active ? 'Todos' : estado)}
              className={`workshop-card p-4 text-left transition-all ${
                active
                  ? 'border-amber-500 ring-1 ring-amber-500/50'
                  : 'hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${meta.dotClass}`} />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 truncate">
                  {estado}
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className={`text-2xl sm:text-3xl font-extrabold ${meta.kpiAccent}`}>
                  {countsByStatus[estado] || 0}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Buscador, filtros rápidos por estado y conmutador vista */}
      <div className="workshop-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              className="workshop-input pl-12 pr-11"
              placeholder="Buscar por matrícula, marca, modelo, estado, VIN o puesto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`min-h-[44px] px-4 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-colors ${
                viewMode === 'cards'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Tarjetas</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`min-h-[44px] px-4 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-colors ${
                viewMode === 'list'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
              <span>Lista</span>
            </button>
          </div>
        </div>

        {/* Filtros rápidos táctiles */}
        <div className="flex flex-wrap gap-2">
          {['Todos', ...ESTADOS_VEHICULO].map((estado) => {
            const active = statusFilter === estado;
            return (
              <button
                key={estado}
                type="button"
                onClick={() => setStatusFilter(estado)}
                className={`min-h-[44px] px-4 rounded-xl border text-sm font-bold transition-colors flex items-center gap-2 ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <span>{estado}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    active
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {countsByStatus[estado] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Estado carga / error / resultados */}
      {error && (
        <div className="workshop-card p-5 border-rose-500/50 bg-rose-950/30 flex items-center gap-3 text-rose-200">
          <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="workshop-card p-5 h-60 animate-pulse bg-slate-900/50"
            />
          ))}
        </div>
      ) : filteredVehiculos.length === 0 ? (
        <div className="workshop-card p-10 text-center space-y-3">
          <Car className="w-12 h-12 text-slate-600 mx-auto" />
          <h2 className="text-lg font-bold text-white">
            No se encontraron vehículos
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Prueba a limpiar el buscador o cambia el filtro de estado para ver el resto de la flota.
          </p>
          {(searchTerm || statusFilter !== 'Todos') && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('Todos');
              }}
              className="workshop-btn-secondary mx-auto"
            >
              Mostrar todos los vehículos
            </button>
          )}
        </div>
      ) : viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredVehiculos.map((vehicle) => {
            const faultStat = faultStatsByVehicle[vehicle.id] || {
              open: 0,
              grave: 0,
            };
            const meta =
              ESTADO_VEHICULO_META[vehicle.estado] ||
              ESTADO_VEHICULO_META.Operativo;

            return (
              <div
                key={vehicle.id}
                className={`workshop-card p-5 flex flex-col justify-between gap-4 border ${meta.cardBorderClass} hover:border-amber-500/60 transition-colors`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <LicensePlate matricula={vehicle.matricula} size="md" />
                    <VehicleStatusBadge estado={vehicle.estado} size="sm" />
                  </div>

                  <div>
                    <Link
                      to={`/vehiculo/${vehicle.id}`}
                      className="group inline-block"
                    >
                      <h2 className="text-xl font-extrabold text-white group-hover:text-amber-400 transition-colors">
                        {vehicle.marca} {vehicle.modelo}
                      </h2>
                    </Link>
                    <p className="text-sm text-slate-400 truncate">
                      {vehicle.version || 'Versión sin especificar'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-slate-500 block">Ubicación</span>
                      <span className="font-semibold text-slate-200 flex items-center gap-1 mt-0.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">
                          {vehicle.ubicacion || 'Sin asignar'}
                        </span>
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-slate-500 block">Motor / Año</span>
                      <span className="font-mono font-semibold text-slate-200 mt-0.5 block truncate">
                        {vehicle.codigo_motor || '—'} · {vehicle.anio || '—'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {faultStat.open > 0 ? (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border ${
                          faultStat.grave > 0
                            ? 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                            : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        {faultStat.grave > 0 ? (
                          <ShieldAlert className="w-4 h-4" />
                        ) : (
                          <AlertTriangle className="w-4 h-4" />
                        )}
                        <span>
                          {faultStat.open} avería{faultStat.open === 1 ? '' : 's'} abierta
                          {faultStat.open === 1 ? '' : 's'}
                          {faultStat.grave > 0 ? ` (${faultStat.grave} grave)` : ''}
                        </span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                        Sin averías abiertas
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                  <Link
                    to={`/vehiculo/${vehicle.id}`}
                    className="workshop-btn-primary flex-1 text-sm"
                  >
                    <Wrench className="w-4 h-4" />
                    <span>Abrir ficha</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setQrVehicle(vehicle)}
                    className="workshop-btn-secondary min-w-[52px] px-3.5"
                    title="Ver e imprimir código QR"
                    aria-label={`Ver código QR de ${vehicle.matricula}`}
                  >
                    <QrCode className="w-5 h-5 text-amber-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Vista en Lista */
        <div className="space-y-3">
          {filteredVehiculos.map((vehicle) => {
            const faultStat = faultStatsByVehicle[vehicle.id] || {
              open: 0,
              grave: 0,
            };

            return (
              <div
                key={vehicle.id}
                className="workshop-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-amber-500/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 min-w-0">
                  <LicensePlate matricula={vehicle.matricula} size="md" />
                  <div className="min-w-0">
                    <Link
                      to={`/vehiculo/${vehicle.id}`}
                      className="text-lg font-extrabold text-white hover:text-amber-400 transition-colors block truncate"
                    >
                      {vehicle.marca} {vehicle.modelo}{' '}
                      <span className="text-sm font-normal text-slate-400">
                        {vehicle.version}
                      </span>
                    </Link>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        {vehicle.ubicacion || 'Sin asignar'}
                      </span>
                      <span className="font-mono">
                        Motor: {vehicle.codigo_motor || '—'}
                      </span>
                      <span>
                        {Number(vehicle.kilometraje || 0).toLocaleString('es-ES')} km
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 justify-between lg:justify-end">
                  <VehicleStatusBadge estado={vehicle.estado} size="sm" />
                  {faultStat.open > 0 && (
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                        faultStat.grave > 0
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {faultStat.open} avería{faultStat.open === 1 ? '' : 's'}
                    </span>
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQrVehicle(vehicle)}
                      className="workshop-btn-secondary min-h-[44px] px-3"
                      aria-label={`Ver código QR de ${vehicle.matricula}`}
                    >
                      <QrCode className="w-5 h-5 text-amber-400" />
                      <span className="text-sm">QR</span>
                    </button>
                    <Link
                      to={`/vehiculo/${vehicle.id}`}
                      className="workshop-btn-primary min-h-[44px] px-4 text-sm"
                    >
                      <span>Ficha</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {qrVehicle && (
        <QRModal vehicle={qrVehicle} onClose={() => setQrVehicle(null)} />
      )}

      {showNewModal && (
        <NewVehicleModal
          onClose={() => setShowNewModal(false)}
          onCreate={handleCreateVehicle}
        />
      )}
    </div>
  );
}
