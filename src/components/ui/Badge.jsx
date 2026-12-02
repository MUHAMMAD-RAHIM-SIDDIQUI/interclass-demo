const styles = {
  free: 'bg-emerald-100 text-emerald-700',
  premium: 'bg-gold/20 text-amber-800 border border-gold/40',
  navy: 'bg-navy/5 text-navy',
  royal: 'bg-royal/10 text-royal',
  neutral: 'bg-slate-100 text-slate-700',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
