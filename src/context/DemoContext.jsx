import { createContext, useContext, useEffect, useState } from 'react';
import { storage } from '../utils/storage';

const DemoContext = createContext(null);

const DEFAULT_PROFILE = {
  name: 'Alex Johnson',
  email: 'alex.johnson@futa.edu.ng',
  university: 'Federal University of Technology, Akure',
  shortUniversity: 'FUTA',
  department: 'Computer Science',
  level: '200L',
  role: 'Student',
  matric: 'CSC/22/1042',
  avatar:
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80&auto=format&fit=crop',
  bio: '200L Computer Science student at FUTA. Passionate about software engineering and algorithms.',
};

export function DemoProvider({ children }) {
  const [profile, setProfile] = useState(() =>
    storage.get('interclass.profile', DEFAULT_PROFILE)
  );

  useEffect(() => {
    storage.set('interclass.profile', profile);
  }, [profile]);

  const resetProfile = () => setProfile(DEFAULT_PROFILE);

  return (
    <DemoContext.Provider value={{ profile, setProfile, resetProfile, DEFAULT_PROFILE }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}
