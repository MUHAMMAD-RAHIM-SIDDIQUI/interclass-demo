import { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, RotateCcw, Calculator, TrendingUp, Award, Save } from 'lucide-react';
import { GRADE_SCALE, GRADE_POINTS, calculateGPA, calculateCGPA, gradeColor, performanceLabel, isCountedCourse } from '../utils/gpa';
import { storage } from '../utils/storage';
import { useToast } from '../context/ToastContext';

export const DEFAULT_COURSES = [
  { id: 1, code: 'CSC 201', title: 'Computer Programming I', creditUnit: 3, grade: 'A' },
  { id: 2, code: 'CSC 202', title: 'Object-Oriented Programming', creditUnit: 3, grade: 'B' },
  { id: 3, code: 'MTH 201', title: 'Linear Algebra', creditUnit: 2, grade: 'A' },
  { id: 4, code: 'PHY 202', title: 'Electromagnetism', creditUnit: 3, grade: 'B' },
  { id: 5, code: 'STA 201', title: 'Probability Theory', creditUnit: 2, grade: 'C' },
];

export default function GPACalculator() {
  const toast = useToast();
  const [courses, setCourses] = useState(() => storage.get('interclass.gpa.courses', DEFAULT_COURSES));
  const [prevCredits, setPrevCredits] = useState(() => storage.get('interclass.gpa.prevCredits', 0));
  const [prevGPA, setPrevGPA] = useState(() => storage.get('interclass.gpa.prevGPA', 0));

  useEffect(() => storage.set('interclass.gpa.courses', courses), [courses]);
  useEffect(() => storage.set('interclass.gpa.prevCredits', prevCredits), [prevCredits]);
  useEffect(() => storage.set('interclass.gpa.prevGPA', prevGPA), [prevGPA]);

  const result = useMemo(() => calculateGPA(courses), [courses]);
  const cgpaResult = useMemo(
    () => calculateCGPA({
      previousCredits: prevCredits,
      previousGPA: prevGPA,
      currentUnits: result.totalUnits,
      currentGPA: result.gpa,
    }),
    [prevCredits, prevGPA, result]
  );

  const perf = performanceLabel(result.gpa);

  const update = (id, key, value) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, [key]: value } : c)));
  };

  const addCourse = () => {
    const id = Date.now();
    setCourses((prev) => [
      ...prev,
      { id, code: '', title: '', creditUnit: 2, grade: 'A' },
    ]);
  };

  const removeCourse = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const reset = () => {
    setCourses(DEFAULT_COURSES);
    setPrevCredits(0);
    setPrevGPA(0);
    toast('Calculator reset to sample courses.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">GPA & CGPA Calculator</h1>
          <p className="mt-1 text-sm text-navy/60">
            A fully working calculator using a sample 5.0 grading scale (not the official FUTA policy).
          </p>
        </div>
        <button onClick={reset} className="btn-outline text-rose-600 hover:bg-rose-50">
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Course table */}
        <div className="card overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-navy/5 p-4">
            <h2 className="font-display text-lg font-bold text-navy">Courses</h2>
            <button onClick={addCourse} className="btn-primary text-xs">
              <Plus size={14} /> Add course
            </button>
          </div>

          {/* Mobile: stacked course cards (the table below is sm screens and up) */}
          <div className="space-y-3 p-4 sm:hidden">
            {courses.map((c) => (
              <div key={c.id} className="rounded-xl border border-navy/10 bg-surface p-3">
                <div className="flex gap-2">
                  <input
                    value={c.code}
                    onChange={(e) => update(c.id, 'code', e.target.value)}
                    placeholder="e.g. CSC 201"
                    className="input w-28 shrink-0 py-1.5 text-xs"
                  />
                  <input
                    value={c.title}
                    onChange={(e) => update(c.id, 'title', e.target.value)}
                    placeholder="Course title"
                    className="input min-w-0 flex-1 py-1.5 text-xs"
                  />
                  <button
                    onClick={() => removeCourse(c.id)}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-navy/40 hover:bg-rose-50 hover:text-rose-600"
                    title="Remove course"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <label>
                    <span className="label">Units</span>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      value={c.creditUnit}
                      onChange={(e) => update(c.id, 'creditUnit', e.target.value)}
                      className="input py-1.5 text-xs"
                    />
                  </label>
                  <label>
                    <span className="label">Grade</span>
                    <select
                      value={c.grade}
                      onChange={(e) => update(c.id, 'grade', e.target.value)}
                      className={`input appearance-none py-1.5 text-xs font-semibold ${gradeColor(c.grade)}`}
                    >
                      {GRADE_SCALE.map((g) => (
                        <option key={g.grade} value={g.grade}>
                          {g.grade} ({g.point.toFixed(1)})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-surface text-left text-xs font-semibold uppercase tracking-wider text-navy/50">
                <tr>
                  <th className="px-4 py-3">Course code</th>
                  <th className="px-4 py-3">Course title</th>
                  <th className="px-4 py-3 w-24">Units</th>
                  <th className="px-4 py-3 w-28">Grade</th>
                  <th className="px-4 py-3 w-12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/5">
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-2.5">
                      <input
                        value={c.code}
                        onChange={(e) => update(c.id, 'code', e.target.value)}
                        placeholder="e.g. CSC 201"
                        className="input py-1.5 text-xs"
                      />
                    </td>
                    <td className="px-4 py-2.5">
                      <input
                        value={c.title}
                        onChange={(e) => update(c.id, 'title', e.target.value)}
                        placeholder="Course title"
                        className="input py-1.5 text-xs"
                      />
                    </td>
                    <td className="px-4 py-2.5">
                      <input
                        type="number"
                        min={0}
                        max={10}
                        value={c.creditUnit}
                        onChange={(e) => update(c.id, 'creditUnit', e.target.value)}
                        className="input py-1.5 text-xs"
                      />
                    </td>
                    <td className="px-4 py-2.5">
                      <select
                        value={c.grade}
                        onChange={(e) => update(c.id, 'grade', e.target.value)}
                        className={`input appearance-none py-1.5 text-xs font-semibold ${gradeColor(c.grade)}`}
                      >
                        {GRADE_SCALE.map((g) => (
                          <option key={g.grade} value={g.grade}>
                            {g.grade} ({g.point.toFixed(1)})
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-2 py-2.5">
                      <button
                        onClick={() => removeCourse(c.id)}
                        className="grid h-8 w-8 place-items-center rounded-lg text-navy/40 hover:bg-rose-50 hover:text-rose-600"
                        title="Remove course"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {courses.length === 0 && (
            <div className="p-10 text-center text-sm text-navy/50">
              No courses yet. Click "Add course" to start.
            </div>
          )}
        </div>

        {/* Result card */}
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-royal/40 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-gold/20 blur-2xl" />
            <p className="relative text-xs font-semibold uppercase tracking-widest text-white/50">Calculated GPA</p>
            <p className="relative mt-1 font-display text-5xl font-extrabold">
              {result.gpa.toFixed(2)}
              <span className="text-lg text-white/40"> / 5.00</span>
            </p>
            <p className="relative mt-1 text-sm text-white/60">{perf.label}</p>
            <div className="relative mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-white/10 p-2.5">
                <p className="text-white/50">Credit units</p>
                <p className="mt-0.5 text-base font-bold">{result.totalUnits}</p>
              </div>
              <div className="rounded-lg bg-white/10 p-2.5">
                <p className="text-white/50">Grade points</p>
                <p className="mt-0.5 text-base font-bold">{result.totalPoints.toFixed(1)}</p>
              </div>
            </div>
            <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gold transition-all duration-500"
                style={{ width: `${(result.gpa / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* CGPA panel */}
          <div className="card p-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-navy">
              <TrendingUp size={16} className="text-royal" /> CGPA (optional)
            </h3>
            <p className="mt-1 text-xs text-navy/50">Enter your previous semester totals to combine.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <label>
                <span className="label">Prev. units</span>
                <input
                  type="number"
                  min={0}
                  value={prevCredits}
                  onChange={(e) => setPrevCredits(e.target.value)}
                  className="input py-1.5 text-sm"
                />
              </label>
              <label>
                <span className="label">Prev. GPA</span>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  max={5}
                  value={prevGPA}
                  onChange={(e) => setPrevGPA(e.target.value)}
                  className="input py-1.5 text-sm"
                />
              </label>
            </div>
            {prevCredits > 0 && (
              <div className="mt-3 rounded-xl border border-royal/15 bg-royal/5 p-3">
                <p className="text-xs font-semibold text-royal">Estimated CGPA</p>
                <p className="font-display text-2xl font-extrabold text-navy">
                  {cgpaResult.cgpa.toFixed(2)}
                  <span className="text-xs text-navy/40">{` / 5.00 · ${cgpaResult.totalUnits} total units`}</span>
                </p>
              </div>
            )}
          </div>

          {/* Grade scale */}
          <div className="card p-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-navy">
              <Award size={16} className="text-gold" /> Sample grade scale
            </h3>
            <div className="mt-3 space-y-1">
              {GRADE_SCALE.map((g) => (
                <div key={g.grade} className="flex items-center justify-between rounded-lg px-2 py-1 text-xs">
                  <span className="flex items-center gap-2">
                    <span className={`rounded px-1.5 py-0.5 font-bold ${gradeColor(g.grade)}`}>{g.grade}</span>
                    <span className="text-navy/50">{g.min}-{g.max}%</span>
                  </span>
                  <span className="font-semibold text-navy">{g.point.toFixed(1)}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-navy/40">
              Illustrative 5.0 scale. Not claimed to be FUTA's official grading policy.
            </p>
          </div>
        </div>
      </div>

      {/* Grade summary */}
      {result.courseCount > 0 && (
        <div className="card p-5">
          <h3 className="font-display text-lg font-bold text-navy">Grade summary</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {GRADE_SCALE.map((g) => {
              const count = courses.filter((c) => c.grade === g.grade && isCountedCourse(c)).length;
              return (
                <div key={g.grade} className="rounded-xl border border-navy/5 bg-surface p-3 text-center">
                  <span className={`inline-block rounded-md px-2 py-0.5 text-sm font-bold ${gradeColor(g.grade)}`}>
                    {g.grade}
                  </span>
                  <p className="mt-2 font-display text-xl font-extrabold text-navy">{count}</p>
                  <p className="text-[10px] uppercase tracking-wider text-navy/40">courses</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
