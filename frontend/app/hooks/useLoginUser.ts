import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { loginService } from '../services/authService';

export const useLoginUser = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: loginService,
    onSuccess: (res) => {
      localStorage.setItem('accessToken', res.accessToken);
      localStorage.setItem('username', res.data.username)
      const returnTo = new URLSearchParams(window.location.search).get('returnTo');
      const destination = returnTo && returnTo.startsWith('/') && !returnTo.startsWith('//')
        ? returnTo
        : '/dashboard';
      router.replace(destination);
    }
  });
};
