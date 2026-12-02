const ITEMS = [
  { title: 'Timetable & Reminders', desc: 'Personalised schedule syncing and exam countdowns.' },
  { title: 'Student Marketplace', desc: 'Buy and sell books, gadgets and academic essentials.' },
  { title: 'Premium Past Questions', desc: 'Curated answers and video solutions for hard courses.' },
  { title: 'Tutor Dashboard', desc: 'Tools for tutors to manage bookings, earnings and reviews.' },
];

export default function ComingSoon() {
  return (
    <section id="roadmap" className="container-x scroll-mt-20 py-12">
      <div className="rounded-3xl border border-dashed border-royal/30 bg-royal/5 p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal">Roadmap</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-navy sm:text-3xl">Coming Soon</h2>
          </div>
          <span className="rounded-full border border-royal/20 bg-white px-3 py-1 text-xs font-semibold text-royal">
            Future releases
          </span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((i) => (
            <div key={i.title} className="rounded-xl border border-navy/5 bg-white p-4">
              <p className="text-sm font-bold text-navy">{i.title}</p>
              <p className="mt-1 text-xs text-navy/55">{i.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
