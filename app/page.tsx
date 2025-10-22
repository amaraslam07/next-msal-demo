'use client';

import { useMsal } from '@azure/msal-react';
import { AuthHandler } from '@/components/AuthHandler';

export default function Home() {
  const { accounts } = useMsal();
  const username = accounts[0]?.name || accounts[0]?.username;

  return (
    <AuthHandler>
      <div className="p-8">
        <h1 className="text-2xl font-bold">Welcome, {username}</h1>
      </div>
    </AuthHandler>
  );
}
