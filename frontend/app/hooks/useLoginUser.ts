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
      router.replace('/');
    }
  });
};