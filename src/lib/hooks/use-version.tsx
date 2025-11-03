"use client";

import { useState, createContext, useContext, useEffect } from 'react';
import { useDoc, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

type Version = 'personal' | 'enterprise';

type VersionContextType = {
  version: Version;
  isEnterprise: boolean;
  isLoading: boolean;
};

const VersionContext = createContext<VersionContextType | undefined>(undefined);

export function VersionProvider({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  
  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, `users/${user.uid}/userProfile`, 'main');
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<{ accountType: Version }>(userProfileRef);

  const [version, setVersion] = useState<Version>('personal');
  
  useEffect(() => {
    if (userProfile) {
      setVersion(userProfile.accountType || 'personal');
    } else if (!isUserLoading && !user) {
      // If there's no user and auth is not loading, default to personal
      setVersion('personal');
    }
  }, [userProfile, user, isUserLoading]);

  const isLoading = isUserLoading || (!!user && isProfileLoading);
  const isEnterprise = version === 'enterprise';

  return (
    <VersionContext.Provider value={{ version, isEnterprise, isLoading }}>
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
