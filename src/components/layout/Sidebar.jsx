import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Sparkles,
  Users,
  Calculator,
  MessagesSquare,
  User,
  Settings,
  X,
  GraduationCap,
} from 'lucide-react';

const NAV = [
  { to: '/app', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/app/past-questions', label: 'Past Questions', icon: FileText },
  { to: '/app/ai-tutor', label: 'AI Tutor', icon: Sparkles },
  { to: '/app/tutors', label: 'Find Tutors', icon: Users },
  { to: '/app/gpa', label: 'GPA Calculator', icon: Calculator },
  { to: '/app/community', label: 'Community', icon: MessagesSquare },
  { to: '/app/profile', label: 'My Profile', icon: User },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r border-navy/5 bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-navy/5 px-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy text-gold">
              <GraduationCap size={20} />
            </span>
            <span className="font-display text-lg font-bold text-navy">Interclass</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-navy/50 hover:bg-navy/5 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="space-y-1 p-3">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-royal text-white shadow-card'
                    : 'text-navy/70 hover:bg-navy/5 hover:text-navy'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-4 left-3 right-3 rounded-xl border border-gold/30 bg-gold/10 p-3">
          <p className="text-xs font-semibold text-amber-800">Demo Mode</p>
          <p className="mt-1 text-[11px] leading-snug text-amber-800/80">
            All data shown is sample content for demonstration.
          </p>
        </div>
      </aside>
    </>
  );
}
