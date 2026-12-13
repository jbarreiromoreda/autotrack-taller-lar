import { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Download, Info, Printer, X } from 'lucide-react';
import LicensePlate from './LicensePlate';
import { useToast } from '../context/ToastContext';
import { isDemoMode } from '../services/dataService';
import { encodeVehicleSharePayload } from '../utils/qrShare';

export default function QRModal({ vehicle, onClose }) {
  const { showToast } = useToast();
  const qrContainerRef = useRef(null);

  if (!vehicle) return null;

  const demo = isDemoMode();
  const vehiclePath = `/vehiculo/${encodeURIComponent(vehicle.id)}`;
  const sharePayload = demo ? encodeVehicleSharePayload(vehicle) : '';
  const fullUrl =
    demo && sharePayload
      ? `${window.location.origin}${vehiclePath}?d=${sharePayload}`
      : `${window.location.origin}${vehiclePath}`;

  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  const handlePrint = () => {
    window.print();
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      showToast('Enlace del vehículo copiado al portapapeles.');
    } catch {
      showToast('No se pudo copiar el enlace automáticamente.', 'error');
    }
  };

  const handleDownloadSvg = () => {
    const svgElement = qrContainerRef.current?.querySelector('svg');
    if (!svgElement) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `QR-${vehicle.matricula.replace(/\s+/g, '_')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Código QR descargado en formato SVG.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-xl workshop-card p-5 sm:p-6 space-y-5 my-auto">
        <div className="no-print flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">
              Etiqueta QR para Salpicadero
            </h2>
            <p className="text-sm text-slate-400">
              Imprime y plastifica esta tarjeta para escanearla desde el elevador
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[48px] min-h-[48px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
            aria-label="Cerrar modal QR"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tarjeta imprimible */}
        <div className="qr-print-sheet rounded-2xl bg-white text-slate-950 p-6 border-2 border-dashed border-slate-400 shadow-inner">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-full flex items-center justify-between border-b border-slate-200 pb-3 text-left">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  CS Automoción · Colegio Lar
                </p>
                <p className="text-sm font-extrabold text-slate-900">
                  Trazabilidad de Vehículo
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-bold">
                {vehicle.ubicacion || 'Taller'}
              </span>
            </div>

            <LicensePlate matricula={vehicle.matricula} size="lg" />

            <div>
              <h3 className="text-xl font-extrabold text-slate-950">
                {vehicle.marca} {vehicle.modelo}
              </h3>
              {vehicle.version && (
                <p className="text-sm font-medium text-slate-600">
                  {vehicle.version}
                </p>
              )}
            </div>

            <div
              ref={qrContainerRef}
              className="p-3 rounded-2xl bg-white border-2 border-slate-900"
            >
              <QRCodeSVG
                value={fullUrl}
                size={demo ? 210 : 200}
                level={demo ? 'L' : 'M'}
                includeMargin={true}
                bgColor="#ffffff"
                fgColor="#020617"
              />
            </div>

            <div className="w-full grid grid-cols-2 gap-2 text-left bg-slate-100 rounded-xl p-3 text-xs">
              <div>
                <span className="text-slate-500 block">Bastidor (VIN)</span>
                <span className="font-mono font-bold text-slate-900 break-all">
                  {vehicle.vin || 'No registrado'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Código Motor</span>
                <span className="font-mono font-bold text-slate-900">
                  {vehicle.codigo_motor || 'No registrado'}
                </span>
              </div>
            </div>

            <p className="text-[11px] font-mono text-slate-500 break-all">
              {window.location.origin}
              {vehiclePath}
            </p>
          </div>
        </div>

        <div className="no-print space-y-2.5">
          {demo ? (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs text-sky-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
              <p>
                <strong>Modo Demo activo:</strong> este QR incluye los datos básicos del
                coche para que otro móvil lo importe automáticamente al escanearlo. Para
                compartir averías, reparaciones y fotos en tiempo real entre dispositivos,
                conecta Supabase.
              </p>
            </div>
          ) : (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              <p>
                <strong>Supabase conectado:</strong> cualquier dispositivo del taller que
                escanee este QR cargará la ficha completa sincronizada desde la base de datos.
              </p>
            </div>
          )}

          {isLocalhost && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <p>
                Estás accediendo desde <code>localhost</code>. Para que los móviles del
                taller abran la ficha al escanear el QR, abre la app usando la IP local del
                ordenador (ej. <code>http://192.168.x.x:5173</code>) o su dominio desplegado.
              </p>
            </div>
          )}
        </div>

        <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="workshop-btn-primary"
          >
            <Printer className="w-5 h-5" />
            <span>Imprimir QR</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="workshop-btn-secondary"
          >
            <Download className="w-5 h-5" />
            <span>Descargar SVG</span>
          </button>
          <button
            type="button"
            onClick={handleCopyUrl}
            className="workshop-btn-secondary"
          >
            <Copy className="w-5 h-5" />
            <span>Copiar enlace</span>
          </button>
        </div>
      </div>
    </div>
  );
}
