import { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Download,
  Image as ImageIcon,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CATEGORIAS_FOTO } from '../constants/workshop';
import { compressImageFile } from '../utils/imageCompression';
import { useToast } from '../context/ToastContext';

export default function VehiclePhotosTab({
  vehicleId,
  fotos,
  onUploadPhoto,
  onDeletePhoto,
}) {
  const { showToast } = useToast();
  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const [categoria, setCategoria] = useState('Antes');
  const [descripcion, setDescripcion] = useState('');
  const [filterCat, setFilterCat] = useState('Todas');
  const [uploading, setUploading] = useState(false);
  const [lightboxFoto, setLightboxFoto] = useState(null);

  const filteredFotos = useMemo(() => {
    if (filterCat === 'Todas') return fotos;
    return fotos.filter((f) => f.categoria === filterCat);
  }, [fotos, filterCat]);

  const handleFileSelected = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploading(true);
    try {
      const compressed = await compressImageFile(file);
      await onUploadPhoto({
        vehiculoId: vehicleId,
        categoria,
        descripcion: descripcion.trim() || `${categoria} · ${new Date().toLocaleDateString('es-ES')}`,
        dataUrl: compressed.dataUrl,
        blob: compressed.blob,
        filename: compressed.filename,
      });
      setDescripcion('');
      showToast('Foto guardada en la galería del vehículo.');
    } catch (err) {
      showToast(err?.message || 'Error al subir la fotografía.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (foto) => {
    if (!window.confirm('¿Eliminar esta fotografía de la galería del vehículo?')) {
      return;
    }
    try {
      await onDeletePhoto(foto);
      if (lightboxFoto?.id === foto.id) {
        setLightboxFoto(null);
      }
      showToast('Fotografía eliminada.', 'info');
    } catch (err) {
      showToast(err?.message || 'No se pudo eliminar la foto.', 'error');
    }
  };

  return (
    <div className="space-y-5">
      {/* Barra de captura y subida */}
      <div className="workshop-card p-4 sm:p-5 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            Galería fotográfica del vehículo ({fotos.length})
          </h2>
          <p className="text-sm text-slate-400">
            Captura directamente con la cámara del móvil o sube esquemas e imágenes de piezas
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Categoría de la foto
            </label>
            <select
              className="workshop-input"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              {CATEGORIAS_FOTO.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Descripción breve (opcional)
            </label>
            <input
              type="text"
              className="workshop-input"
              placeholder="Ej. Desgaste pastilla interior izquierda"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>
        </div>

        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileSelected}
        />
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelected}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            disabled={uploading}
            onClick={() => cameraInputRef.current?.click()}
            className="workshop-btn-primary"
          >
            <Camera className="w-5 h-5" />
            <span>{uploading ? 'Procesando imagen...' : 'Hacer foto (Cámara)'}</span>
          </button>

          <button
            type="button"
            disabled={uploading}
            onClick={() => galleryInputRef.current?.click()}
            className="workshop-btn-secondary"
          >
            <Upload className="w-5 h-5 text-amber-400" />
            <span>Subir desde galería</span>
          </button>
        </div>
      </div>

      {/* Filtros por categoría */}
      <div className="flex flex-wrap gap-2">
        {['Todas', ...CATEGORIAS_FOTO].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCat(cat)}
            className={`min-h-[44px] px-4 rounded-xl border text-sm font-bold transition-colors ${
              filterCat === cat
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cuadrícula de fotos */}
      {filteredFotos.length === 0 ? (
        <div className="workshop-card p-8 text-center space-y-2">
          <ImageIcon className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-base font-bold text-white">
            No hay fotografías en esta categoría
          </p>
          <p className="text-sm text-slate-400">
            Usa «Hacer foto (Cámara)» para documentar el antes, el después o piezas dañadas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFotos.map((foto) => (
            <div
              key={foto.id}
              className="workshop-card overflow-hidden flex flex-col group"
            >
              <button
                type="button"
                onClick={() => setLightboxFoto(foto)}
                className="relative aspect-[16/10] bg-slate-950 overflow-hidden text-left"
              >
                <img
                  src={foto.url}
                  alt={foto.descripcion || foto.categoria}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/85 border border-slate-700 text-xs font-bold text-amber-300">
                  {foto.categoria}
                </span>
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <p className="text-sm font-medium text-slate-200 line-clamp-2">
                  {foto.descripcion || 'Sin descripción'}
                </p>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                  <span className="text-xs text-slate-500">
                    {new Date(foto.created_at).toLocaleDateString('es-ES')}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(foto)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-rose-950/70 text-slate-400 hover:text-rose-300 transition-colors"
                    aria-label="Eliminar foto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Visor Lightbox */}
      {lightboxFoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="w-full max-w-4xl workshop-card overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800">
              <div className="min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {lightboxFoto.categoria}
                </span>
                <p className="text-sm font-semibold text-white truncate">
                  {lightboxFoto.descripcion || 'Fotografía de taller'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={lightboxFoto.url}
                  download={`foto-${lightboxFoto.id}.jpg`}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
                  aria-label="Descargar imagen"
                >
                  <Download className="w-5 h-5" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxFoto(null)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
                  aria-label="Cerrar visor"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="bg-slate-950 p-3 flex items-center justify-center max-h-[78vh]">
              <img
                src={lightboxFoto.url}
                alt={lightboxFoto.descripcion || lightboxFoto.categoria}
                className="max-h-[72vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
