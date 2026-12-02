import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import Input from '../components/ui/Input';
import { useToast } from '../context/ToastContext';
import { useDemo } from '../context/DemoContext';
import { storage } from '../utils/storage';
import { useState } from 'react';

// Demo sign-in has no backend, so the profile is built from the email the
// visitor typed — otherwise they would land on the sample student's
// profile (Alex Johnson) after signing in with their own email.
const nameFromEmail = (email) => {
  const local = (email.split('@')[0] || '').trim();
  const name = local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
  return name || 'Demo Student';
};

export default function SignIn() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { setProfile, DEFAULT_PROFILE } = useDemo();
  const [form, setForm] = useState({ email: '', password: '' });

  const enterDemo = (profile) => {
    if (profile) setProfile(profile);
    storage.set('interclass.onboarded', true);
    toast(`Entering demo as ${profile?.name ?? 'Alex Johnson'}`, 'success');
    navigate('/app');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.email) return toast('Enter an email or use Explore Demo', 'error');
    enterDemo({
      ...DEFAULT_PROFILE,
      name: nameFromEmail(form.email),
      email: form.email,
      matric: '',
      avatar: '',
      bio: `${DEFAULT_PROFILE.level} ${DEFAULT_PROFILE.department} student at ${DEFAULT_PROFILE.shortUniversity}.`,
    });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-navy p-10 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-royal/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <Link to="/" className="relative flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-gold">
            <GraduationCap size={22} />
          </span>
          <span className="font-display text-xl font-bold">Interclass</span>
        </Link>
        <div className="relative">
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            Learn Together.<br />Grow Together.
          </h2>
          <p className="mt-4 max-w-sm text-white/60">
            Join a network of Nigerian university students sharing resources, tutoring each other and tracking academic progress.
          </p>
          <div className="mt-8 flex gap-3">
            {['Past Questions', 'AI Tutor', 'Peer Tutors', 'GPA Tools'].map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
                {t}
              </span>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-white/40">
          Demo sign-in only. No real authentication backend.
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy text-gold">
              <GraduationCap size={20} />
            </span>
            <span className="font-display text-lg font-bold text-navy">Interclass</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/20 bg-royal/5 px-3 py-1 text-[11px] font-semibold text-royal">
            <Sparkles size={12} /> INTERCLASS · DEMO PREVIEW
          </span>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-navy">Welcome back</h1>
          <p className="mt-2 text-sm text-navy/60">
            Demo sign-in only — no real account. Sign in with any email to explore as yourself, or use the button below to enter as our sample student, Alex Johnson.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <Input
              label="Email"
              id="email"
              type="email"
              placeholder="you@futa.edu.ng"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button type="submit" className="btn-primary w-full">
              Sign In (demo)
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-navy/10" />
            <span className="text-xs font-medium text-navy/40">or</span>
            <div className="h-px flex-1 bg-navy/10" />
          </div>

          <button onClick={() => enterDemo()} className="btn-gold w-full text-base">
            Explore Demo <ArrowRight size={18} />
          </button>

          <p className="mt-6 text-center text-xs text-navy/40">
            {params.get('demo') && 'Demo mode selected. '}
            No real registration · No payments · Sample data only
          </p>
        </div>
      </div>
    </div>
  );
}
