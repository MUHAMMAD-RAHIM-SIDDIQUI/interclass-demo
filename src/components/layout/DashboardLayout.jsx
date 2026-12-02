import { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { storage } from '../../utils/storage';

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  // The app is entered through onboarding (or the Sign In demo button),
  // which sets this flag. Signing out clears the flag, so a signed-out
  // visitor is sent back to onboarding instead of landing straight back
  // in the app as the default profile.
  if (!storage.get('interclass.onboarded', false)) {
    return <Navigate to="/onboarding" replace />;
  }
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={() => setOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
