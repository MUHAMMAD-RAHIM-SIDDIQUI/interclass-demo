import { useState } from 'react';
import { Bell, Lock, Info } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { storage } from '../utils/storage';

function Toggle({ on, onChange }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={`relative h-6 w-11 rounded-full transition ${on ? 'bg-royal' : 'bg-navy/20'}`}
      aria-pressed={on}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`}
      />
    </button>
  );
}

export default function Settings() {
  const toast = useToast();
  const [prefs, setPrefs] = useState(() =>
    storage.get('interclass.prefs', { emailNotifs: true, pushNotifs: false })
  );

  const setPref = (k, v) => {
    const next = { ...prefs, [k]: v };
    setPrefs(next);
    storage.set('interclass.prefs', next);
    toast('Preference saved.', 'success');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-navy/60">Manage demo preferences. Stored locally in your browser.</p>
      </div>

      <div className="card divide-y divide-navy/5">
        <div className="p-5">
          <h2 className="flex items-center gap-2 font-display font-bold text-navy">
            <Bell size={18} className="text-royal" /> Notifications
          </h2>
          <div className="mt-4 space-y-3">
            {[
              { key: 'emailNotifs', label: 'Email notifications', desc: 'Updates about new resources and tutors.' },
              { key: 'pushNotifs', label: 'Push notifications', desc: 'Browser push alerts (demo only).' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-navy">{item.label}</p>
                  <p className="text-xs text-navy/50">{item.desc}</p>
                </div>
                <Toggle on={prefs[item.key]} onChange={(v) => setPref(item.key, v)} />
              </div>
            ))}
          </div>
        </div>

        <div className="p-5">
          <h2 className="flex items-center gap-2 font-display font-bold text-navy">
            <Lock size={18} className="text-navy/60" /> Security
          </h2>
          <p className="mt-3 text-sm text-navy/60">
            Password and account security are managed by the future authentication backend. This demo does not store credentials.
          </p>
          <button
            onClick={() => toast('Password changes are disabled in the demo.', 'info')}
            className="btn-outline mt-3"
          >
            Change password (demo)
          </button>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-4 text-xs text-amber-900">
        <Info size={16} className="mt-0.5 shrink-0" />
        <p>
          Interclass is running in demo mode. No real payments, tutor payouts, subscriptions, AI APIs or admin operations are active.
        </p>
      </div>
    </div>
  );
}
