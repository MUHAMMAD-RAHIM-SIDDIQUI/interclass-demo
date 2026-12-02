const STATS = [
  { label: 'Demo Students', value: '12,400+' },
  { label: 'Sample Resources', value: '3,200+' },
  { label: 'Peer Tutors', value: '480+' },
  { label: 'Courses Supported', value: '160+' },
];

export default function Stats() {
  return (
    <section className="container-x py-12">
      <div className="rounded-3xl border border-navy/5 bg-white p-6 shadow-card sm:p-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-navy sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-navy/50">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[11px] text-navy/40">
          Illustrative demo figures, not verified real-world statistics.
        </p>
      </div>
    </section>
  );
}
