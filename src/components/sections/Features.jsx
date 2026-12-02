import { FileText, Users, Calculator, MessagesSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    id: 'past-questions',
    icon: FileText,
    title: 'Past Questions & AI Solutions',
    desc: 'Browse organised past questions by course, year and semester, then get step-by-step explanations.',
    cta: 'Explore library',
    to: '/app/past-questions',
    tone: 'bg-royal/10 text-royal',
  },
  {
    id: 'tutors',
    icon: Users,
    title: 'Find Expert Tutors',
    desc: 'Discover verified peer tutors in your department, compare rates and request sessions.',
    cta: 'Find a tutor',
    to: '/app/tutors',
    tone: 'bg-emerald-100 text-emerald-700',
  },
  {
    id: 'gpa',
    icon: Calculator,
    title: 'GPA & CGPA Calculator',
    desc: 'A fully working calculator with grade-point mapping, credit units and instant GPA results.',
    cta: 'Calculate now',
    to: '/app/gpa',
    tone: 'bg-gold/20 text-amber-700',
  },
  {
    icon: MessagesSquare,
    title: 'Study Groups',
    desc: 'Collaborate with classmates in topic-focused groups and shared class chats.',
    cta: 'Join the community',
    to: '/app/community',
    tone: 'bg-violet-100 text-violet-700',
  },
];

export default function Features() {
  return (
    <section id="features" className="container-x scroll-mt-20 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal">Features</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          Everything you need to excel academically
        </h2>
        <p className="mt-3 text-navy/60">
          Built around the real challenges Nigerian students face, from last-minute revision to finding the right tutor.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            id={f.id}
            className="group card flex scroll-mt-20 flex-col p-6 transition hover:-translate-y-1 hover:shadow-card-lg"
          >
            <span className={`grid h-12 w-12 place-items-center rounded-xl ${f.tone}`}>
              <f.icon size={22} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-navy">{f.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/60">{f.desc}</p>
            <Link
              to={f.to}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal hover:gap-2 transition-all"
            >
              {f.cta} <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
