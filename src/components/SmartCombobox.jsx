import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';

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

  const filteredOptions = useMemo(() => {
    const q = String(value || '').trim().toLowerCase();
    if (!q) return normalizedOptions.slice(0, 14);

    const exactMatch = normalizedOptions.some(
      (o) => o.value.toLowerCase() === q
    );
    if (exactMatch) return normalizedOptions.slice(0, 14);

    return normalizedOptions
      .filter(
        (o) =>
          o.value.toLowerCase().includes(q) ||
          o.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [normalizedOptions, value]);

  const isCustomValue =
    Boolean(String(value || '').trim()) &&
    !normalizedOptions.some(
      (o) => o.value.toLowerCase() === String(value || '').trim().toLowerCase()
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

      {open && (filteredOptions.length > 0 || isCustomValue) && (
        <div className="absolute z-50 left-0 right-0 mt-1.5 max-h-64 overflow-y-auto rounded-xl bg-slate-900 border border-slate-700 shadow-2xl shadow-black/60 divide-y divide-slate-800/70">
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

          {filteredOptions.map((opt) => (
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
        </div>
      )}
    </div>
  );
}
