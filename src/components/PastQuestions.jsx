import { useMemo, useState } from 'react';
import { COURSES, FREE_YEARS, PAST_QUESTIONS, PREMIUM_PRICE, SAMPLE_NOTE } from '../data/sampleData';

export default function PastQuestions() {
  const [query, setQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState('All');
  const [openId, setOpenId] = useState(null);
  const [showUploadNote, setShowUploadNote] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toUpperCase();
    return PAST_QUESTIONS.filter((pq) => {
      const matchesCourse = activeCourse === 'All' || pq.course === activeCourse;
      const matchesQuery =
        !q ||
        pq.course.toUpperCase().includes(q) ||
        pq.question.toUpperCase().includes(q);
      return matchesCourse && matchesQuery;
    });
  }, [query, activeCourse]);

  const open = PAST_QUESTIONS.find((pq) => pq.id === openId);

  const lockedYears = (course) =>
    course.years.filter((y) => !FREE_YEARS.includes(y));

  if (open) {
    return (
      <div className="px-4 pb-28 pt-4">
        <button
          onClick={() => setOpenId(null)}
          className="text-royal-600 text-sm font-bold mb-3"
        >
          ← Back to questions
        </button>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-navy-900 text-white text-xs font-bold px-2 py-1 rounded-md">{open.course}</span>
            <span className="text-xs text-slate-500">{open.session} · {open.number} · {open.marks} marks</span>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed font-medium text-slate-800">{open.question}</p>

          <div className="mt-4 bg-gold-50 border border-gold-100 rounded-xl px-3 py-2">
            <p className="text-xs font-bold text-amber-800">✦ AI Solution — worked step by step</p>
            <p className="text-[11px] text-amber-700 mt-0.5">
              Demo shows a pre-written solution. In the full app, the AI solves a photo of any past question.
            </p>
          </div>

          <ol className="mt-4 space-y-3">
            {open.solution.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-royal-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-800">{s.step}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-4 bg-royal-50 border border-royal-100 rounded-xl px-3 py-2.5">
            <p className="text-xs font-bold text-royal-600">💡 Exam tip</p>
            <p className="text-[13px] text-slate-600 mt-0.5">{open.tip}</p>
          </div>
        </div>
        <p className="text-center text-[11px] text-slate-400 mt-4">{SAMPLE_NOTE}</p>
      </div>
    );
  }

  return (
    <div className="px-4 pb-28 pt-4">
      <h1 className="text-xl font-black text-navy-950">Past Questions</h1>
      <p className="text-sm text-slate-500 mt-0.5">
        Search by course code, open a question, see the AI solution step by step.
      </p>

      <div className="mt-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search course code, e.g. MTH 201"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-royal-500 shadow-sm"
        />
      </div>

      <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
        {['All', ...COURSES.map((c) => c.code)].map((code) => (
          <button
            key={code}
            onClick={() => setActiveCourse(code)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border ${
              activeCourse === code
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {code}
          </button>
        ))}
      </div>

      <button
        onClick={() => setShowUploadNote(!showUploadNote)}
        className="w-full mt-4 rounded-2xl border-2 border-dashed border-gold-400 bg-gold-50 px-4 py-3 text-left"
      >
        <p className="text-sm font-bold text-navy-950">📸 Solve from a photo</p>
        <p className="text-xs text-slate-500 mt-0.5">
          Snap a past question — AI solves it step by step. <span className="font-bold text-amber-700">Coming in the full app.</span>
        </p>
        {showUploadNote && (
          <p className="text-xs text-slate-600 mt-2 bg-white rounded-lg px-3 py-2 border border-gold-100">
            Photo upload is not active in this demo preview. The worked solutions below show exactly how the AI answer will look.
          </p>
        )}
      </button>

      <div className="mt-4 space-y-3">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <p className="text-sm font-bold text-slate-700">No sample question matches “{query}”.</p>
            <p className="text-xs text-slate-500 mt-1">Try “MTH 201” or clear the search. More courses come with real FUTA data.</p>
          </div>
        )}
        {filtered.map((pq) => (
          <button
            key={pq.id}
            onClick={() => setOpenId(pq.id)}
            className="w-full text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <span className="bg-navy-900 text-white text-xs font-bold px-2 py-1 rounded-md">{pq.course}</span>
              <span className="text-xs text-slate-500">{pq.session} · {pq.marks} marks</span>
              <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">FREE</span>
            </div>
            <p className="mt-2 text-sm font-medium text-slate-800 leading-snug line-clamp-2">{pq.question}</p>
            <p className="mt-2 text-xs font-bold text-royal-600">See AI solution →</p>
          </button>
        ))}
      </div>

      <div className="mt-5 bg-navy-900 rounded-2xl p-4 text-white">
        <p className="text-sm font-bold">🔒 Premium — last 10 years</p>
        <p className="text-xs text-blue-200 mt-1 leading-relaxed">
          Free shows the last 2 years. Premium unlocks 10 years of past questions + AI solutions for{' '}
          <span className="font-bold text-gold-400">{PREMIUM_PRICE}</span>.
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {COURSES.map((c) =>
            lockedYears(c).map((y) => (
              <span key={`${c.code}-${y}`} className="text-[11px] bg-white/10 rounded-full px-2.5 py-1 font-bold">
                {c.code} {y} 🔒
              </span>
            )),
          )}
          {COURSES.every((c) => lockedYears(c).length === 0) && (
            <span className="text-[11px] text-blue-200">Sample courses only cover free years.</span>
          )}
        </div>
        <p className="text-[11px] text-blue-300 mt-3">Payments (Paystack / Flutterwave / bank transfer) come with the full app.</p>
      </div>

      <p className="text-center text-[11px] text-slate-400 mt-4">{SAMPLE_NOTE}</p>
    </div>
  );
}
