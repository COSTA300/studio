"use client";

import { useState, createContext, useContext, useEffect } from 'react';

type Version = 'personal' | 'enterprise';

type VersionContextType = {
  version: Version;
  toggleVersion: () => void;
  isEnterprise: boolean;
};

const VersionContext = createContext<VersionContextType | undefined>(undefined);

export function VersionProvider({ children }: { children: React.ReactNode }) {
  const [version, setVersion] = useState<Version>('personal');
  const [trialStartDate, setTrialStartDate] = useState<number | null>(null);

  useEffect(() => {
    const storedVersion = localStorage.getItem('appVersion') as Version | null;
    const storedTrialStart = localStorage.getItem('trialStartDate');
    const now = new Date().getTime();

    if (storedTrialStart) {
      const startDate = parseInt(storedTrialStart, 10);
      const thirtyDaysInMillis = 30 * 24 * 60 * 60 * 1000;
      
      if (now - startDate > thirtyDaysInMillis) {
        // Trial expired
        setVersion('personal');
        localStorage.setItem('appVersion', 'personal');
        localStorage.removeItem('trialStartDate');
        setTrialStartDate(null);
      } else {
        // Trial is active
        setTrialStartDate(startDate);
        if (storedVersion) {
          setVersion(storedVersion);
        }
      }
    } else if (storedVersion) {
        setVersion(storedVersion);
    }
  }, []);

  const toggleVersion = () => {
    setVersion(v => {
      const newVersion = v === 'personal' ? 'enterprise' : 'personal';
      localStorage.setItem('appVersion', newVersion);
      
      if (newVersion === 'enterprise') {
        const now = new Date().getTime();
        localStorage.setItem('trialStartDate', now.toString());
        setTrialStartDate(now);
      } else {
        localStorage.removeItem('trialStartDate');
        setTrialStartDate(null);
      }

      return newVersion;
    });
  };

  const isEnterprise = version === 'enterprise';

  return (
    <VersionContext.Provider value={{ version, toggleVersion, isEnterprise }}>
      {children}
    </VersionContext.Provider>
  );
}

export function useVersion() {
  const context = useContext(VersionContext);
  if (context === undefined) {
    throw new Error('useVersion must be used within a VersionProvider');
  }
  return context;
}
