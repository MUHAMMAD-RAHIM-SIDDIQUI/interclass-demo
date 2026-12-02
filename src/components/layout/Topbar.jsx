import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Menu, ChevronDown, LogOut, User } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { useToast } from '../../context/ToastContext';
import Avatar from '../ui/Avatar';

const DEMO_KEYS = [
  'interclass.profile',
  'interclass.gpa.courses',
  'interclass.gpa.prevCredits',
  'interclass.gpa.prevGPA',
  'interclass.prefs',
  'interclass-my-requests',
  'interclass-applied-requests',
  'interclass-threads',
  'interclass.onboarded',
];

export default function Topbar({ onMenuClick }) {
  const { profile, resetProfile } = useDemo();
  const toast = useToast();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const signOut = () => {
    DEMO_KEYS.forEach((k) => localStorage.removeItem(k));
    resetProfile();
    setMenuOpen(false);
    toast('Signed out. Your saved demo data was cleared.', 'info');
    navigate('/');
  };

  const notifications = [
    { id: 1, text: 'New CSC 301 past question added (sample)', time: '2h ago' },
    { id: 2, text: 'Adaeze Okonkwo replied to your request', time: '1d ago' },
    { id: 3, text: 'Your GPA was calculated as 4.23', time: '3d ago' },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-navy/5 bg-white/80 px-4 backdrop-blur-lg sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-navy/70 hover:bg-navy/5 lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={20} />
      </button>

      <div className="hidden items-center gap-2 sm:flex">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/20 bg-royal/5 px-3 py-1 text-[11px] font-semibold text-royal">
          <span className="h-1.5 w-1.5 rounded-full bg-royal animate-pulse" />
          DEMO PREVIEW
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-medium text-navy/50">{profile.shortUniversity} · {profile.level}</p>
        </div>

        <div className="relative">
          <button
            onClick={() => { setNotifOpen((v) => !v); setMenuOpen(false); }}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-navy/5 text-navy/70 hover:bg-navy/10"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-royal ring-2 ring-white" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-12 w-80 rounded-2xl border border-navy/5 bg-white p-2 shadow-card-lg animate-scale-in">
              <p className="px-3 py-2 text-xs font-bold uppercase tracking-widest text-navy/50">
                Notifications
              </p>
              {notifications.map((n) => (
                <div key={n.id} className="rounded-xl px-3 py-2.5 hover:bg-surface">
                  <p className="text-sm text-navy">{n.text}</p>
                  <p className="text-[11px] text-navy/40">{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => { setMenuOpen((v) => !v); setNotifOpen(false); }}
            className="flex items-center gap-2 rounded-full bg-navy/5 py-1 pl-1 pr-2.5 hover:bg-navy/10"
          >
            <Avatar
              name={profile.name}
              src={profile.avatar}
              className="h-8 w-8 rounded-full object-cover text-[11px]"
            />
            <ChevronDown size={14} className="text-navy/60" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-12 w-56 rounded-2xl border border-navy/5 bg-white p-2 shadow-card-lg animate-scale-in">
              <div className="border-b border-navy/5 px-3 py-2">
                <p className="truncate text-sm font-semibold text-navy">{profile.name}</p>
                <p className="truncate text-xs text-navy/50">{profile.email}</p>
              </div>
              <Link
                to="/app/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-navy hover:bg-surface"
              >
                <User size={16} /> My Profile
              </Link>
              <button
                onClick={signOut}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
