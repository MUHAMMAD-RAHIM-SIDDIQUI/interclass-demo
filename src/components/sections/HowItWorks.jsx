import { UserPlus, BookOpen, MessagesSquare, TrendingUp } from 'lucide-react';

const STEPS = [
  { icon: UserPlus, title: 'Join your university', desc: 'Sign in with your campus details or explore the demo instantly.' },
  { icon: BookOpen, title: 'Find academic resources', desc: 'Search past questions by course, year, level and semester.' },
  { icon: MessagesSquare, title: 'Connect with tutors', desc: 'Book sessions with verified peers who already aced your course.' },
  { icon: TrendingUp, title: 'Track your progress', desc: 'Calculate GPA and watch your academic performance improve.' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="container-x py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal">How It Works</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          Four steps from struggle to success
        </h2>
      </div>

      <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <div key={s.title} className="relative card p-6">
            <span className="absolute right-5 top-5 font-display text-3xl font-extrabold text-navy/5">
              0{i + 1}
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-gold">
              <s.icon size={22} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-navy">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy/60">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
