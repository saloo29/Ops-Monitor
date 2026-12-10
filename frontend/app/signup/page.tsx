// app/signup/page.tsx
"use client"
import { useState } from 'react';
import Link from 'next/link';
import { useSignupUser } from '@/app/hooks/useSignupUser';
import { AuthShell, inputClass } from '../auth/AuthShell';
import { getErrorMessage } from '@/lib/getErrorMessage';

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { mutate, isPending, error } = useSignupUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ email, username, password });
  };

  const message = getErrorMessage(error);

  return (
    <AuthShell title="Create account" subtitle="Join OpsMonitor">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input className={inputClass} type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <input className={inputClass} placeholder="Username" value={username}
          onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
        <input className={inputClass} type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />

        {message && <p className="text-sm text-red-500">{message}</p>}

        <button type="submit" disabled={isPending}
          className="rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2
            disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
          {isPending ? 'Creating...' : 'Create account'}
        </button>
      </form>

      <p className="text-sm text-muted-foreground mt-6 text-center">
        Have an account? <Link href="/login" className="text-indigo-500 hover:underline">Sign in</Link>
      </p>
    </AuthShell>
  );
};

export default SignupPage;