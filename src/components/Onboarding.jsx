import { useState } from 'react';
import { DEPARTMENTS, LEVELS } from '../data/sampleData';

export default function Onboarding({ onDone }) {
  const [university, setUniversity] = useState('FUTA');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [level, setLevel] = useState('200 Level');
  const [role, setRole] = useState('Student');
  const [name, setName] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const profile = { university, department, level, role, name: name.trim() || 'Student' };
    localStorage.setItem('interclass-profile', JSON.stringify(profile));
    onDone(profile);
  };

  return (
    <div className="min-h-dvh bg-navy-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2">
            <span className="w-11 h-11 rounded-2xl bg-gold-400 text-navy-950 font-black text-2xl flex items-center justify-center">I</span>
            <span className="text-white text-3xl font-black tracking-tight">Interclass</span>
          </div>
          <p className="text-blue-200 mt-3 text-sm">The student-to-student network for FUTA.</p>
          <p className="text-blue-300/80 mt-1 text-xs">Past Questions · Find a Tutor · GPA Calculator</p>
        </div>

        <form onSubmit={submit} className="bg-white rounded-3xl p-5 shadow-xl space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Your name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Adaeze"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-royal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">University</label>
            <select
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white outline-none focus:border-royal-500"
            >
              <option value="FUTA">FUTA — Federal University of Technology Akure</option>
            </select>
            <p className="text-[11px] text-slate-400 mt-1">Starting with FUTA. More universities come in the full app.</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white outline-none focus:border-royal-500"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Level</label>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((l) => (
                <button
                  type="button"
                  key={l}
                  onClick={() => setLevel(l)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                    level === l
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">I am a…</label>
            <div className="grid grid-cols-2 gap-2">
              {['Student', 'Tutor'].map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className={`py-2.5 rounded-xl text-sm font-bold border ${
                    role === r
                      ? 'bg-gold-400 text-navy-950 border-gold-400'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {r === 'Student' ? '🎓 Student' : '🧑‍🏫 Tutor'}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-royal-600 hover:bg-royal-500 text-white font-bold py-3 rounded-xl text-sm"
          >
            Continue →
          </button>
          <p className="text-center text-[11px] text-slate-400">
            Demo preview — no account is created. Your choices stay on this device only.
          </p>
        </form>
      </div>
    </div>
  );
}
