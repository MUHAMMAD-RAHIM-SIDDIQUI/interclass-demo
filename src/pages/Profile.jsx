import { useState } from 'react';
import { Camera, Mail, GraduationCap, Building2, BookOpen, Save, RotateCcw } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import { useToast } from '../context/ToastContext';
import Avatar from '../components/ui/Avatar';
import Input from '../components/ui/Input';

export default function Profile() {
  const { profile, setProfile, DEFAULT_PROFILE } = useDemo();
  const toast = useToast();
  const [form, setForm] = useState(profile);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    if (!form.name.trim() || !form.email.trim()) {
      return toast('Name and email are required.', 'error');
    }
    setProfile(form);
    toast('Profile updated (saved to LocalStorage).', 'success');
  };

  const reset = () => {
    setForm(DEFAULT_PROFILE);
    setProfile(DEFAULT_PROFILE);
    toast('Profile reset to demo defaults.', 'info');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">My Profile</h1>
        <p className="mt-1 text-sm text-navy/60">
          Edit your demo profile. Changes are saved locally in your browser.
        </p>
      </div>

      <div className="card overflow-hidden">
        <div className="relative h-32 bg-gradient-to-br from-navy to-royal">
          <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_80%_20%,#E6B84A_0,transparent_45%)]" />
        </div>
        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end gap-4">
            <div className="relative">
              <Avatar
                name={form.name}
                src={form.avatar}
                className="h-24 w-24 rounded-2xl border-4 border-white object-cover shadow-card text-xl"
              />
              <button
                onClick={() => toast('Avatar upload is disabled in the demo.', 'info')}
                className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-royal text-white shadow-card hover:bg-blue-700"
                title="Change avatar"
              >
                <Camera size={14} />
              </button>
            </div>
            <div className="pb-1">
              <h2 className="font-display text-xl font-extrabold text-navy">{form.name || 'Unnamed student'}</h2>
              <p className="text-sm text-navy/60">{form.department} · {form.level}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Input label="Full name" id="name" value={form.name} onChange={(e) => update('name', e.target.value)} />
            <Input label="Email" id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
            <Input label="University" id="university" value={form.university} onChange={(e) => update('university', e.target.value)} />
            <Input label="Department" id="department" value={form.department} onChange={(e) => update('department', e.target.value)} />
            <Input label="Level" id="level" value={form.level} onChange={(e) => update('level', e.target.value)} />
            <Input label="Matric number" id="matric" value={form.matric} onChange={(e) => update('matric', e.target.value)} />
          </div>

          <div className="mt-4">
            <label className="label">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => update('bio', e.target.value)}
              className="input resize-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <button onClick={reset} className="btn-outline">
              <RotateCcw size={16} /> Reset
            </button>
            <button onClick={save} className="btn-primary">
              <Save size={16} /> Save changes
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: GraduationCap, label: 'University', value: profile.shortUniversity },
          { icon: BookOpen, label: 'Department', value: profile.department },
          { icon: Building2, label: 'Level', value: profile.level },
        ].map((c) => (
          <div key={c.label} className="card flex items-center gap-3 p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal/10 text-royal">
              <c.icon size={18} />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-navy/40">{c.label}</p>
              <p className="text-sm font-bold text-navy">{c.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
