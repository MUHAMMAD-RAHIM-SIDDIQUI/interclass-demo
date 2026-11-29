import { useMemo, useState } from 'react';
import { COURSES, SAMPLE_NOTE, TUTORS } from '../data/sampleData';

export default function FindTutor() {
  const [courseFilter, setCourseFilter] = useState('All');
  const [topic, setTopic] = useState('');
  const [budget, setBudget] = useState('2000');
  const [requested, setRequested] = useState(null);
  const [waNotice, setWaNotice] = useState(null);

  const visible = useMemo(() => {
    const byCourse =
      courseFilter === 'All'
        ? TUTORS
        : TUTORS.filter((t) => t.courses.includes(courseFilter));
    const b = Number(budget) || 0;
    return byCourse.filter((t) => t.pricePerHour <= b);
  }, [courseFilter, budget]);

  const requestTutor = (tutor) => {
    setRequested({
      tutor: tutor.name,
      course: courseFilter === 'All' ? tutor.courses[0] : courseFilter,
      topic: topic.trim() || 'General help',
    });
  };

  return (
    <div className="px-4 pb-28 pt-4">
      <h1 className="text-xl font-black text-navy-950">Find a Tutor</h1>
      <p className="text-sm text-slate-500 mt-0.5">
        A tutor in about 10 minutes. Pick a course, set your budget, send the request.
      </p>

      <div className="mt-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">What do you need help with?</p>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white outline-none focus:border-royal-500"
          >
            <option value="All">Any course</option>
            {COURSES.map((c) => (
              <option key={c.code} value={c.code}>{c.code}</option>
            ))}
          </select>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white outline-none focus:border-royal-500"
          >
            <option value="1500">Up to ₦1,500/hr</option>
            <option value="2000">Up to ₦2,000/hr</option>
            <option value="5000">Up to ₦5,000/hr</option>
          </select>
        </div>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Topic, e.g. Integration by parts"
          className="w-full mt-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-royal-500"
        />
        {requested && (
          <div className="mt-3 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
            <p className="text-sm font-bold text-emerald-700">✓ Request sent (demo)</p>
            <p className="text-xs text-emerald-700 mt-0.5">
              {requested.tutor} — {requested.course}: “{requested.topic}”. In the full app the tutor replies on WhatsApp within minutes.
            </p>
          </div>
        )}
      </div>

      <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
        {['All', ...COURSES.map((c) => c.code)].map((code) => (
          <button
            key={code}
            onClick={() => setCourseFilter(code)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border ${
              courseFilter === code
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {code}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-3">
        {visible.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <p className="text-sm font-bold text-slate-700">No sample tutor fits that budget.</p>
            <p className="text-xs text-slate-500 mt-1">Raise the budget to ₦2,000/hr to see all sample tutors.</p>
          </div>
        )}
        {visible.map((t) => (
          <div key={t.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-full bg-navy-900 text-gold-400 font-black text-lg flex items-center justify-center shrink-0">
                {t.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <p className="font-bold text-slate-900 text-[15px]">{t.name}</p>
                  {t.verified && (
                    <span className="text-[10px] font-bold bg-royal-600 text-white px-1.5 py-0.5 rounded-full">✓ Verified Tutor</span>
                  )}
                </div>
                <p className="text-xs text-slate-500">{t.level} · {t.dept}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  ★ {t.rating} ({t.reviews} reviews) · replies {t.responseTime}
                </p>
              </div>
              <span className="ml-auto text-right shrink-0">
                <span className="block font-black text-navy-950 text-sm">₦{t.pricePerHour.toLocaleString()}/hr</span>
                <span className="block text-[10px] text-slate-400">20% fee in full app</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {t.courses.map((c) => (
                <span key={c} className="text-[11px] font-bold bg-royal-50 text-royal-600 px-2 py-1 rounded-full">{c}</span>
              ))}
              <span className="text-[11px] font-bold bg-gold-100 text-amber-800 px-2 py-1 rounded-full">{t.tag}</span>
            </div>

            <p className="text-[13px] text-slate-600 leading-relaxed mt-2">{t.bio}</p>

            <div className="grid grid-cols-2 gap-2 mt-3">
              <button
                onClick={() => requestTutor(t)}
                className="bg-royal-600 hover:bg-royal-500 text-white font-bold py-2.5 rounded-xl text-sm"
              >
                Request tutor
              </button>
              <button
                onClick={() => setWaNotice(t.id)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-sm"
              >
                💬 WhatsApp
              </button>
            </div>
            {waNotice === t.id && (
              <p className="text-xs text-slate-500 mt-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
                Demo — no real number is shown. In the full app this opens a WhatsApp chat with {t.name}.
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 bg-gold-50 border border-gold-100 rounded-2xl p-4">
        <p className="text-sm font-bold text-navy-950">How it works</p>
        <ol className="text-[13px] text-slate-600 mt-1.5 space-y-1 list-decimal list-inside">
          <li>Post what you need — course, topic, budget.</li>
          <li>Tutors apply; you pick one and chat on WhatsApp.</li>
          <li>Pay per hour (₦2,000/hr in this sample). Verified tutors carry a badge.</li>
        </ol>
      </div>

      <p className="text-center text-[11px] text-slate-400 mt-4">{SAMPLE_NOTE}</p>
    </div>
  );
}
