'use client';

import { useEffect } from 'react';
import { useMsal } from '@azure/msal-react';
import { loginRequest } from '@/lib/msalConfig';

export function AuthHandler({ children }: { children: React.ReactNode }) {
  const { instance, accounts, inProgress } = useMsal();

  useEffect(() => {
    if (inProgress === 'none' && accounts.length === 0) {
      instance.loginRedirect(loginRequest);
    }
  }, [instance, accounts, inProgress]);

  if (accounts.length === 0) {
    return <div>Redirecting to login...</div>;
  }

  return <>{children}</>;
}
