export default function Toast({ message, type = 'info', onClose }) {
  const tone =
    type === 'success'
      ? 'border-emerald-200 text-emerald-700'
      : type === 'error'
        ? 'border-rose-200 text-rose-700'
        : 'border-royal/20 text-navy';
  const dot =
    type === 'success'
      ? 'bg-emerald-500'
      : type === 'error'
        ? 'bg-rose-500'
        : 'bg-royal';

  return (
    <div
      className={`flex w-full max-w-sm items-start gap-3 rounded-xl border bg-white px-4 py-3 text-sm shadow-card-lg ${tone}`}
    >
      <span className={`mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full ${dot}`} />
      <span className="flex-1">{message}</span>
      <button
        onClick={onClose}
        className="text-navy/40 hover:text-navy"
        aria-label="Dismiss"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
