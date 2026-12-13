import { useMemo, useState } from 'react';
import { Car, Plus, Sparkles, X } from 'lucide-react';
import {
  ESTADOS_VEHICULO,
  UBICACIONES_SUGERIDAS,
} from '../constants/workshop';
import {
  MARCAS_VEHICULO,
  getEngineCodeOptions,
  getModelOptions,
  getVersionOptions,
} from '../data/vehicleCatalog';
import SmartCombobox from './SmartCombobox';

const INITIAL_FORM = {
  marca: '',
  modelo: '',
  version: '',
  matricula: '',
  vin: '',
  codigo_motor: '',
  anio: new Date().getFullYear(),
  kilometraje: '',
  color: '',
  ubicacion: 'Elevador 1 (2 columnas)',
  estado: 'En reparación',
  notas_generales: '',
};

export default function NewVehicleModal({
  onClose,
  onCreate,
  forcedId = '',
  title = 'Nuevo Vehículo en Taller',
  subtitle = 'Selector inteligente con sugerencias o escritura libre manual',
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const modelOptions = useMemo(() => getModelOptions(form.marca), [form.marca]);
  const versionOptions = useMemo(
    () => getVersionOptions(form.marca, form.modelo),
    [form.marca, form.modelo]
  );
  const engineCodeOptions = useMemo(
    () => getEngineCodeOptions(form.marca, form.modelo, form.version),
    [form.marca, form.modelo, form.version]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.marca.trim() || !form.modelo.trim() || !form.matricula.trim()) {
      setError('Marca, modelo y matrícula son obligatorios.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onCreate(form, { forcedId });
      onClose();
    } catch (err) {
      setError(err?.message || 'No se pudo registrar el vehículo.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-2xl workshop-card p-5 sm:p-6 space-y-5 my-auto">
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{title}</h2>
              <p className="text-sm text-slate-400">{subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[48px] min-h-[48px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
            aria-label="Cerrar formulario"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Elige Marca y Modelo para filtrar en cascada motorizaciones y códigos de motor
            reales (1990–2026). También puedes escribir cualquier valor personalizado a mano.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/50 text-sm text-rose-200 font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SmartCombobox
              label="Marca *"
              value={form.marca}
              onChange={(val) => handleChange('marca', val)}
              options={MARCAS_VEHICULO}
              placeholder="Elige o escribe una marca (ej. SEAT)"
              required
            />

            <SmartCombobox
              label="Modelo *"
              value={form.modelo}
              onChange={(val) => handleChange('modelo', val)}
              options={modelOptions}
              placeholder={
                form.marca
                  ? `Modelos de ${form.marca} o escribe manual`
                  : 'Elige o escribe el modelo'
              }
              helperText={
                form.marca && modelOptions.length > 0
                  ? `${modelOptions.length} modelos sugeridos para ${form.marca}`
                  : ''
              }
              required
            />

            <SmartCombobox
              label="Versión / Motorización"
              value={form.version}
              onChange={(val) => handleChange('version', val)}
              options={versionOptions}
              placeholder="Ej. 1.9 TDI, 1.6 HDi, 1.5 dCi..."
              helperText={
                form.modelo
                  ? `Motorizaciones priorizadas para ${form.marca ? `${form.marca} ` : ''}${form.modelo}`
                  : ''
              }
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Matrícula *
              </label>
              <input
                type="text"
                className="workshop-input font-mono uppercase"
                placeholder="Ej. 4821 KLM"
                value={form.matricula}
                onChange={(e) => handleChange('matricula', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Bastidor (VIN)
              </label>
              <input
                type="text"
                className="workshop-input font-mono uppercase"
                placeholder="17 caracteres"
                maxLength={17}
                value={form.vin}
                onChange={(e) => handleChange('vin', e.target.value)}
              />
            </div>

            <SmartCombobox
              label="Código de motor"
              value={form.codigo_motor}
              onChange={(val) => handleChange('codigo_motor', val)}
              options={engineCodeOptions}
              placeholder="Ej. BXE, DDYA, K9K, DV6TED4..."
              mono
              uppercase
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Año
              </label>
              <input
                type="number"
                className="workshop-input"
                min="1960"
                max="2035"
                value={form.anio}
                onChange={(e) => handleChange('anio', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Kilometraje (km)
              </label>
              <input
                type="number"
                className="workshop-input"
                min="0"
                placeholder="Ej. 142000"
                value={form.kilometraje}
                onChange={(e) => handleChange('kilometraje', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Color
              </label>
              <input
                type="text"
                className="workshop-input"
                placeholder="Ej. Gris Magnetic"
                value={form.color}
                onChange={(e) => handleChange('color', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Estado inicial
              </label>
              <select
                className="workshop-input"
                value={form.estado}
                onChange={(e) => handleChange('estado', e.target.value)}
              >
                {ESTADOS_VEHICULO.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <SmartCombobox
            label="Ubicación en el taller (elevador / puesto)"
            value={form.ubicacion}
            onChange={(val) => handleChange('ubicacion', val)}
            options={UBICACIONES_SUGERIDAS}
            placeholder="Selecciona o escribe un puesto"
          />

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Notas iniciales del taller
            </label>
            <textarea
              rows={2}
              className="workshop-input min-h-[84px]"
              placeholder="Motivo de entrada, prácticas asignadas, precauciones..."
              value={form.notas_generales}
              onChange={(e) => handleChange('notas_generales', e.target.value)}
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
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
              <span>{submitting ? 'Guardando...' : 'Dar de alta vehículo'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
