import { useEffect, useState } from 'react';
import Onboarding from './components/Onboarding';
import PastQuestions from './components/PastQuestions';
import FindTutor from './components/FindTutor';
import GpaCalculator from './components/GpaCalculator';

const TABS = [
  { id: 'past', label: 'Past Questions', icon: '📚' },
  { id: 'tutors', label: 'Find Tutor', icon: '🧑‍🏫' },
  { id: 'gpa', label: 'GPA', icon: '📊' },
];

export default function App() {
  const [profile, setProfile] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState('past');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('interclass-profile');
      if (saved) setProfile(JSON.parse(saved));
    } catch {
      // ignore
    }
    setLoaded(true);
  }, []);

  if (!loaded) return null;
  if (!profile) return <Onboarding onDone={setProfile} />;

  return (
    <div className="min-h-dvh bg-[#eef2f7]">
      <div className="mx-auto max-w-md min-h-dvh bg-[#f8fafc] shadow-xl flex flex-col relative">
        <header className="bg-navy-900 text-white px-4 pt-4 pb-3 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-gold-400 text-navy-950 font-black text-xl flex items-center justify-center">I</span>
            <div>
              <p className="font-black leading-none text-lg">Interclass</p>
              <p className="text-[11px] text-blue-300 leading-none mt-1">FUTA · {profile.department} · {profile.level}</p>
            </div>
            <span className="ml-auto bg-gold-400 text-navy-950 text-[10px] font-black px-2 py-1 rounded-full">
              DEMO PREVIEW
            </span>
          </div>
          <p className="text-[11px] text-blue-200 mt-2">
            Hi {profile.name} — sample data only. Real FUTA questions, tutors and results come after approval.
          </p>
        </header>

        <main className="flex-1">
          {tab === 'past' && <PastQuestions />}
          {tab === 'tutors' && <FindTutor />}
          {tab === 'gpa' && <GpaCalculator />}
        </main>

        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 z-20">
          <div className="grid grid-cols-3">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`py-2.5 text-center ${
                  tab === t.id ? 'text-royal-600' : 'text-slate-400'
                }`}
              >
                <span className="block text-xl leading-none">{t.icon}</span>
                <span className="block text-[11px] font-bold mt-1">{t.label}</span>
                {tab === t.id && <span className="block w-8 h-1 bg-gold-400 rounded-full mx-auto mt-1" />}
              </button>
            ))}
          </div>
          <p className="text-center text-[10px] text-slate-400 pb-1.5 -mt-0.5">
            Interclass demo · built by Rahim · for the GradeUp / FUTA team
          </p>
        </nav>
      </div>
    </div>
  );
}
