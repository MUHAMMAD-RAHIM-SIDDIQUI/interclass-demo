import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Calculator, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-royal/10 blur-3xl" />
        <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
      </div>

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-royal shadow-card">
            <Sparkles size={14} className="text-gold" />
            Built for Nigerian university students
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Your Campus.<br />
            Your Community.<br />
            <span className="bg-gradient-to-r from-royal to-blue-500 bg-clip-text text-transparent">
              Your Success.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-base text-navy/60 sm:text-lg">
            Interclass connects students with past questions, guided step-by-step explanations and verified peer tutors, so you can prepare smarter, together.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/onboarding" className="btn-primary text-base">
              Explore Interclass <ArrowRight size={18} />
            </Link>
            <Link to="/app/tutors" className="btn-outline text-base">
              Find a Tutor
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy/60">
            {['Demo only, no real signup', 'Sample FUTA content', 'Free GPA calculator'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-500" /> {t}
              </span>
            ))}
          </div>
        </div>

        {/* Dashboard preview */}
        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-royal/20 via-transparent to-gold/20 blur-2xl" />
          <div className="relative rounded-[1.75rem] border border-navy/10 bg-white p-4 shadow-card-lg">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 text-xs font-medium text-navy/40">interclass.app/dashboard</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-3 rounded-xl bg-navy px-4 py-4 text-white">
                <p className="text-xs text-white/60">Welcome back, Alex</p>
                <p className="mt-0.5 text-lg font-bold">Computer Science · 200L</p>
                <div className="mt-3 flex gap-2">
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px]">GPA: 4.23</span>
                  <span className="rounded-lg bg-gold/90 px-2.5 py-1 text-[11px] font-semibold text-navy">
                    Demo student
                  </span>
                </div>
              </div>
              {[
                { label: 'Past Questions', value: '320+', icon: Sparkles },
                { label: 'Tutors', value: '48', icon: Users },
                { label: 'GPA Tools', value: 'Live', icon: Calculator },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-xl border border-navy/5 bg-surface p-3">
                  <Icon size={16} className="text-royal" />
                  <p className="mt-2 text-sm font-bold text-navy">{value}</p>
                  <p className="text-[10px] text-navy/50">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-2 space-y-1.5">
              {[
                'CSC 301 · Data Structures · 2023',
                'MTH 101 · Elementary Math · 2020',
                'PHY 202 · Electromagnetism · 2023',
              ].map((t) => (
                <div key={t} className="flex items-center justify-between rounded-lg border border-navy/5 bg-white px-3 py-2 text-xs">
                  <span className="truncate text-navy/70">{t}</span>
                  <span className="ml-2 shrink-0 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Preview
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
