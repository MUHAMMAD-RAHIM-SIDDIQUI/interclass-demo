import { useMemo, useState } from 'react';
import { Search, Star, MapPin, BadgeCheck, Clock, MessageCircle, Calendar, SlidersHorizontal } from 'lucide-react';
import { TUTORS } from '../data/tutors';
import Avatar from '../components/ui/Avatar';
import { DEPARTMENTS } from '../data/courses';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import { useToast } from '../context/ToastContext';

export default function FindTutors() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [minRating, setMinRating] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [selected, setSelected] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const toast = useToast();

  const filtered = useMemo(() => {
    return TUTORS.filter((t) => {
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.subjects.some((s) => s.toLowerCase().includes(q)) ||
        t.courses.some((c) => c.toLowerCase().includes(q));
      const matchDept = department === 'All' || t.department === department;
      const matchPrice = t.price <= maxPrice;
      const matchRating = minRating === 'All' || t.rating >= Number(minRating);
      return matchQ && matchDept && matchPrice && matchRating;
    });
  }, [query, department, maxPrice, minRating]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Find a Tutor</h1>
          <p className="mt-1 text-sm text-navy/60">
            Verified peer tutors from your campus. All profiles are sample demo data.
          </p>
        </div>
        <button onClick={() => setShowFilters((v) => !v)} className="btn-outline lg:hidden">
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <div className="card p-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tutor name, subject or course code"
            className="input pl-10"
          />
        </div>

        <div className={`mt-4 grid gap-3 sm:grid-cols-3 ${showFilters ? '' : 'hidden lg:grid'}`}>
          <label>
            <span className="label">Department</span>
            <select value={department} onChange={(e) => setDepartment(e.target.value)} className="input">
              <option value="All">All departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Max price: ₦{maxPrice.toLocaleString()}/hr</span>
            <input
              type="range"
              min={1000}
              max={4000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-3 w-full accent-royal"
            />
          </label>
          <label>
            <span className="label">Minimum rating</span>
            <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="input">
              <option value="All">Any rating</option>
              <option value="4.8">4.8+</option>
              <option value="4.5">4.5+</option>
              <option value="4.0">4.0+</option>
            </select>
          </label>
        </div>
      </div>

      <p className="text-sm text-navy/50">
        Showing <span className="font-semibold text-navy">{filtered.length}</span> of {TUTORS.length} tutors
      </p>

      {filtered.length === 0 ? (
        <div className="card grid place-items-center p-14 text-center">
          <h3 className="font-display text-lg font-bold text-navy">No tutors match your filters</h3>
          <p className="mt-1 text-sm text-navy/50">Try widening your price range or rating.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((t) => (
            <div key={t.id} className="card flex flex-col p-5 transition hover:-translate-y-1 hover:shadow-card-lg">
              <div className="flex items-start gap-3">
                <Avatar name={t.name} src={t.photo} className="h-14 w-14 rounded-xl object-cover text-sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="truncate font-display font-bold text-navy">{t.name}</h3>
                    {t.verified && <BadgeCheck size={16} className="shrink-0 text-royal" />}
                  </div>
                  <p className="text-xs text-navy/50">{t.department} · {t.level}</p>
                  <div className="mt-1 flex items-center gap-1 text-xs">
                    <Star size={12} className="fill-gold text-gold" />
                    <span className="font-semibold text-navy">{t.rating}</span>
                    <span className="text-navy/40">({t.reviewsCount})</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.subjects.slice(0, 3).map((s) => (
                  <span key={s} className="rounded-full bg-surface px-2 py-0.5 text-[11px] text-navy/60">
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-extrabold text-navy">
                    ₦{t.price.toLocaleString()}
                    <span className="text-xs font-medium text-navy/40">/hr</span>
                  </p>
                </div>
                <button onClick={() => setSelected(t)} className="btn-primary text-xs">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tutor detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} size="lg">
        {selected && (
          <div>
            <div className="relative h-32 bg-gradient-to-br from-navy to-royal">
              <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_30%,#E6B84A_0,transparent_40%)]" />
            </div>
            <div className="relative px-6 pb-6">
              <div className="-mt-10 flex items-end gap-4">
                <Avatar name={selected.name} src={selected.photo} className="h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-card text-lg" />
                <div className="pt-11 pb-1">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-display text-xl font-extrabold text-navy">{selected.name}</h2>
                    {selected.verified && <BadgeCheck size={18} className="text-royal" />}
                  </div>
                  <p className="text-sm text-navy/60">{selected.department} · {selected.level}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 font-semibold text-navy">
                  <Star size={14} className="fill-gold text-gold" /> {selected.rating}
                  <span className="font-normal text-navy/40">({selected.reviewsCount} reviews)</span>
                </span>
                <span className="inline-flex items-center gap-1 text-navy/60">
                  <MapPin size={14} /> FUTA campus
                </span>
                <span className="inline-flex items-center gap-1 text-navy/60">
                  <Clock size={14} /> {selected.experience}
                </span>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">About</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy/70">{selected.bio}</p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">Subjects</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.subjects.map((s) => (
                      <Badge key={s} tone="royal">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">Courses</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.courses.map((c) => (
                      <Badge key={c} tone="navy">{c}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">Sample reviews</h3>
                <div className="mt-2 space-y-2">
                  {selected.reviews.map((r, i) => (
                    <div key={i} className="rounded-xl border border-navy/5 bg-surface p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-navy">{r.name}</p>
                        <span className="flex items-center gap-0.5 text-xs">
                          {Array.from({ length: 5 }).map((_, s) => (
                            <Star key={s} size={11} className={s < r.rating ? 'fill-gold text-gold' : 'text-navy/20'} />
                          ))}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-navy/60">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy/5 bg-surface p-4">
                <div>
                  <p className="font-display text-2xl font-extrabold text-navy">
                    ₦{selected.price.toLocaleString()}
                    <span className="text-sm font-medium text-navy/40"> / hour</span>
                  </p>
                  <p className="text-[11px] text-navy/40">Sample pricing · no real payments</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setContactOpen(true)} className="btn-outline">
                    <MessageCircle size={16} /> Contact
                  </button>
                  <button onClick={() => setContactOpen(true)} className="btn-primary">
                    <Calendar size={16} /> Request Session
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Contact / booking demo modal */}
      <Modal open={contactOpen} onClose={() => setContactOpen(false)} size="sm">
        <div className="p-6">
          <h3 className="font-display text-xl font-extrabold text-navy">Request a session</h3>
          <p className="mt-1 text-sm text-navy/60">
            This is a demo interaction. No message is actually sent and no booking is created.
          </p>
          <div className="mt-4 space-y-3">
            <label className="block">
              <span className="label">Your message</span>
              <textarea
                rows={3}
                defaultValue={`Hi ${selected?.name}, I'd like help with ${selected?.courses?.[0] ?? 'my course'}.`}
                className="input resize-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label>
                <span className="label">Preferred day</span>
                <input type="date" className="input" />
              </label>
              <label>
                <span className="label">Preferred time</span>
                <input type="time" className="input" />
              </label>
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <button onClick={() => setContactOpen(false)} className="btn-outline">Cancel</button>
            <button
              onClick={() => {
                setContactOpen(false);
                setSelected(null);
                toast(`Demo request sent to ${selected?.name ?? 'tutor'}. No real message was delivered.`, 'success');
              }}
              className="btn-primary"
            >
              Send demo request
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
