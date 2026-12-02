import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { GraduationCap, ArrowRight, ArrowLeft, Users, BookOpen } from 'lucide-react';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { DEPARTMENTS, LEVELS } from '../data/courses';
import { useDemo } from '../context/DemoContext';
import { storage } from '../utils/storage';
import { useToast } from '../context/ToastContext';

const UNIVERSITIES = [
  { name: 'Federal University of Technology, Akure', short: 'FUTA' },
  { name: 'University of Lagos', short: 'UNILAG', comingSoon: true },
  { name: 'University of Ibadan', short: 'UI', comingSoon: true },
  { name: 'Obafemi Awolowo University', short: 'OAU', comingSoon: true },
  { name: 'University of Nigeria, Nsukka', short: 'UNN', comingSoon: true },
  { name: 'Ahmadu Bello University', short: 'ABU', comingSoon: true },
  { name: 'Federal University of Technology, Minna', short: 'FUTMINNA', comingSoon: true },
];

const STEPS = ['You', 'Study', 'Role'];

export default function Onboarding() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const toast = useToast();
  const { setProfile, DEFAULT_PROFILE } = useDemo();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    email: '',
    university: UNIVERSITIES[0].name,
    department: DEPARTMENTS[0],
    level: LEVELS[1],
    role: 'Student',
  });

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const next = () => {
    if (step === 1 && (!form.name.trim() || !form.email.trim())) {
      return toast('Add your name and email to continue.', 'error');
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  const finish = () => {
    const uni = UNIVERSITIES.find((u) => u.name === form.university) || UNIVERSITIES[0];
    setProfile({
      ...DEFAULT_PROFILE,
      name: form.name.trim(),
      email: form.email.trim(),
      university: form.university,
      shortUniversity: uni.short,
      department: form.department,
      level: form.level,
      role: form.role,
      matric: '',
      bio: `${form.level} ${form.department} ${form.role.toLowerCase()} at ${uni.short}.`,
    });
    storage.set('interclass.onboarded', true);
    toast(`Welcome, ${form.name.trim().split(' ')[0]}. Your demo profile is ready.`, 'success');
    const next = params.get('next');
    navigate(next && next.startsWith('/app') ? next : '/app');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-10">
      <div className="mx-auto w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-gold">
            <GraduationCap size={22} />
          </span>
          <span className="font-display text-xl font-bold text-navy">Interclass</span>
        </Link>

        <div className="card p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/20 bg-royal/5 px-3 py-1 text-[11px] font-semibold text-royal">
            DEMO ONBOARDING
          </span>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-navy">
            {step === 1 && 'Tell us about you'}
            {step === 2 && 'Where do you study?'}
            {step === 3 && 'How will you use Interclass?'}
          </h1>
          <p className="mt-1 text-sm text-navy/60">
            Three quick steps. Your details stay in this browser only.
          </p>

          <div className="mt-6 flex items-center gap-2">
            {STEPS.map((label, i) => (
              <div key={label} className="flex flex-1 items-center gap-2">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                    step > i ? 'bg-royal text-white' : 'bg-navy/10 text-navy/50'
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`text-xs font-semibold ${step > i ? 'text-navy' : 'text-navy/40'}`}>
                  {label}
                </span>
                {i < STEPS.length - 1 && <span className="h-px flex-1 bg-navy/10" />}
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {step === 1 && (
              <>
                <Input
                  label="Full name"
                  id="name"
                  placeholder="e.g. Adaeze Okonkwo"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                />
                <Input
                  label="Email"
                  id="email"
                  type="email"
                  placeholder="you@futa.edu.ng"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                />
                <Select
                  label="University"
                  id="university"
                  value={form.university}
                  onChange={(e) => update('university', e.target.value)}
                >
                  {UNIVERSITIES.map((u) => (
                    <option key={u.short} value={u.name} disabled={u.comingSoon}>
                      {u.name}
                      {u.comingSoon ? ' (coming soon)' : ''}
                    </option>
                  ))}
                </Select>
              </>
            )}

            {step === 2 && (
              <>
                <Select
                  label="Department"
                  id="department"
                  value={form.department}
                  onChange={(e) => update('department', e.target.value)}
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </Select>
                <Select
                  label="Level"
                  id="level"
                  value={form.level}
                  onChange={(e) => update('level', e.target.value)}
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </Select>
                <p className="rounded-xl bg-surface p-3 text-xs text-navy/60">
                  {form.university} · {form.department} · {form.level}
                </p>
              </>
            )}

            {step === 3 && (
              <div className="grid gap-3">
                {[
                  {
                    role: 'Student',
                    icon: GraduationCap,
                    desc: 'Learn with past questions, AI help and peer tutors.',
                  },
                  {
                    role: 'Tutor',
                    icon: Users,
                    desc: 'Help other students and earn from tutoring sessions.',
                  },
                ].map(({ role, icon: Icon, desc }) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => update('role', role)}
                    className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition ${
                      form.role === role
                        ? 'border-royal bg-royal/5'
                        : 'border-navy/10 bg-white hover:border-navy/25'
                    }`}
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                        form.role === role ? 'bg-royal text-white' : 'bg-navy/5 text-navy/60'
                      }`}
                    >
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block font-display font-bold text-navy">
                        {role === 'Student' ? "I'm a student" : "I'm a tutor"}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-navy/60">{desc}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-7 flex gap-2">
            {step > 1 && (
              <button onClick={() => setStep((s) => s - 1)} className="btn-outline">
                <ArrowLeft size={16} /> Back
              </button>
            )}
            {step < 3 ? (
              <button onClick={next} className="btn-primary flex-1">
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button onClick={finish} className="btn-gold flex-1 text-base">
                <BookOpen size={18} /> Start exploring
              </button>
            )}
          </div>

          <p className="mt-5 text-center text-xs text-navy/40">
            Demo only. No real account is created.
          </p>
        </div>
      </div>
    </div>
  );
}
