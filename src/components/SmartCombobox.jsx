import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';

function normalizeSearch(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export default function SmartCombobox({
  label,
  value,
  onChange,
  options = [],
  placeholder = '',
  required = false,
  mono = false,
  uppercase = false,
  helperText = '',
  maxVisible = 40,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const normalizedOptions = useMemo(() => {
    return options.map((opt) =>
      typeof opt === 'string'
        ? { value: opt, subtitle: '', badge: '' }
        : {
            value: opt.value || '',
            subtitle: opt.subtitle || '',
            badge: opt.badge || '',
          }
    );
  }, [options]);

  const { visibleOptions, totalMatches } = useMemo(() => {
    const q = normalizeSearch(value);
    if (!q) {
      return {
        visibleOptions: normalizedOptions.slice(0, maxVisible),
        totalMatches: normalizedOptions.length,
      };
    }

    const exactMatch = normalizedOptions.some(
      (o) => normalizeSearch(o.value) === q
    );
    if (exactMatch) {
      return {
        visibleOptions: normalizedOptions.slice(0, maxVisible),
        totalMatches: normalizedOptions.length,
      };
    }

    const matched = normalizedOptions.filter(
      (o) =>
        normalizeSearch(o.value).includes(q) ||
        normalizeSearch(o.subtitle).includes(q)
    );

    return {
      visibleOptions: matched.slice(0, maxVisible),
      totalMatches: matched.length,
    };
  }, [normalizedOptions, value, maxVisible]);

  const isCustomValue =
    Boolean(String(value || '').trim()) &&
    !normalizedOptions.some(
      (o) => normalizeSearch(o.value) === normalizeSearch(value)
    );

  const handleSelect = (val) => {
    onChange(val);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type="text"
          className={`workshop-input pr-20 ${mono ? 'font-mono' : ''} ${
            uppercase ? 'uppercase' : ''
          }`}
          placeholder={placeholder}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          required={required}
          autoComplete="off"
        />

        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {value && (
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange('');
                setOpen(true);
              }}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label={`Limpiar ${label || 'campo'}`}
              tabIndex={-1}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              setOpen((prev) => !prev);
            }}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800"
            aria-label={`Mostrar sugerencias de ${label || 'campo'}`}
            tabIndex={-1}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {helperText && (
        <p className="mt-1 text-[11px] text-slate-400">{helperText}</p>
      )}

      {open && (visibleOptions.length > 0 || isCustomValue) && (
        <div className="absolute z-50 left-0 right-0 mt-1.5 max-h-72 overflow-y-auto rounded-xl bg-slate-900 border border-slate-700 shadow-2xl shadow-black/60 divide-y divide-slate-800/70">
          {isCustomValue && (
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(String(value).trim());
              }}
              className="w-full px-4 py-2.5 text-left text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 flex items-center justify-between gap-2"
            >
              <span>Usar texto personalizado: «{String(value).trim()}»</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-[10px] uppercase">
                Manual
              </span>
            </button>
          )}

          {visibleOptions.map((opt) => (
            <button
              key={`${opt.value}-${opt.subtitle}`}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(opt.value);
              }}
              className="w-full px-4 py-2.5 text-left hover:bg-slate-800 transition-colors flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p
                  className={`text-sm font-bold text-slate-100 truncate ${
                    mono ? 'font-mono' : ''
                  }`}
                >
                  {opt.value}
                </p>
                {opt.subtitle && (
                  <p className="text-xs text-slate-400 truncate">{opt.subtitle}</p>
                )}
              </div>
              {opt.badge && (
                <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-[10px] font-bold text-amber-300 shrink-0">
                  {opt.badge}
                </span>
              )}
            </button>
          ))}

          {totalMatches > visibleOptions.length && (
            <div className="px-4 py-2 text-[11px] text-slate-400 bg-slate-950/80 text-center">
              Mostrando {visibleOptions.length} de {totalMatches} — escribe para filtrar o introduce tu propio texto
            </div>
          )}
        </div>
      )}
    </div>
  );
}
