import { useMemo, useState } from 'react';
import {
  Calendar,
  ClipboardList,
  Edit3,
  Package,
  Plus,
  Save,
  Trash2,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { ESTADOS_REPARACION } from '../constants/workshop';
import { RepairStatusBadge } from './StatusBadge';
import { useToast } from '../context/ToastContext';

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

export default function VehicleRepairsTab({
  vehicleId,
  reparaciones,
  onCreateRepair,
  onUpdateRepair,
  onDeleteRepair,
}) {
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState('Todas');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    fecha: getTodayDate(),
    tarea: '',
    piezas_sustituidas: '',
    estado: 'En curso',
    alumnos: '',
    observaciones: '',
  });

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      fecha: getTodayDate(),
      tarea: '',
      piezas_sustituidas: '',
      estado: 'En curso',
      alumnos: '',
      observaciones: '',
    });
    setShowForm(true);
  };

  const openEditForm = (rep) => {
    setEditingId(rep.id);
    setForm({
      fecha: rep.fecha || getTodayDate(),
      tarea: rep.tarea || '',
      piezas_sustituidas: rep.piezas_sustituidas || '',
      estado: rep.estado || 'Pendiente',
      alumnos: rep.alumnos || '',
      observaciones: rep.observaciones || '',
    });
    setShowForm(true);
  };

  const filteredRepairs = useMemo(() => {
    if (statusFilter === 'Todas') return reparaciones;
    return reparaciones.filter((r) => r.estado === statusFilter);
  }, [reparaciones, statusFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.tarea.trim()) {
      showToast('Indica la tarea o reparación realizada.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        await onUpdateRepair(editingId, form);
        showToast('Intervención actualizada.');
      } else {
        await onCreateRepair({
          ...form,
          vehiculo_id: vehicleId,
        });
        showToast('Intervención registrada en el historial.');
      }
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      showToast(err?.message || 'Error al guardar la intervención.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickStatusChange = async (repId, newStatus) => {
    try {
      await onUpdateRepair(repId, { estado: newStatus });
      showToast(`Estado actualizado a "${newStatus}".`);
    } catch (err) {
      showToast(err?.message || 'Error al actualizar el estado.', 'error');
    }
  };

  const handleDelete = async (rep) => {
    if (!window.confirm('¿Eliminar esta intervención del historial de trazabilidad?')) {
      return;
    }
    try {
      await onDeleteRepair(rep.id);
      showToast('Intervención eliminada.', 'info');
    } catch (err) {
      showToast(err?.message || 'No se pudo eliminar.', 'error');
    }
  };

  return (
    <div className="space-y-5">
      {/* Cabecera y filtros */}
      <div className="workshop-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">
              Historial de reparaciones e intervenciones ({filteredRepairs.length})
            </h2>
            <p className="text-sm text-slate-400">
              Trazabilidad cronológica por alumnado, piezas sustituidas y observaciones técnicas
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateForm}
            className="workshop-btn-primary"
          >
            <Plus className="w-5 h-5" />
            <span>Registrar Intervención</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {['Todas', ...ESTADOS_REPARACION].map((opt) => (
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
      </div>

      {/* Formulario creación / edición */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="workshop-card p-4 sm:p-6 space-y-4 border-amber-500/40"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-400" />
              <span>
                {editingId ? 'Editar intervención' : 'Nueva intervención en taller'}
              </span>
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-w-[40px] min-h-[40px] rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Fecha
              </label>
              <input
                type="date"
                className="workshop-input"
                value={form.fecha}
                onChange={(e) => setForm((p) => ({ ...p, fecha: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Estado de la tarea
              </label>
              <select
                className="workshop-input"
                value={form.estado}
                onChange={(e) => setForm((p) => ({ ...p, estado: e.target.value }))}
              >
                {ESTADOS_REPARACION.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Alumno/s responsables
              </label>
              <input
                type="text"
                className="workshop-input"
                placeholder="Ej. Brais F., Uxía V. (2º CS)"
                value={form.alumnos}
                onChange={(e) => setForm((p) => ({ ...p, alumnos: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Tarea / Reparación realizada *
            </label>
            <textarea
              rows={2}
              className="workshop-input min-h-[80px]"
              placeholder="Describe el procedimiento realizado..."
              value={form.tarea}
              onChange={(e) => setForm((p) => ({ ...p, tarea: e.target.value }))}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Piezas sustituidas (separadas por comas)
            </label>
            <input
              type="text"
              className="workshop-input"
              placeholder="Ej. Filtro aceite, Correa distribución, Sensor CKP"
              value={form.piezas_sustituidas}
              onChange={(e) =>
                setForm((p) => ({ ...p, piezas_sustituidas: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Observaciones técnicas (pares de apriete, valores medidos, purgado...)
            </label>
            <textarea
              rows={2}
              className="workshop-input min-h-[84px]"
              placeholder="Ej. Apriete culata 40 Nm + 90º + 90º. Comprobado con osciloscopio."
              value={form.observaciones}
              onChange={(e) =>
                setForm((p) => ({ ...p, observaciones: e.target.value }))
              }
            />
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
              <Save className="w-5 h-5" />
              <span>
                {submitting
                  ? 'Guardando...'
                  : editingId
                    ? 'Guardar cambios'
                    : 'Guardar intervención'}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* Timeline cronológico */}
      {filteredRepairs.length === 0 ? (
        <div className="workshop-card p-8 text-center space-y-2">
          <ClipboardList className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-base font-bold text-white">
            Sin intervenciones registradas para este filtro
          </p>
          <p className="text-sm text-slate-400">
            Pulsa «Registrar Intervención» para añadir el primer parte de trabajo.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRepairs.map((rep) => {
            const parts = String(rep.piezas_sustituidas || '')
              .split(/[,;\n]+/)
              .map((p) => p.trim())
              .filter(Boolean);

            return (
              <div
                key={rep.id}
                className="workshop-card p-4 sm:p-5 space-y-4 border-l-4 border-l-amber-500"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-slate-200">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {rep.fecha}
                    </span>
                    <RepairStatusBadge estado={rep.estado} />
                    {rep.alumnos && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 text-xs font-semibold text-slate-200">
                        <User className="w-3.5 h-3.5 text-sky-400" />
                        {rep.alumnos}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(rep)}
                      className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Editar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(rep)}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-rose-950/70 border border-slate-700 hover:border-rose-500/50 text-slate-400 hover:text-rose-300"
                      aria-label="Eliminar intervención"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {rep.tarea}
                </h3>

                {parts.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5 text-amber-400" />
                      Piezas sustituidas
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {parts.map((part, idx) => (
                        <span
                          key={`${rep.id}-part-${idx}`}
                          className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-200"
                        >
                          {part}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {rep.observaciones && (
                  <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-300 leading-relaxed">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Observaciones técnicas
                    </span>
                    {rep.observaciones}
                  </div>
                )}

                {/* Cambio rápido de estado */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                  <span className="text-xs font-semibold text-slate-400 mr-1">
                    Cambiar estado:
                  </span>
                  {ESTADOS_REPARACION.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleQuickStatusChange(rep.id, st)}
                      className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold transition-colors ${
                        rep.estado === st
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
