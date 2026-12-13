import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  EXTERIOR_ZONES,
  GRAVEDADES,
  INTERIOR_ZONES,
  SISTEMAS_AVERIA,
  SISTEMAS_AVERIA_DETALLE,
  ZONE_DEFAULT_SYSTEMS,
  getZoneLabel,
} from '../constants/workshop';
import {
  getRelatedZonesForSystem,
  getSystemSuggestions,
  suggestSystemsFromText,
} from '../data/faultSuggestions';
import VehicleDamageMap from './VehicleDamageMap';
import { FaultStatusBadge, SeverityBadge } from './StatusBadge';
import { useToast } from '../context/ToastContext';

const EMPTY_FAULT_FORM = {
  sintoma: '',
  sistema: 'Motor',
  gravedad: 'Moderada',
  estado: 'Abierta',
  codigo_dtc: '',
  vista_mapa: 'exterior',
  zona_mapa: '',
};

export default function VehicleFaultsTab({
  vehicleId,
  averias,
  onCreateFault,
  onUpdateFault,
  onDeleteFault,
}) {
  const { showToast } = useToast();
  const [selectedZone, setSelectedZone] = useState(null);
  const [statusFilter, setStatusFilter] = useState('Todas');
  const [systemFilter, setSystemFilter] = useState('Todos');
  const [faultSearch, setFaultSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(EMPTY_FAULT_FORM);

  const openNewForm = (vista = 'exterior', zonaId = '') => {
    const inferredSystem = zonaId
      ? ZONE_DEFAULT_SYSTEMS[zonaId] || 'Motor'
      : 'Motor';

    setForm({
      ...EMPTY_FAULT_FORM,
      sistema: inferredSystem,
      vista_mapa: zonaId ? vista : 'exterior',
      zona_mapa: zonaId,
    });
    setShowForm(true);
  };

  const suggestedSystems = useMemo(
    () => suggestSystemsFromText(form.sintoma),
    [form.sintoma]
  );

  const activeSystemInfo = useMemo(
    () => getSystemSuggestions(form.sistema),
    [form.sistema]
  );

  const relatedZonesInfo = useMemo(
    () => getRelatedZonesForSystem(form.sistema),
    [form.sistema]
  );

  const filteredAverias = useMemo(() => {
    const q = faultSearch.trim().toLowerCase();
    return averias.filter((av) => {
      if (statusFilter === 'Abiertas' && av.estado !== 'Abierta') return false;
      if (statusFilter === 'Resueltas' && av.estado !== 'Resuelta') return false;
      if (systemFilter !== 'Todos' && av.sistema !== systemFilter) return false;
      if (
        selectedZone &&
        (av.vista_mapa !== selectedZone.vista || av.zona_mapa !== selectedZone.zonaId)
      ) {
        return false;
      }
      if (q) {
        const zoneLabel = av.zona_mapa
          ? getZoneLabel(av.vista_mapa, av.zona_mapa)
          : '';
        const haystack = [av.sintoma, av.sistema, av.codigo_dtc, zoneLabel]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [averias, statusFilter, systemFilter, selectedZone, faultSearch]);

  const availableZonesForForm =
    form.vista_mapa === 'interior'
      ? INTERIOR_ZONES
      : form.vista_mapa === 'exterior'
        ? EXTERIOR_ZONES
        : [];

  const handleSelectSuggestedSystem = (sistema) => {
    const rel = getRelatedZonesForSystem(sistema);
    setForm((prev) => ({
      ...prev,
      sistema,
      vista_mapa: prev.zona_mapa ? prev.vista_mapa : rel.vista,
      zona_mapa: prev.zona_mapa || rel.zones[0] || '',
    }));
  };

  const handleAppendDtc = (code) => {
    setForm((prev) => {
      const current = String(prev.codigo_dtc || '').trim();
      if (!current) return { ...prev, codigo_dtc: code };
      const existingCodes = current.split(/[\s,/]+/).filter(Boolean);
      if (existingCodes.includes(code)) return prev;
      return { ...prev, codigo_dtc: `${current} / ${code}` };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.sintoma.trim()) {
      showToast('Describe el síntoma o daño detectado.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await onCreateFault({
        ...form,
        vehiculo_id: vehicleId,
        vista_mapa: form.zona_mapa ? form.vista_mapa : 'ninguna',
      });
      setShowForm(false);
      setForm(EMPTY_FAULT_FORM);
      showToast('Avería registrada correctamente.');
    } catch (err) {
      showToast(err?.message || 'Error al registrar la avería.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (averia) => {
    const nextStatus = averia.estado === 'Abierta' ? 'Resuelta' : 'Abierta';
    try {
      await onUpdateFault(averia.id, { estado: nextStatus });
      showToast(
        nextStatus === 'Resuelta'
          ? 'Avería marcada como resuelta.'
          : 'Avería reabierta.'
      );
    } catch (err) {
      showToast(err?.message || 'No se pudo cambiar el estado.', 'error');
    }
  };

  const handleDelete = async (averia) => {
    if (!window.confirm('¿Eliminar esta avería del registro del vehículo?')) {
      return;
    }
    try {
      await onDeleteFault(averia.id);
      showToast('Avería eliminada.', 'info');
    } catch (err) {
      showToast(err?.message || 'No se pudo eliminar la avería.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Mapa interactivo */}
      <div className="xl:col-span-5">
        <VehicleDamageMap
          averias={averias}
          selectedZone={selectedZone}
          onSelectZone={setSelectedZone}
          onAddFaultInZone={(vista, zonaId) => openNewForm(vista, zonaId)}
        />
      </div>

      {/* Lista y alta de averías */}
      <div className="xl:col-span-7 space-y-4">
        <div className="workshop-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-white">
                Averías y daños detectados ({filteredAverias.length})
              </h3>
              <p className="text-sm text-slate-400">
                Control por sistema completo, gravedad, zona y código DTC
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openNewForm(
                  selectedZone?.vista || 'exterior',
                  selectedZone?.zonaId || ''
                )
              }
              className="workshop-btn-primary"
            >
              <Plus className="w-5 h-5" />
              <span>Nueva Avería</span>
            </button>
          </div>

          {/* Buscador rápido de averías */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              className="workshop-input pl-10 pr-10 min-h-[44px] text-sm"
              placeholder="Buscar en averías por síntoma, sistema o código DTC (ej. P0401)..."
              value={faultSearch}
              onChange={(e) => setFaultSearch(e.target.value)}
            />
            {faultSearch && (
              <button
                type="button"
                onClick={() => setFaultSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white"
                aria-label="Limpiar búsqueda de averías"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filtros rápidos */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="grid grid-cols-3 gap-2 flex-1">
              {['Todas', 'Abiertas', 'Resueltas'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStatusFilter(opt)}
                  className={`min-h-[44px] px-3 rounded-xl border text-sm font-bold transition-colors ${
                    statusFilter === opt
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <select
              className="workshop-input sm:w-64 min-h-[44px] text-sm"
              value={systemFilter}
              onChange={(e) => setSystemFilter(e.target.value)}
              aria-label="Filtrar averías por sistema"
            >
              <option value="Todos">Todos los sistemas</option>
              {SISTEMAS_AVERIA.map((sys) => (
                <option key={sys} value={sys}>
                  {sys}
                </option>
              ))}
            </select>
          </div>

          {selectedZone && (
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-sm text-amber-200">
              <span className="flex items-center gap-2 font-semibold">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  Filtrando por zona: {getZoneLabel(selectedZone.vista, selectedZone.zonaId)}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedZone(null)}
                className="p-1.5 rounded-lg hover:bg-amber-500/20 text-amber-200"
                aria-label="Quitar filtro de zona"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Formulario nueva avería con sugerencias inteligentes */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="workshop-card p-4 sm:p-5 space-y-4 border-amber-500/40"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <h4 className="font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>Registrar nueva avería o daño</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Síntoma / Descripción del fallo *
              </label>
              <textarea
                rows={2}
                className="workshop-input min-h-[80px]"
                placeholder="Ej. Pérdida de potencia, humo negro, no arranca, vibra al frenar..."
                value={form.sintoma}
                onChange={(e) => setForm((p) => ({ ...p, sintoma: e.target.value }))}
                required
              />
            </div>

            {/* Sugerencia automática según el texto escrito */}
            {suggestedSystems.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sistemas sugeridos según el síntoma escrito:</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedSystems.map((sys) => (
                    <button
                      key={sys}
                      type="button"
                      onClick={() => handleSelectSuggestedSystem(sys)}
                      className={`min-h-[36px] px-3 rounded-lg border text-xs font-bold transition-colors ${
                        form.sistema === sys
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-slate-950 text-amber-200 border-amber-500/40 hover:bg-amber-500/20'
                      }`}
                    >
                      {sys}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Zona / Sistema afectado
                </label>
                <select
                  className="workshop-input"
                  value={form.sistema}
                  onChange={(e) => handleSelectSuggestedSystem(e.target.value)}
                >
                  {SISTEMAS_AVERIA_DETALLE.map((sys) => (
                    <option key={sys.id} value={sys.id}>
                      {sys.id} ({sys.descripcion})
                    </option>
                  ))}
                </select>
                {activeSystemInfo.descripcion && (
                  <p className="mt-1 text-[11px] text-slate-400">
                    Incluye: {activeSystemInfo.descripcion}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Gravedad
                </label>
                <select
                  className="workshop-input"
                  value={form.gravedad}
                  onChange={(e) => setForm((p) => ({ ...p, gravedad: e.target.value }))}
                >
                  {GRAVEDADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Síntomas frecuentes y DTCs habituales del sistema seleccionado */}
            {(activeSystemInfo.sintomas.length > 0 ||
              activeSystemInfo.dtcs.length > 0) && (
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                {activeSystemInfo.sintomas.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Síntomas frecuentes en {form.sistema} (1 toque para rellenar)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSystemInfo.sintomas.map((sint) => (
                        <button
                          key={sint}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, sintoma: sint }))}
                          className="text-left px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 transition-colors"
                        >
                          + {sint}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeSystemInfo.dtcs.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Códigos DTC habituales (1 toque para añadir)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSystemInfo.dtcs.map((dtc) => (
                        <button
                          key={dtc.code}
                          type="button"
                          onClick={() => handleAppendDtc(dtc.code)}
                          className="px-2.5 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-xs text-sky-200 transition-colors"
                        >
                          <span className="font-mono font-bold text-sky-300">
                            {dtc.code}
                          </span>{' '}
                          · {dtc.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Código DTC (manual o sugerido)
                </label>
                <input
                  type="text"
                  className="workshop-input font-mono uppercase"
                  placeholder="Ej. P0401 / P0299"
                  value={form.codigo_dtc}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, codigo_dtc: e.target.value }))
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Vista del mapa
                </label>
                <select
                  className="workshop-input"
                  value={form.vista_mapa}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      vista_mapa: e.target.value,
                      zona_mapa: '',
                    }))
                  }
                >
                  <option value="exterior">Exterior</option>
                  <option value="interior">Interior</option>
                  <option value="ninguna">Sin ubicación en mapa</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Zona afectada
                </label>
                <select
                  className="workshop-input"
                  disabled={form.vista_mapa === 'ninguna'}
                  value={form.zona_mapa}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, zona_mapa: e.target.value }))
                  }
                >
                  <option value="">-- Seleccionar zona --</option>
                  {availableZonesForForm.map((z) => {
                    const isSuggested =
                      relatedZonesInfo.vista === form.vista_mapa &&
                      relatedZonesInfo.zones.includes(z.id);
                    return (
                      <option key={z.id} value={z.id}>
                        {isSuggested ? `★ ${z.label}` : z.label}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="workshop-btn-secondary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="workshop-btn-primary"
              >
                <Plus className="w-5 h-5" />
                <span>{submitting ? 'Guardando...' : 'Guardar avería'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Listado de averías */}
        {filteredAverias.length === 0 ? (
          <div className="workshop-card p-8 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <p className="text-base font-bold text-white">
              No hay averías que coincidan con los filtros
            </p>
            <p className="text-sm text-slate-400">
              Cambia el filtro o registra una nueva avería desde el botón superior o el mapa.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredAverias.map((av) => (
              <div
                key={av.id}
                className={`workshop-card p-4 sm:p-5 space-y-3 transition-colors ${
                  av.estado === 'Resuelta' ? 'opacity-75' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200">
                      {av.sistema}
                    </span>
                    <SeverityBadge gravedad={av.gravedad} />
                    <FaultStatusBadge estado={av.estado} />
                    {av.codigo_dtc && (
                      <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-500/40 text-sky-300 font-mono text-xs font-bold">
                        DTC: {av.codigo_dtc}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-base font-semibold text-white leading-snug">
                  {av.sintoma}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                  <div className="text-xs text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>
                      {av.zona_mapa
                        ? `${av.vista_mapa === 'interior' ? 'Interior' : 'Exterior'} · ${getZoneLabel(
                            av.vista_mapa,
                            av.zona_mapa
                          )}`
                        : 'Sin zona en mapa'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(av)}
                      className={`min-h-[44px] px-4 rounded-xl border text-sm font-bold flex items-center gap-2 transition-colors ${
                        av.estado === 'Abierta'
                          ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                      }`}
                    >
                      {av.estado === 'Abierta' ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Marcar Resuelta</span>
                        </>
                      ) : (
                        <>
                          <RotateCcw className="w-4 h-4" />
                          <span>Reabrir</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(av)}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-rose-950/70 border border-slate-700 hover:border-rose-500/50 text-slate-400 hover:text-rose-300 transition-colors"
                      aria-label="Eliminar avería"
                      title="Eliminar avería"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
