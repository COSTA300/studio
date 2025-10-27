"use client";

import { useState, createContext, useContext } from 'react';

type Version = 'personal' | 'enterprise';

type VersionContextType = {
  version: Version;
  toggleVersion: () => void;
  isEnterprise: boolean;
};

const VersionContext = createContext<VersionContextType | undefined>(undefined);

export function VersionProvider({ children }: { children: React.ReactNode }) {
  // In a real app, this would come from user data/authentication context
  const [version, setVersion] = useState<Version>('personal');

  const toggleVersion = () => {
    setVersion(v => (v === 'personal' ? 'enterprise' : 'personal'));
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
