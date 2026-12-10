"use client"
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const PUBLIC_PATHS = ['/login', '/signup'];

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const isPublic = PUBLIC_PATHS.includes(pathname);

    if (!token && !isPublic) {
      router.replace('/login')
    } else if (token && isPublic) {
      router.replace('/dashboard')
    }
  }, [pathname, router]);

  const tokenAvailable =
    typeof window !== "undefined" &&
    localStorage.getItem("accessToken");

  const isPublic = PUBLIC_PATHS.includes(pathname);

  if (!tokenAvailable && !isPublic) return null;
  if (tokenAvailable && isPublic) return null;

  return ready ? <>{children}</> : null;
};

export default AuthGuard;