import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  Car,
  ClipboardList,
  Database,
  MapPin,
  Plus,
  QrCode,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ESTADOS_VEHICULO } from '../constants/workshop';
import {
  createAveria,
  createReparacion,
  createVehiculo,
  deleteAveria,
  deleteFoto,
  deleteReparacion,
  deleteVehiculo,
  getAverias,
  getFotos,
  getReparaciones,
  getVehiculoById,
  importVehicleFromQr,
  isDemoMode,
  isDemoVehicleId,
  isValidUuid,
  resetDemoData,
  updateAveria,
  updateReparacion,
  updateVehiculo,
  uploadFoto,
} from '../services/dataService';
import { decodeVehicleSharePayload } from '../utils/qrShare';
import LicensePlate from '../components/LicensePlate';
import { VehicleStatusBadge } from '../components/StatusBadge';
import QRModal from '../components/QRModal';
import NewVehicleModal from '../components/NewVehicleModal';
import VehicleSpecsTab from '../components/VehicleSpecsTab';
import VehicleFaultsTab from '../components/VehicleFaultsTab';
import VehicleRepairsTab from '../components/VehicleRepairsTab';
import VehiclePhotosTab from '../components/VehiclePhotosTab';
import { useToast } from '../context/ToastContext';

export default function VehicleDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [vehicle, setVehicle] = useState(null);
  const [averias, setAverias] = useState([]);
  const [reparaciones, setReparaciones] = useState([]);
  const [fotos, setFotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [activeTab, setActiveTab] = useState('ficha');
  const [showQrModal, setShowQrModal] = useState(false);
  const [showRecoverModal, setShowRecoverModal] = useState(false);

  const encodedQrData = searchParams.get('d');
  const demo = isDemoMode();

  const loadVehicleData = useCallback(async () => {
    setLoading(true);
    setNotFound(false);
    try {
      let veh = await getVehiculoById(id);

      // Si venimos de escanear un QR en Modo Demo desde otro móvil con localStorage vacío,
      // auto-importamos el vehículo a partir de los datos embebidos en ?d=
      if (!veh && isDemoMode() && encodedQrData) {
        const decodedPayload = decodeVehicleSharePayload(encodedQrData);
        if (decodedPayload) {
          veh = await importVehicleFromQr(id, decodedPayload);
          if (veh) {
            showToast(
              'Vehículo importado desde el código QR a este dispositivo (Modo Demo).',
              'info'
            );
            navigate(`/vehiculo/${encodeURIComponent(veh.id)}`, { replace: true });
          }
        }
      }

      if (!veh) {
        setNotFound(true);
        setVehicle(null);
        return;
      }

      const [avList, repList, fotoList] = await Promise.all([
        getAverias(veh.id),
        getReparaciones(veh.id),
        getFotos(veh.id),
      ]);
      setVehicle(veh);
      setAverias(avList);
      setReparaciones(repList);
      setFotos(fotoList);
    } catch (err) {
      showToast(err?.message || 'Error al cargar la ficha del vehículo.', 'error');
    } finally {
      setLoading(false);
    }
  }, [id, encodedQrData, navigate, showToast]);

  useEffect(() => {
    loadVehicleData();
  }, [loadVehicleData]);

  const openFaultsCount = useMemo(
    () => averias.filter((a) => a.estado === 'Abierta').length,
    [averias]
  );

  const handleUpdateVehicle = async (updates) => {
    const updated = await updateVehiculo(vehicle.id, updates);
    setVehicle(updated);
    return updated;
  };

  const handleChangeEstado = async (nuevoEstado) => {
    try {
      await handleUpdateVehicle({ estado: nuevoEstado });
      showToast(`Estado del vehículo cambiado a "${nuevoEstado}".`);
    } catch (err) {
      showToast(err?.message || 'No se pudo actualizar el estado.', 'error');
    }
  };

  const handleDeleteVehicle = async () => {
    if (
      !window.confirm(
        `¿Eliminar definitivamente el vehículo ${vehicle.marca} ${vehicle.modelo} (${vehicle.matricula}) y todo su historial?`
      )
    ) {
      return;
    }
    try {
      await deleteVehiculo(vehicle.id);
      showToast('Vehículo eliminado del taller.', 'info');
      navigate('/');
    } catch (err) {
      showToast(err?.message || 'Error al eliminar el vehículo.', 'error');
    }
  };

  const handleRecoverCreate = async (form, options) => {
    const created = await createVehiculo(form, options);
    showToast(`Vehículo ${created.marca} ${created.modelo} creado en este dispositivo.`);
    await loadVehicleData();
  };

  const handleRestoreDemoAndLoad = () => {
    resetDemoData();
    showToast('Datos demo restaurados.', 'info');
    loadVehicleData();
  };

  // Handlers de averías
  const handleCreateFault = async (payload) => {
    const created = await createAveria(payload);
    setAverias((prev) => [created, ...prev]);
  };

  const handleUpdateFault = async (averiaId, updates) => {
    const updated = await updateAveria(averiaId, updates);
    setAverias((prev) => prev.map((a) => (a.id === averiaId ? updated : a)));
  };

  const handleDeleteFault = async (averiaId) => {
    await deleteAveria(averiaId);
    setAverias((prev) => prev.filter((a) => a.id !== averiaId));
  };

  // Handlers de reparaciones
  const handleCreateRepair = async (payload) => {
    const created = await createReparacion(payload);
    setReparaciones((prev) => [created, ...prev]);
  };

  const handleUpdateRepair = async (repId, updates) => {
    const updated = await updateReparacion(repId, updates);
    setReparaciones((prev) => prev.map((r) => (r.id === repId ? updated : r)));
  };

  const handleDeleteRepair = async (repId) => {
    await deleteReparacion(repId);
    setReparaciones((prev) => prev.filter((r) => r.id !== repId));
  };

  // Handlers de fotos
  const handleUploadPhoto = async (payload) => {
    const created = await uploadFoto(payload);
    setFotos((prev) => [created, ...prev]);
  };

  const handleDeletePhoto = async (foto) => {
    await deleteFoto(foto);
    setFotos((prev) => prev.filter((f) => f.id !== foto.id));
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="workshop-card h-32 animate-pulse bg-slate-900/60" />
        <div className="workshop-card h-80 animate-pulse bg-slate-900/60" />
      </div>
    );
  }

  if (notFound || !vehicle) {
    const demoPresetId = isDemoVehicleId(id);
    const nonUuidInSupabase = !demo && !isValidUuid(id);

    return (
      <div className="workshop-card p-6 sm:p-8 space-y-5 max-w-xl mx-auto my-6">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-400 flex items-center justify-center mx-auto">
            <Car className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            Vehículo no encontrado
          </h1>
          <p className="text-sm text-slate-300">
            No existe ningún registro para la ruta{' '}
            <code className="px-2 py-0.5 rounded bg-slate-950 text-amber-300">
              /vehiculo/{id}
            </code>
            .
          </p>
        </div>

        {demo ? (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-sm text-amber-100 space-y-2">
            <p className="font-bold flex items-center gap-2 text-amber-300">
              <Database className="w-4 h-4 shrink-0" />
              <span>Estás en Modo Demo local (localStorage)</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              En Modo Demo, cada navegador o teléfono móvil tiene su propio almacenamiento
              local. Si creaste este coche en el ordenador del aula y escaneaste un QR sin
              datos embebidos desde otro móvil, el coche aún no existe en este dispositivo
              hasta que conectes <strong>Supabase</strong> o importes la copia JSON desde el
              botón superior «Modo Demo (Local)».
            </p>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sm text-sky-100 space-y-1.5">
            <p className="font-bold flex items-center gap-2 text-sky-300">
              <Database className="w-4 h-4 shrink-0" />
              <span>Conectado a Supabase</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {nonUuidInSupabase
                ? 'El código escaneado corresponde a un identificador de Modo Demo y no a un UUID registrado en la tabla vehiculos de Supabase.'
                : 'El vehículo puede haber sido eliminado o todavía no se ha dado de alta en la base de datos.'}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <Link to="/" className="workshop-btn-primary w-full">
            <ArrowLeft className="w-5 h-5" />
            <span>Volver al panel principal</span>
          </Link>

          <button
            type="button"
            onClick={() => setShowRecoverModal(true)}
            className="workshop-btn-secondary w-full"
          >
            <Plus className="w-5 h-5 text-amber-400" />
            <span>Crear / recuperar este vehículo aquí</span>
          </button>

          {demo && demoPresetId && (
            <button
              type="button"
              onClick={handleRestoreDemoAndLoad}
              className="workshop-btn-secondary w-full border-emerald-500/40 text-emerald-300"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Restaurar vehículos demo originales</span>
            </button>
          )}
        </div>

        {showRecoverModal && (
          <NewVehicleModal
            onClose={() => setShowRecoverModal(false)}
            onCreate={handleRecoverCreate}
            forcedId={demo ? id : ''}
            title="Crear / Recuperar Vehículo"
            subtitle={
              demo
                ? `Se guardará localmente conservando el identificador ${id}`
                : 'Registrar nuevo vehículo en Supabase'
            }
          />
        )}
      </div>
    );
  }

  const tabs = [
    {
      id: 'ficha',
      label: 'Ficha y Chequeo',
      icon: Car,
      count: null,
    },
    {
      id: 'averias',
      label: 'Averías y Mapa',
      icon: AlertTriangle,
      count: openFaultsCount,
    },
    {
      id: 'reparaciones',
      label: 'Reparaciones',
      icon: ClipboardList,
      count: reparaciones.length,
    },
    {
      id: 'fotos',
      label: 'Fotos',
      icon: Camera,
      count: fotos.length,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Navegación superior */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="workshop-btn-secondary min-h-[44px] text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al panel</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowQrModal(true)}
            className="workshop-btn-primary min-h-[44px]"
          >
            <QrCode className="w-5 h-5" />
            <span>Código QR</span>
          </button>

          <button
            type="button"
            onClick={handleDeleteVehicle}
            className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-slate-900 hover:bg-rose-950/70 border border-slate-700 hover:border-rose-500/50 text-slate-400 hover:text-rose-300 flex items-center justify-center transition-colors"
            title="Eliminar vehículo"
            aria-label="Eliminar vehículo"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Cabecera del vehículo */}
      <div className="workshop-card p-4 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <LicensePlate matricula={vehicle.matricula} size="lg" />
              <VehicleStatusBadge estado={vehicle.estado} />
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {vehicle.marca} {vehicle.modelo}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400 mt-1">
                {vehicle.version && <span>{vehicle.version}</span>}
                <span className="flex items-center gap-1 text-amber-300 font-semibold">
                  <MapPin className="w-4 h-4" />
                  {vehicle.ubicacion || 'Sin asignar'}
                </span>
                {vehicle.codigo_motor && (
                  <span className="font-mono text-slate-300">
                    Motor: {vehicle.codigo_motor}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Selector rápido de estado del vehículo */}
          <div className="space-y-1.5 lg:text-right">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
              Cambio rápido de estado
            </span>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {ESTADOS_VEHICULO.map((est) => {
                const active = vehicle.estado === est;
                return (
                  <button
                    key={est}
                    type="button"
                    onClick={() => handleChangeEstado(est)}
                    className={`min-h-[44px] px-3.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
                      active
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {est}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Pestañas grandes táctiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[54px] px-4 py-3 rounded-2xl border font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${
                active
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-200 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="truncate">{tab.label}</span>
              {tab.count !== null && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                    active
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-800 text-amber-300'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Contenido de la pestaña activa */}
      {activeTab === 'ficha' && (
        <VehicleSpecsTab vehicle={vehicle} onUpdate={handleUpdateVehicle} />
      )}

      {activeTab === 'averias' && (
        <VehicleFaultsTab
          vehicleId={vehicle.id}
          averias={averias}
          onCreateFault={handleCreateFault}
          onUpdateFault={handleUpdateFault}
          onDeleteFault={handleDeleteFault}
        />
      )}

      {activeTab === 'reparaciones' && (
        <VehicleRepairsTab
          vehicleId={vehicle.id}
          reparaciones={reparaciones}
          onCreateRepair={handleCreateRepair}
          onUpdateRepair={handleUpdateRepair}
          onDeleteRepair={handleDeleteRepair}
        />
      )}

      {activeTab === 'fotos' && (
        <VehiclePhotosTab
          vehicleId={vehicle.id}
          fotos={fotos}
          onUploadPhoto={handleUploadPhoto}
          onDeletePhoto={handleDeletePhoto}
        />
      )}

      {showQrModal && (
        <QRModal vehicle={vehicle} onClose={() => setShowQrModal(false)} />
      )}
    </div>
  );
}
