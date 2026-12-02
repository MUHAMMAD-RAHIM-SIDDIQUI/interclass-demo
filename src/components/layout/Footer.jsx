import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Twitter, Linkedin, Instagram } from 'lucide-react';

const PLATFORM_LINKS = [
  { label: 'Past Questions', to: '/app/past-questions' },
  { label: 'AI Tutor', to: '/app/ai-tutor' },
  { label: 'Find Tutors', to: '/app/tutors' },
  { label: 'GPA Calculator', to: '/app/gpa' },
];

const COMPANY_LINKS = [
  { label: 'About', to: '/' },
  { label: 'Features', hash: 'features' },
  { label: 'How it works', hash: 'how' },
  { label: 'Roadmap', hash: 'roadmap' },
];

export default function Footer() {
  const navigate = useNavigate();

  const goToSection = (hash) => {
    navigate('/');
    setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <footer className="mt-24 border-t border-navy/10 bg-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy text-gold">
              <GraduationCap size={20} />
            </span>
            <span className="font-display text-lg font-bold text-navy">Interclass</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-navy/60">
            The student-to-student education network. Learn Together. Grow Together.
          </p>
          <div className="mt-4 flex gap-2">
            {[Twitter, Linkedin, Instagram].map((Icon, i) => (
              <button
                key={i}
                className="grid h-9 w-9 place-items-center rounded-lg bg-navy/5 text-navy/60 hover:bg-royal/10 hover:text-royal transition"
                aria-label="Social link"
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-navy/50">Platform</h4>
          <ul className="mt-3 space-y-2">
            {PLATFORM_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-navy/70 hover:text-royal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-navy/50">Company</h4>
          <ul className="mt-3 space-y-2">
            {COMPANY_LINKS.map((l) => (
              <li key={l.label}>
                {l.hash ? (
                  <button
                    onClick={() => goToSection(l.hash)}
                    className="text-sm text-navy/70 hover:text-royal"
                  >
                    {l.label}
                  </button>
                ) : (
                  <Link to={l.to} className="text-sm text-navy/70 hover:text-royal">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-navy/50">Demo note</h4>
          <p className="mt-3 text-sm leading-relaxed text-navy/60">
            Demo preview. Sample content only, no real payments, accounts or admin operations.
          </p>
        </div>
      </div>
      <div className="border-t border-navy/5">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Interclass Demo. Sample content for demonstration purposes only.</p>
          <p>Built with care for FUTA · Nigerian universities</p>
        </div>
      </div>
    </footer>
  );
}
