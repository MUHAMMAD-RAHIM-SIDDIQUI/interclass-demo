import { Link } from 'react-router-dom';
import {
  FileText,
  Users,
  Calculator,
  BookOpen,
  ArrowRight,
  Sparkles,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import { calculateGPA } from '../utils/gpa';
import { storage } from '../utils/storage';
import { DEFAULT_COURSES } from './GPACalculator';
import Badge from '../components/ui/Badge';

const RECENT = [
  { code: 'CSC 301', title: 'Data Structures & Algorithms', type: 'Past Question · 2023', tag: 'Viewed 2h ago' },
  { code: 'MTH 101', title: 'Elementary Mathematics I', type: 'Past Question · 2020', tag: 'Viewed 1d ago' },
  { code: 'PHY 202', title: 'Electromagnetism', type: 'Past Question · 2023', tag: 'Viewed 3d ago' },
];

export default function Overview() {
  const { profile } = useDemo();
  const courses = storage.get('interclass.gpa.courses', DEFAULT_COURSES);
  const currentGPA = calculateGPA(courses).gpa;

  const ACTIVITY = [
    { icon: Calculator, text: `Calculated a GPA of ${currentGPA.toFixed(2)} for 200L First Semester`, time: '2 hours ago' },
    { icon: Sparkles, text: 'Asked AI Tutor about binary search complexity', time: '5 hours ago' },
    { icon: Users, text: 'Requested a session with Adaeze Okonkwo', time: 'Yesterday' },
    { icon: FileText, text: 'Viewed a sample CSC 301 past question', time: '2 days ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-royal/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-white/60">Welcome back,</p>
            <h1 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{profile.name}</h1>
            <p className="mt-1 text-sm text-white/60">
              {profile.department} · {profile.level} · {profile.shortUniversity}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Demo Account
          </span>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Current GPA', value: currentGPA.toFixed(2), sub: 'From your calculator', icon: TrendingUp, tone: 'bg-emerald-100 text-emerald-700' },
          { label: 'Resources viewed', value: '18', sub: 'This month', icon: FileText, tone: 'bg-royal/10 text-royal' },
          { label: 'AI questions', value: '12', sub: 'Sample interactions', icon: Sparkles, tone: 'bg-gold/20 text-amber-700' },
          { label: 'Tutors contacted', value: '3', sub: 'Demo requests', icon: Users, tone: 'bg-slate-100 text-slate-700' },
        ].map((c) => (
          <div key={c.label} className="card p-5">
            <div className="flex items-center justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${c.tone}`}>
                <c.icon size={18} />
              </span>
              <Badge tone="neutral">Demo</Badge>
            </div>
            <p className="mt-4 font-display text-2xl font-extrabold text-navy">{c.value}</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-navy/50">{c.label}</p>
            <p className="mt-1 text-xs text-navy/40">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Link to="/app/past-questions" className="group card flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-card-lg">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-royal/10 text-royal">
            <FileText size={22} />
          </span>
          <div className="flex-1">
            <p className="font-display font-bold text-navy">Past Questions</p>
            <p className="text-xs text-navy/50">Browse the demo library</p>
          </div>
          <ArrowRight size={18} className="text-navy/30 transition group-hover:translate-x-1 group-hover:text-royal" />
        </Link>
        <Link to="/app/tutors" className="group card flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-card-lg">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
            <Users size={22} />
          </span>
          <div className="flex-1">
            <p className="font-display font-bold text-navy">Find a Tutor</p>
            <p className="text-xs text-navy/50">Connect with peers</p>
          </div>
          <ArrowRight size={18} className="text-navy/30 transition group-hover:translate-x-1 group-hover:text-royal" />
        </Link>
        <Link to="/app/gpa" className="group card flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-card-lg">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/20 text-amber-700">
            <Calculator size={22} />
          </span>
          <div className="flex-1">
            <p className="font-display font-bold text-navy">GPA Calculator</p>
            <p className="text-xs text-navy/50">Track your performance</p>
          </div>
          <ArrowRight size={18} className="text-navy/30 transition group-hover:translate-x-1 group-hover:text-royal" />
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Recently viewed */}
        <div className="card p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-navy">Recently viewed resources</h2>
            <Link to="/app/past-questions" className="text-xs font-semibold text-royal hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-2">
            {RECENT.map((r) => (
              <div key={r.code} className="flex items-center gap-3 rounded-xl border border-navy/5 p-3 transition hover:bg-surface">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-royal/10 text-royal">
                  <BookOpen size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-navy">{r.code} · {r.title}</p>
                  <p className="text-xs text-navy/50">{r.type}</p>
                </div>
                <span className="hidden shrink-0 items-center gap-1 text-[11px] text-navy/40 sm:flex">
                  <Clock size={12} /> {r.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="card p-5 lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-navy">Recent academic activity</h2>
          <div className="mt-4 space-y-3">
            {ACTIVITY.map((a, i) => (
              <div key={i} className="flex gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface text-navy/60">
                  <a.icon size={14} />
                </span>
                <div>
                  <p className="text-sm leading-snug text-navy/80">{a.text}</p>
                  <p className="text-[11px] text-navy/40">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-navy/15 bg-white/60 p-4 text-center text-xs text-navy/50">
        All figures, resources and activity above are sample demo data for presentation purposes.
      </div>
    </div>
  );
}
