export default function LicensePlate({ matricula, size = 'md' }) {
  const sizes = {
    sm: {
      wrapper: 'h-7 rounded-md border',
      band: 'w-5 text-[10px]',
      text: 'px-2 text-xs tracking-wider',
    },
    md: {
      wrapper: 'h-9 rounded-lg border-2',
      band: 'w-6 text-[11px]',
      text: 'px-2.5 text-sm tracking-widest',
    },
    lg: {
      wrapper: 'h-11 rounded-lg border-2',
      band: 'w-7 text-xs',
      text: 'px-3.5 text-lg tracking-widest',
    },
  };

  const s = sizes[size] || sizes.md;

  return (
    <span
      className={`inline-flex items-stretch overflow-hidden bg-slate-100 border-slate-900 text-slate-950 font-mono font-extrabold shadow-sm select-all ${s.wrapper}`}
      title={`Matrícula ${matricula}`}
    >
      <span
        className={`flex flex-col items-center justify-end pb-0.5 bg-blue-700 text-white font-sans font-bold leading-none ${s.band}`}
      >
        <span className="text-[7px] leading-none mb-0.5 opacity-90">EU</span>
        <span>E</span>
      </span>
      <span className={`flex items-center justify-center uppercase ${s.text}`}>
        {matricula || 'SIN MATRÍCULA'}
      </span>
    </span>
  );
}
