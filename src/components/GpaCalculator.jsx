import { useMemo, useState } from 'react';
import { GRADE_OPTIONS, GRADE_POINTS, SAMPLE_GPA_COURSES, SAMPLE_NOTE } from '../data/sampleData';

const pointsOf = (grade) => GRADE_POINTS.find((g) => g.grade === grade)?.points ?? 0;

function calcGpa(courses) {
  const units = courses.reduce((s, c) => s + Number(c.units || 0), 0);
  const points = courses.reduce((s, c) => s + Number(c.units || 0) * pointsOf(c.grade), 0);
  return { units, gpa: units > 0 ? points / units : 0 };
}

export default function GpaCalculator() {
  const [courses, setCourses] = useState(SAMPLE_GPA_COURSES);
  const [newCode, setNewCode] = useState('');
  const [newUnits, setNewUnits] = useState(3);
  const [newGrade, setNewGrade] = useState('B');

  const [curCgpa, setCurCgpa] = useState('3.50');
  const [curUnits, setCurUnits] = useState('30');
  const [nextUnits, setNextUnits] = useState('');
  const [nextGpa, setNextGpa] = useState('');

  const { units, gpa } = useMemo(() => calcGpa(courses), [courses]);

  const predicted = useMemo(() => {
    const cg = parseFloat(curCgpa);
    const cu = parseFloat(curUnits);
    const nu = parseFloat(nextUnits);
    const ng = parseFloat(nextGpa);
    if (isNaN(cg) || isNaN(cu) || isNaN(nu) || isNaN(ng) || nu <= 0 || cu < 0) return null;
    return (cg * cu + ng * nu) / (cu + nu);
  }, [curCgpa, curUnits, nextUnits, nextGpa]);

  const updateCourse = (id, field, value) =>
    setCourses((cs) => cs.map((c) => (c.id === id ? { ...c, [field]: value } : c)));

  const removeCourse = (id) => setCourses((cs) => cs.filter((c) => c.id !== id));

  const addCourse = () => {
    if (!newCode.trim()) return;
    setCourses((cs) => [
      ...cs,
      { id: `c-${Date.now()}`, code: newCode.trim().toUpperCase(), units: Number(newUnits) || 0, grade: newGrade },
    ]);
    setNewCode('');
  };

  const verdict = (v) =>
    v >= 4.5 ? 'First Class pace — keep it up.' :
    v >= 3.5 ? 'Second Class Upper pace.' :
    v >= 2.5 ? 'Second Class Lower pace.' :
    v >= 1.5 ? 'Third Class pace — push the next semester.' :
    'Below Third Class — talk to a tutor early.';

  return (
    <div className="px-4 pb-28 pt-4">
      <h1 className="text-xl font-black text-navy-950">GPA Calculator</h1>
      <p className="text-sm text-slate-500 mt-0.5">Add your courses — your GPA updates live.</p>

      <div className="mt-4 bg-navy-900 rounded-2xl p-5 text-white text-center shadow-sm">
        <p className="text-xs font-bold text-blue-300 uppercase tracking-wide">Semester GPA</p>
        <p className="text-5xl font-black mt-1 text-gold-400">{gpa.toFixed(2)}</p>
        <p className="text-xs text-blue-200 mt-1">
          {units} units · {courses.length} courses
        </p>
        <p className="text-sm text-white mt-2 font-medium">{verdict(gpa)}</p>
      </div>

      <div className="mt-4 space-y-2">
        {courses.map((c) => (
          <div key={c.id} className="bg-white rounded-xl border border-slate-200 px-3 py-2.5 flex items-center gap-2 shadow-sm">
            <input
              value={c.code}
              onChange={(e) => updateCourse(c.id, 'code', e.target.value.toUpperCase())}
              className="w-24 font-bold text-sm text-slate-800 outline-none"
            />
            <label className="flex items-center gap-1 text-xs text-slate-500">
              Units
              <input
                type="number"
                min="0"
                max="6"
                value={c.units}
                onChange={(e) => updateCourse(c.id, 'units', e.target.value)}
                className="w-12 rounded-lg border border-slate-200 px-1.5 py-1 text-sm text-center outline-none"
              />
            </label>
            <select
              value={c.grade}
              onChange={(e) => updateCourse(c.id, 'grade', e.target.value)}
              className="ml-auto rounded-lg border border-slate-200 px-2 py-1.5 text-sm font-bold bg-white outline-none"
            >
              {GRADE_OPTIONS.map((g) => (
                <option key={g} value={g}>{g} ({pointsOf(g)})</option>
              ))}
            </select>
            <button
              onClick={() => removeCourse(c.id)}
              className="text-slate-400 hover:text-red-500 font-bold px-1"
              aria-label="Remove course"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-3 bg-white rounded-xl border border-slate-200 px-3 py-2.5 flex items-center gap-2 shadow-sm">
        <input
          value={newCode}
          onChange={(e) => setNewCode(e.target.value)}
          placeholder="Course code"
          className="flex-1 min-w-0 text-sm outline-none font-bold placeholder:font-normal"
        />
        <label className="flex items-center gap-1 text-xs text-slate-500">
          Units
          <input
            type="number"
            min="0"
            max="6"
            value={newUnits}
            onChange={(e) => setNewUnits(e.target.value)}
            className="w-12 rounded-lg border border-slate-200 px-1.5 py-1 text-sm text-center outline-none"
          />
        </label>
        <select
          value={newGrade}
          onChange={(e) => setNewGrade(e.target.value)}
          className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm font-bold bg-white outline-none"
        >
          {GRADE_OPTIONS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <button
          onClick={addCourse}
          className="bg-royal-600 text-white text-sm font-bold px-3 py-1.5 rounded-lg"
        >
          + Add
        </button>
      </div>

      <div className="mt-5 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <p className="text-sm font-bold text-navy-950">CGPA Predictor</p>
        <p className="text-xs text-slate-500 mt-0.5">What happens to your CGPA next semester?</p>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <label className="text-xs text-slate-500 font-bold">
            Current CGPA
            <input
              type="number" step="0.01" min="0" max="5"
              value={curCgpa}
              onChange={(e) => setCurCgpa(e.target.value)}
              className="w-full mt-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-normal outline-none"
            />
          </label>
          <label className="text-xs text-slate-500 font-bold">
            Units done so far
            <input
              type="number" min="0"
              value={curUnits}
              onChange={(e) => setCurUnits(e.target.value)}
              className="w-full mt-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-normal outline-none"
            />
          </label>
          <label className="text-xs text-slate-500 font-bold">
            Next semester units
            <input
              type="number" min="0"
              value={nextUnits}
              onChange={(e) => setNextUnits(e.target.value)}
              placeholder="e.g. 18"
              className="w-full mt-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-normal outline-none"
            />
          </label>
          <label className="text-xs text-slate-500 font-bold">
            Expected next GPA
            <input
              type="number" step="0.01" min="0" max="5"
              value={nextGpa}
              onChange={(e) => setNextGpa(e.target.value)}
              placeholder="e.g. 4.20"
              className="w-full mt-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-normal outline-none"
            />
          </label>
        </div>
        <div className="mt-3 bg-gold-50 border border-gold-100 rounded-xl px-3 py-2.5 text-center">
          {predicted === null ? (
            <p className="text-sm text-slate-500">Fill in next semester units + expected GPA to see your predicted CGPA.</p>
          ) : (
            <>
              <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">Predicted CGPA</p>
              <p className="text-3xl font-black text-navy-950">{predicted.toFixed(2)}</p>
              <p className="text-xs text-slate-500 mt-0.5">{verdict(predicted)}</p>
            </>
          )}
        </div>
      </div>

      <div className="mt-5 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <p className="text-sm font-bold text-navy-950">Grading scale used here</p>
        <p className="text-[11px] text-slate-400 mt-0.5">Sample 5-point scale — confirm against FUTA's official scale before launch.</p>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {GRADE_POINTS.map((g) => (
            <div key={g.grade} className="bg-slate-50 rounded-xl px-2 py-2 text-center">
              <p className="font-black text-navy-950">{g.grade} = {g.points}</p>
              <p className="text-[11px] text-slate-500">{g.range}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-[11px] text-slate-400 mt-4">{SAMPLE_NOTE}</p>
    </div>
  );
}
