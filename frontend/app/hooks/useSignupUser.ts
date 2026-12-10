import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { signupService } from '../services/authService';

export const useSignupUser = () => {
  const router = useRouter();
  return useMutation({
    mutationFn: signupService,
    onSuccess: () => router.replace('/login'),
  });
};