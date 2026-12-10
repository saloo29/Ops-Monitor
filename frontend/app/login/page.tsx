"use client"

import { useLoginUser } from "@/app/hooks/useLoginUser";
import { useState } from "react";
import { AuthShell, inputClass } from "../auth/AuthShell";
import { getErrorMessage } from "@/lib/getErrorMessage";
import Link  from "next/link"

const LoginPage = () => {
  const [ username, setUsername ] = useState("");
  const [ password, setPassword ] = useState("");
  const { mutate, isPending, error} = useLoginUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({username, password})
  };

  const message = getErrorMessage(error);

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to OpsMonitor">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input 
          className={inputClass} 
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />
        <input 
          className={inputClass} 
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {message && <p className="text-sm text-red-500">{message}</p>}

        <button 
          type="submit" 
          disabled={isPending}
          className="rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2
            disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p className="text-sm text-muted-foreground mt-6 text-center">
        No account? <Link href="/signup" className="text-indigo-500 hover:underline">Sign up</Link>
      </p>
    </AuthShell>
  )
}

export default LoginPage;