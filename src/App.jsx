import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { DemoProvider } from './context/DemoContext';
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import Onboarding from './pages/Onboarding';
import DashboardLayout from './components/layout/DashboardLayout';
import Overview from './pages/Overview';
import PastQuestions from './pages/PastQuestions';
import AITutor from './pages/AITutor';
import FindTutors from './pages/FindTutors';
import GPACalculator from './pages/GPACalculator';
import Community from './pages/Community';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-surface p-6 text-center">
      <div>
        <p className="font-display text-6xl font-extrabold text-navy/20">404</p>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-navy">Page not found</h1>
        <p className="mt-2 text-sm text-navy/60">The page you're looking for doesn't exist in this demo.</p>
        <Link to="/" className="btn-primary mt-6">Back to home</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <DemoProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/app" element={<DashboardLayout />}>
              <Route index element={<Overview />} />
              <Route path="past-questions" element={<PastQuestions />} />
              <Route path="ai-tutor" element={<AITutor />} />
              <Route path="tutors" element={<FindTutors />} />
              <Route path="gpa" element={<GPACalculator />} />
              <Route path="community" element={<Community />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DemoProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
