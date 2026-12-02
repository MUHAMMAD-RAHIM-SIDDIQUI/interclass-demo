import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, FileText, Eye, SlidersHorizontal, Sparkles } from 'lucide-react';
import { PAST_QUESTIONS } from '../data/questions';
import { DEPARTMENTS, LEVELS, YEARS, SEMESTERS } from '../data/courses';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import { useToast } from '../context/ToastContext';

export default function PastQuestions() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');
  const [level, setLevel] = useState('All');
  const [year, setYear] = useState('All');
  const [semester, setSemester] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [selected, setSelected] = useState(null);
  const toast = useToast();
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return PAST_QUESTIONS.filter((q) => {
      const matchQuery =
        !query ||
        q.code.toLowerCase().includes(query.toLowerCase()) ||
        q.title.toLowerCase().includes(query.toLowerCase());
      const matchDept = department === 'All' || q.department === department;
      const matchLevel = level === 'All' || q.level === level;
      const matchYear = year === 'All' || q.year === year;
      const matchSem = semester === 'All' || q.semester === semester;
      return matchQuery && matchDept && matchLevel && matchYear && matchSem;
    });
  }, [query, department, level, year, semester]);

  const reset = () => {
    setQuery('');
    setDepartment('All');
    setLevel('All');
    setYear('All');
    setSemester('All');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Past Questions Library</h1>
          <p className="mt-1 text-sm text-navy/60">
            Sample resources for demo purposes. All papers are illustrative examples, not copyrighted material.
          </p>
        </div>
        <button onClick={() => setShowFilters((v) => !v)} className="btn-outline lg:hidden">
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by course code or title (e.g. CSC 301)"
              className="input pl-10"
            />
          </div>
          <button onClick={reset} className="btn-ghost">Reset filters</button>
        </div>

        <div className={`mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ${showFilters ? '' : 'hidden lg:grid'}`}>
          <FilterSelect label="Department" value={department} setValue={setDepartment} options={['All', ...DEPARTMENTS]} />
          <FilterSelect label="Level" value={level} setValue={setLevel} options={['All', ...LEVELS]} />
          <FilterSelect label="Year" value={year} setValue={setYear} options={['All', ...YEARS]} />
          <FilterSelect label="Semester" value={semester} setValue={setSemester} options={['All', ...SEMESTERS]} />
        </div>
      </div>

      <p className="text-sm text-navy/50">
        Showing <span className="font-semibold text-navy">{filtered.length}</span> of {PAST_QUESTIONS.length} sample resources
      </p>

      {filtered.length === 0 ? (
        <div className="card grid place-items-center p-14 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-royal/10 text-royal">
            <FileText size={28} />
          </span>
          <h3 className="mt-4 font-display text-lg font-bold text-navy">No resources match your filters</h3>
          <p className="mt-1 max-w-sm text-sm text-navy/50">Try adjusting your search or clearing filters.</p>
          <button onClick={reset} className="btn-primary mt-5">Clear filters</button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((q) => (
            <div key={q.id} className="card flex flex-col p-5 transition hover:-translate-y-1 hover:shadow-card-lg">
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-lg bg-royal/10 px-2.5 py-1 text-xs font-bold text-royal">{q.code}</span>
                <Badge tone={q.access === 'Free' ? 'free' : 'premium'}>{q.access}</Badge>
              </div>
              <h3 className="mt-3 font-display text-base font-bold leading-snug text-navy">{q.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-navy/50">
                <span className="rounded bg-surface px-2 py-0.5">{q.department}</span>
                <span className="rounded bg-surface px-2 py-0.5">{q.level}</span>
                <span className="rounded bg-surface px-2 py-0.5">{q.year}</span>
                <span className="rounded bg-surface px-2 py-0.5">{q.semester} Sem</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-navy/50">
                <FileText size={14} /> {q.fileType} · {q.pages} pages
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => setSelected(q)} className="btn-primary flex-1 text-xs">
                  <Eye size={14} /> View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} size="lg">
        {selected && (
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-royal/10 px-2.5 py-1 text-xs font-bold text-royal">{selected.code}</span>
              <Badge tone={selected.access === 'Free' ? 'free' : 'premium'}>{selected.access}</Badge>
              <span className="text-xs text-navy/40">Sample Material</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-navy">{selected.title}</h2>
            <p className="mt-1 text-sm text-navy/60">
              {selected.department} · {selected.level} · {selected.year} · {selected.semester} Semester
            </p>

            <div className="mt-5 rounded-xl border border-navy/10 bg-surface p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-navy/50">Sample preview</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-navy/60">
                <p>Format: {selected.fileType}</p>
                <p>Pages: {selected.pages}</p>
                <p>Semester: {selected.semester}</p>
                <p>PDF file: not included in this demo</p>
              </div>
            </div>

            <h3 className="mt-6 font-display text-base font-bold text-navy">Sample Questions</h3>
            <ol className="mt-3 space-y-2">
              {selected.questions.map((qq, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-navy/5 bg-white p-3 text-sm text-navy/80">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-navy text-[11px] font-bold text-gold">
                    {i + 1}
                  </span>
                  {qq}
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  const question = selected.questions[0];
                  setSelected(null);
                  navigate('/app/ai-tutor', { state: { question, code: selected.code } });
                }}
                className="btn-primary"
              >
                <Sparkles size={16} /> Ask AI Tutor
              </button>
              <button onClick={() => setSelected(null)} className="btn-outline ml-auto">
                Close
              </button>
            </div>
            <p className="mt-4 text-[11px] text-navy/40">
              This is an illustrative sample. Interclass does not host copyrighted examination papers without permission.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}

function FilterSelect({ label, value, setValue, options }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select value={value} onChange={(e) => setValue(e.target.value)} className="input appearance-none">
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
