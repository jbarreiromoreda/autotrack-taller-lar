import { useEffect, useMemo, useState } from 'react';
import {
  Battery,
  Check,
  Disc,
  Droplets,
  Edit3,
  FileText,
  Gauge,
  MapPin,
  Save,
  X,
} from 'lucide-react';
import {
  OPCIONES_CHEQUEO,
  UBICACIONES_SUGERIDAS,
} from '../constants/workshop';
import {
  MARCAS_VEHICULO,
  getEngineCodeOptions,
  getModelOptions,
  getVersionOptions,
} from '../data/vehicleCatalog';
import SmartCombobox from './SmartCombobox';
import { useToast } from '../context/ToastContext';

const CHECK_CARDS = [
  {
    key: 'liquidos',
    statusField: 'chequeo_liquidos',
    noteField: 'chequeo_liquidos_nota',
    title: 'Nivel de líquidos',
    subtitle: 'Aceite, refrigerante y frenos',
    placeholder: 'Ej. Aceite OK / Refrigerante algo bajo',
    icon: Droplets,
    options: OPCIONES_CHEQUEO.liquidos,
  },
  {
    key: 'bateria',
    statusField: 'chequeo_bateria',
    noteField: 'chequeo_bateria_nota',
    title: 'Estado de batería',
    subtitle: 'Tensión en reposo y carga',
    placeholder: 'Ej. 12.6 V en reposo / 14.2 V carga',
    icon: Battery,
    options: OPCIONES_CHEQUEO.bateria,
  },
  {
    key: 'neumaticos',
    statusField: 'chequeo_neumaticos',
    noteField: 'chequeo_neumaticos_nota',
    title: 'Estado de neumáticos',
    subtitle: 'Dibujo, desgaste y presión',
    placeholder: 'Ej. 5.5 mm / Desgaste interior del.',
    icon: Disc,
    options: OPCIONES_CHEQUEO.neumaticos,
  },
];

function getOptionButtonStyle(selected, tone) {
  if (!selected) {
    return 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800';
  }
  if (tone === 'emerald') {
    return 'bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-sm shadow-emerald-500/20';
  }
  if (tone === 'amber') {
    return 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-sm shadow-amber-500/20';
  }
  return 'bg-rose-500/20 border-rose-400 text-rose-200 shadow-sm shadow-rose-500/20';
}

export default function VehicleSpecsTab({ vehicle, onUpdate }) {
  const { showToast } = useToast();
  const [editingSpecs, setEditingSpecs] = useState(false);
  const [savingSpecs, setSavingSpecs] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);

  const [specsForm, setSpecsForm] = useState({
    marca: vehicle.marca || '',
    modelo: vehicle.modelo || '',
    version: vehicle.version || '',
    matricula: vehicle.matricula || '',
    vin: vehicle.vin || '',
    codigo_motor: vehicle.codigo_motor || '',
    anio: vehicle.anio || '',
    kilometraje: vehicle.kilometraje ?? 0,
    color: vehicle.color || '',
    ubicacion: vehicle.ubicacion || '',
  });

  const [checkNotes, setCheckNotes] = useState({
    chequeo_liquidos_nota: vehicle.chequeo_liquidos_nota || '',
    chequeo_bateria_nota: vehicle.chequeo_bateria_nota || '',
    chequeo_neumaticos_nota: vehicle.chequeo_neumaticos_nota || '',
  });

  const [generalNotes, setGeneralNotes] = useState(vehicle.notas_generales || '');

  const modelOptions = useMemo(() => getModelOptions(specsForm.marca), [specsForm.marca]);
  const versionOptions = useMemo(
    () => getVersionOptions(specsForm.marca, specsForm.modelo),
    [specsForm.marca, specsForm.modelo]
  );
  const engineCodeOptions = useMemo(
    () => getEngineCodeOptions(specsForm.marca, specsForm.modelo, specsForm.version),
    [specsForm.marca, specsForm.modelo, specsForm.version]
  );

  useEffect(() => {
    setSpecsForm({
      marca: vehicle.marca || '',
      modelo: vehicle.modelo || '',
      version: vehicle.version || '',
      matricula: vehicle.matricula || '',
      vin: vehicle.vin || '',
      codigo_motor: vehicle.codigo_motor || '',
      anio: vehicle.anio || '',
      kilometraje: vehicle.kilometraje ?? 0,
      color: vehicle.color || '',
      ubicacion: vehicle.ubicacion || '',
    });
    setCheckNotes({
      chequeo_liquidos_nota: vehicle.chequeo_liquidos_nota || '',
      chequeo_bateria_nota: vehicle.chequeo_bateria_nota || '',
      chequeo_neumaticos_nota: vehicle.chequeo_neumaticos_nota || '',
    });
    setGeneralNotes(vehicle.notas_generales || '');
  }, [vehicle]);

  const handleQuickCheckStatus = async (statusField, value, label) => {
    try {
      await onUpdate({ [statusField]: value });
      showToast(`${label} actualizado a "${value}".`);
    } catch (err) {
      showToast(err?.message || 'Error al actualizar el chequeo.', 'error');
    }
  };

  const handleSaveCheckNote = async (noteField, title) => {
    try {
      await onUpdate({ [noteField]: checkNotes[noteField] });
      showToast(`Nota de ${title.toLowerCase()} guardada.`);
    } catch (err) {
      showToast(err?.message || 'Error al guardar la nota.', 'error');
    }
  };

  const handleSaveGeneralNotes = async () => {
    setSavingNotes(true);
    try {
      await onUpdate({ notas_generales: generalNotes });
      showToast('Notas generales guardadas.');
    } catch (err) {
      showToast(err?.message || 'No se pudieron guardar las notas.', 'error');
    } finally {
      setSavingNotes(false);
    }
  };

  const handleSaveSpecs = async (e) => {
    e.preventDefault();
    if (!specsForm.marca.trim() || !specsForm.modelo.trim() || !specsForm.matricula.trim()) {
      showToast('Marca, modelo y matrícula son obligatorios.', 'error');
      return;
    }

    setSavingSpecs(true);
    try {
      await onUpdate(specsForm);
      setEditingSpecs(false);
      showToast('Ficha técnica actualizada correctamente.');
    } catch (err) {
      showToast(err?.message || 'Error al guardar la ficha técnica.', 'error');
    } finally {
      setSavingSpecs(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Chequeo rápido de estado */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-bold text-white">Chequeo rápido de estado</h2>
          <p className="text-sm text-slate-400">
            Control táctil inmediato de líquidos, batería y neumáticos en el elevador
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {CHECK_CARDS.map((card) => {
            const Icon = card.icon;
            const currentValue = vehicle[card.statusField] || card.options[0].value;
            const noteDirty =
              checkNotes[card.noteField] !== (vehicle[card.noteField] || '');

            return (
              <div key={card.key} className="workshop-card p-4 sm:p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{card.title}</h3>
                      <p className="text-xs text-slate-400">{card.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {card.options.map((opt) => {
                    const isSelected = currentValue === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          handleQuickCheckStatus(
                            card.statusField,
                            opt.value,
                            card.title
                          )
                        }
                        className={`min-h-[48px] px-2 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1 ${getOptionButtonStyle(
                          isSelected,
                          opt.tone
                        )}`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    className="workshop-input text-sm py-2 min-h-[44px]"
                    placeholder={card.placeholder}
                    value={checkNotes[card.noteField]}
                    onChange={(e) =>
                      setCheckNotes((prev) => ({
                        ...prev,
                        [card.noteField]: e.target.value,
                      }))
                    }
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveCheckNote(card.noteField, card.title)}
                    className={`min-w-[48px] min-h-[44px] px-3 rounded-xl border font-semibold text-sm flex items-center justify-center transition-colors ${
                      noteDirty
                        ? 'bg-amber-500 text-slate-950 border-amber-400 hover:bg-amber-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                    title="Guardar nota de chequeo"
                    aria-label={`Guardar nota de ${card.title}`}
                  >
                    <Save className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Notas generales */}
      <section className="workshop-card p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">Notas generales del vehículo</h2>
          </div>
          <button
            type="button"
            onClick={handleSaveGeneralNotes}
            disabled={savingNotes}
            className="workshop-btn-secondary min-h-[44px] text-sm"
          >
            <Save className="w-4 h-4 text-amber-400" />
            <span>{savingNotes ? 'Guardando...' : 'Guardar notas'}</span>
          </button>
        </div>

        <textarea
          rows={3}
          className="workshop-input min-h-[96px]"
          placeholder="Observaciones generales del profesorado o alumnado, precauciones de seguridad, estado general..."
          value={generalNotes}
          onChange={(e) => setGeneralNotes(e.target.value)}
        />
      </section>

      {/* Ficha técnica e identificación */}
      <section className="workshop-card p-4 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-white">
              Ficha técnica e identificación
            </h2>
            <p className="text-sm text-slate-400">
              Datos identificativos, motorización, kilometraje y ubicación en el taller
            </p>
          </div>

          {!editingSpecs && (
            <button
              type="button"
              onClick={() => setEditingSpecs(true)}
              className="workshop-btn-primary"
            >
              <Edit3 className="w-5 h-5" />
              <span>Editar ficha</span>
            </button>
          )}
        </div>

        {!editingSpecs ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <SpecField label="Marca" value={vehicle.marca} />
            <SpecField label="Modelo" value={vehicle.modelo} />
            <SpecField label="Versión" value={vehicle.version || '—'} />
            <SpecField label="Matrícula" value={vehicle.matricula} mono />
            <SpecField label="Número de bastidor (VIN)" value={vehicle.vin || '—'} mono />
            <SpecField label="Código de motor" value={vehicle.codigo_motor || '—'} mono />
            <SpecField label="Año" value={vehicle.anio ? String(vehicle.anio) : '—'} />
            <SpecField
              label="Kilometraje"
              value={`${Number(vehicle.kilometraje || 0).toLocaleString('es-ES')} km`}
              icon={Gauge}
            />
            <SpecField label="Color" value={vehicle.color || '—'} />
            <SpecField
              label="Ubicación en taller"
              value={vehicle.ubicacion || 'Sin asignar'}
              icon={MapPin}
              highlight
            />
          </div>
        ) : (
          <form onSubmit={handleSaveSpecs} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <SmartCombobox
                label="Marca *"
                value={specsForm.marca}
                onChange={(v) => setSpecsForm((p) => ({ ...p, marca: v }))}
                options={MARCAS_VEHICULO}
                required
              />
              <SmartCombobox
                label="Modelo *"
                value={specsForm.modelo}
                onChange={(v) => setSpecsForm((p) => ({ ...p, modelo: v }))}
                options={modelOptions}
                required
              />
              <SmartCombobox
                label="Versión"
                value={specsForm.version}
                onChange={(v) => setSpecsForm((p) => ({ ...p, version: v }))}
                options={versionOptions}
              />
              <InputField
                label="Matrícula *"
                value={specsForm.matricula}
                onChange={(v) => setSpecsForm((p) => ({ ...p, matricula: v }))}
                mono
                required
              />
              <InputField
                label="Número de bastidor (VIN)"
                value={specsForm.vin}
                onChange={(v) => setSpecsForm((p) => ({ ...p, vin: v }))}
                mono
                maxLength={17}
              />
              <SmartCombobox
                label="Código de motor"
                value={specsForm.codigo_motor}
                onChange={(v) => setSpecsForm((p) => ({ ...p, codigo_motor: v }))}
                options={engineCodeOptions}
                mono
                uppercase
              />
              <InputField
                label="Año"
                type="number"
                value={specsForm.anio}
                onChange={(v) => setSpecsForm((p) => ({ ...p, anio: v }))}
              />
              <InputField
                label="Kilometraje (km)"
                type="number"
                value={specsForm.kilometraje}
                onChange={(v) => setSpecsForm((p) => ({ ...p, kilometraje: v }))}
              />
              <InputField
                label="Color"
                value={specsForm.color}
                onChange={(v) => setSpecsForm((p) => ({ ...p, color: v }))}
              />
              <div className="sm:col-span-2 lg:col-span-3">
                <SmartCombobox
                  label="Ubicación en el taller (elevador / puesto)"
                  value={specsForm.ubicacion}
                  onChange={(v) => setSpecsForm((p) => ({ ...p, ubicacion: v }))}
                  options={UBICACIONES_SUGERIDAS}
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingSpecs(false)}
                className="workshop-btn-secondary"
              >
                <X className="w-5 h-5" />
                <span>Cancelar</span>
              </button>
              <button
                type="submit"
                disabled={savingSpecs}
                className="workshop-btn-primary"
              >
                <Save className="w-5 h-5" />
                <span>{savingSpecs ? 'Guardando...' : 'Guardar cambios'}</span>
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

function SpecField({ label, value, mono = false, icon: Icon, highlight = false }) {
  return (
    <div
      className={`p-3.5 rounded-xl border ${
        highlight
          ? 'bg-amber-500/10 border-amber-500/30'
          : 'bg-slate-950/80 border-slate-800'
      }`}
    >
      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
        {label}
      </span>
      <div className="flex items-center gap-2">
        {Icon && (
          <Icon
            className={`w-4 h-4 shrink-0 ${
              highlight ? 'text-amber-400' : 'text-slate-400'
            }`}
          />
        )}
        <span
          className={`text-base font-bold break-all ${
            mono ? 'font-mono tracking-wide' : ''
          } ${highlight ? 'text-amber-200' : 'text-slate-100'}`}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = 'text',
  mono = false,
  required = false,
  maxLength,
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        className={`workshop-input ${mono ? 'font-mono uppercase' : ''}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        maxLength={maxLength}
      />
    </div>
  );
}
