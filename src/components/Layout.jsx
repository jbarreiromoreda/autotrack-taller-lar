import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Car,
  Database,
  Download,
  Info,
  RotateCcw,
  Upload,
  Wrench,
  X,
} from 'lucide-react';
import {
  exportDemoDataJson,
  importDemoDataJson,
  isDemoMode,
  resetDemoData,
} from '../services/dataService';
import { useToast } from '../context/ToastContext';

export default function Layout({ children }) {
  const [showInfoModal, setShowInfoModal] = useState(false);
  const importInputRef = useRef(null);
  const { showToast } = useToast();
  const demo = isDemoMode();

  const handleResetDemo = () => {
    if (
      window.confirm(
        '¿Restaurar todos los vehículos, averías, reparaciones y fotos de demostración originales?'
      )
    ) {
      resetDemoData();
      showToast('Datos de demostración restaurados correctamente.', 'info');
      setShowInfoModal(false);
      window.location.href = '/';
    }
  };

  const handleExportDemo = () => {
    try {
      const json = exportDemoDataJson();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `autotrack-colegio-lar-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('Copia de seguridad descargada en JSON.');
    } catch {
      showToast('No se pudo exportar la copia de seguridad.', 'error');
    }
  };

  const handleImportDemo = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const content = await file.text();
      importDemoDataJson(content);
      showToast('Datos importados correctamente en este dispositivo.');
      setShowInfoModal(false);
      window.location.href = '/';
    } catch (err) {
      showToast(err?.message || 'El archivo JSON no es válido.', 'error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <header className="no-print sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 group"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:bg-amber-400 transition-colors shrink-0">
              <Wrench className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-white truncate">
                  AutoTrack Taller
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">
                CS Automoción · Colegio Lar
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sm font-semibold text-slate-200 transition-colors"
            >
              <Car className="w-4 h-4 text-amber-400" />
              <span>Flota del taller</span>
            </Link>

            <button
              type="button"
              onClick={() => setShowInfoModal(true)}
              className={`inline-flex items-center gap-2 min-h-[44px] px-3 sm:px-4 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                demo
                  ? 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
              }`}
            >
              <Database className="w-4 h-4 shrink-0" />
              <span className="hidden xs:inline">
                {demo ? 'Modo Demo (Local)' : 'Supabase Conectado'}
              </span>
              <span className="xs:hidden">{demo ? 'Demo' : 'Supabase'}</span>
              <Info className="w-4 h-4 opacity-75" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7">
        {children}
      </main>

      <footer className="no-print border-t border-slate-900 py-4 px-4 text-center text-xs text-slate-500">
        AutoTrack Taller · Gestión y trazabilidad de vehículos de prácticas · CS Automoción · Colegio Lar
      </footer>

      {showInfoModal && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-lg workshop-card p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                    demo
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-emerald-500/20 text-emerald-400'
                  }`}
                >
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {demo ? 'Modo Demo Activo (localStorage)' : 'Conectado a Supabase'}
                  </h2>
                  <p className="text-sm text-slate-400">
                    Estado de almacenamiento y base de datos
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowInfoModal(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                aria-label="Cerrar ventana"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {demo ? (
              <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                <p>
                  Ahora mismo la aplicación funciona en <strong>Modo Demo local</strong>. Cada
                  navegador o móvil guarda sus propios datos en <code>localStorage</code>, por lo
                  que los vehículos nuevos creados en otro dispositivo solo se sincronizan
                  automáticamente al conectar Supabase (o exportando/importando la copia JSON).
                </p>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <p className="font-semibold text-amber-300">
                    Para conectar tu base de datos Supabase multi-dispositivo:
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-300">
                    <li>
                      Ejecuta el script <code className="text-amber-300">supabase/schema.sql</code> en el SQL Editor de Supabase.
                    </li>
                    <li>
                      Crea un archivo <code className="text-amber-300">.env</code> en la raíz a partir de <code className="text-amber-300">.env.example</code>.
                    </li>
                    <li>
                      Añade <code className="text-amber-300">VITE_SUPABASE_URL</code> y <code className="text-amber-300">VITE_SUPABASE_ANON_KEY</code> y reinicia el servidor.
                    </li>
                  </ol>
                </div>

                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={handleImportDemo}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleExportDemo}
                    className="workshop-btn-secondary text-sm"
                  >
                    <Download className="w-4 h-4 text-amber-400" />
                    <span>Exportar copia (JSON)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="workshop-btn-secondary text-sm"
                  >
                    <Upload className="w-4 h-4 text-sky-400" />
                    <span>Importar copia (JSON)</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-sm text-emerald-200">
                La aplicación está conectada en tiempo real a tu proyecto Supabase (tablas{' '}
                <code>vehiculos</code>, <code>averias</code>, <code>reparaciones</code>,{' '}
                <code>fotos</code> y bucket <code>vehiculos-fotos</code>).
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {demo && (
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="workshop-btn-secondary flex-1 border-rose-500/40 text-rose-300 hover:bg-rose-950/40"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Restaurar datos demo</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowInfoModal(false)}
                className="workshop-btn-primary flex-1"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
