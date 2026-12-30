"use client"
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const PUBLIC_PATHS = ['/login', '/signup'];

const getStoredToken = () => {
  const token = localStorage.getItem('accessToken');

  if (!token || token.split('.').length !== 3) {
    return null;
  }

  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));

    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
      return null;
    }

    return token;
  } catch {
    return null;
  }
};

const getSafeReturnTo = () => {
  const returnTo = new URLSearchParams(window.location.search).get('returnTo');

  if (!returnTo || !returnTo.startsWith('/') || returnTo.startsWith('//')) {
    return '/dashboard';
  }

  return returnTo;
};

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (!active) return;

      const token = getStoredToken();
      const isPublic = PUBLIC_PATHS.includes(pathname);

      if (!token) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('username');
      }

      if (!token && !isPublic) {
        setReady(false);
        const destination = `${window.location.pathname}${window.location.search}`;
        router.replace(`/login?returnTo=${encodeURIComponent(destination)}`);
        return;
      }

      if (token && isPublic) {
        setReady(false);
        router.replace(getSafeReturnTo());
        return;
      }

      setReady(true);
    });

    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (!ready) {
    return <p role="status">Checking authentication...</p>;
  }

  return <>{children}</>;
};

export default AuthGuard;
