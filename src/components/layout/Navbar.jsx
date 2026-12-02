import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/#features', label: 'Features', hash: true },
  { to: '/#past-questions', label: 'Past Questions', hash: true },
  { to: '/#tutors', label: 'Find Tutors', hash: true },
  { to: '/#gpa', label: 'GPA Calculator', hash: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleHashNav = (to) => {
    setOpen(false);
    const [path, hash] = to.split('#');
    navigate(path || '/');
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-navy/5 bg-surface/80 backdrop-blur-lg">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy text-gold">
            <GraduationCap size={20} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-navy">
            Interclass
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) =>
            l.hash ? (
              <button
                key={l.label}
                onClick={() => handleHashNav(l.to)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-navy/70 hover:bg-navy/5 hover:text-navy transition"
              >
                {l.label}
              </button>
            ) : (
              <NavLink
                key={l.label}
                to={l.to}
                className="rounded-lg px-3 py-2 text-sm font-medium text-navy/70 hover:bg-navy/5 hover:text-navy transition"
              >
                {l.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link to="/signin" className="btn-ghost">Sign In</Link>
          <Link to="/onboarding" className="btn-primary">Get Started</Link>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-navy md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy/5 bg-white md:hidden animate-fade-in">
          <div className="container-x flex flex-col gap-1 py-3">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() =>
                  l.hash
                    ? handleHashNav(l.to)
                    : (setOpen(false), navigate(l.to))
                }
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-navy/80 hover:bg-navy/5"
              >
                {l.label}
              </button>
            ))}
            <div className="mt-2 flex gap-2">
              <Link to="/signin" onClick={() => setOpen(false)} className="btn-outline flex-1">Sign In</Link>
              <Link to="/onboarding" onClick={() => setOpen(false)} className="btn-primary flex-1">Get Started</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
