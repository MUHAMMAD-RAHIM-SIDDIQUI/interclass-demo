// sample 5.0 scale for the demo
export const GRADE_SCALE = [
  { grade: 'A', point: 5.0, min: 70, max: 100 },
  { grade: 'B', point: 4.0, min: 60, max: 69 },
  { grade: 'C', point: 3.0, min: 50, max: 59 },
  { grade: 'D', point: 2.0, min: 45, max: 49 },
  { grade: 'E', point: 1.0, min: 40, max: 44 },
  { grade: 'F', point: 0.0, min: 0, max: 39 },
];

export const GRADE_POINTS = Object.fromEntries(
  GRADE_SCALE.map((g) => [g.grade, g.point])
);

// A row only counts once the student has named it. "Add course" creates a
// blank row (no code/title, 2 units, grade A) — it must not move the GPA,
// total units, or grade summary counts until it is filled in.
export function isCountedCourse(c) {
  return (
    !!c.grade &&
    Number(c.creditUnit) > 0 &&
    String(c.code ?? '').trim() !== '' &&
    String(c.title ?? '').trim() !== ''
  );
}

export function calculateGPA(courses) {
  const valid = courses.filter(isCountedCourse);
  const totalUnits = valid.reduce((s, c) => s + Number(c.creditUnit), 0);
  const totalPoints = valid.reduce(
    (s, c) => s + Number(c.creditUnit) * (GRADE_POINTS[c.grade] ?? 0),
    0
  );
  const gpa = totalUnits > 0 ? totalPoints / totalUnits : 0;
  return {
    gpa: Number(gpa.toFixed(2)),
    totalUnits,
    totalPoints,
    courseCount: valid.length,
  };
}

export function calculateCGPA({
  previousCredits,
  previousGPA,
  currentUnits,
  currentGPA,
}) {
  const prevUnits = Number(previousCredits) || 0;
  const prevGPA = Number(previousGPA) || 0;
  const curUnits = Number(currentUnits) || 0;
  const curGPA = Number(currentGPA) || 0;
  const totalUnits = prevUnits + curUnits;
  if (totalUnits === 0) return { cgpa: 0, totalUnits: 0 };
  const cgpa = (prevUnits * prevGPA + curUnits * curGPA) / totalUnits;
  return { cgpa: Number(cgpa.toFixed(2)), totalUnits };
}

export function gradeColor(grade) {
  const map = {
    A: 'bg-emerald-100 text-emerald-700',
    B: 'bg-blue-100 text-blue-700',
    C: 'bg-amber-100 text-amber-700',
    D: 'bg-orange-100 text-orange-700',
    E: 'bg-rose-100 text-rose-700',
    F: 'bg-red-100 text-red-700',
  };
  return map[grade] || 'bg-slate-100 text-slate-700';
}

export function performanceLabel(gpa) {
  if (gpa >= 4.5) return { label: 'First Class', color: 'text-emerald-600' };
  if (gpa >= 3.5) return { label: "Second Class Upper", color: 'text-blue-600' };
  if (gpa >= 2.4) return { label: "Second Class Lower", color: 'text-amber-600' };
  if (gpa >= 1.5) return { label: 'Third Class', color: 'text-orange-600' };
  if (gpa > 0) return { label: 'Pass', color: 'text-rose-600' };
  return { label: 'No grade yet', color: 'text-navy/40' };
}
