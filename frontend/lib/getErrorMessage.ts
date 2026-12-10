import { isAxiosError } from 'axios';

export const getErrorMessage = (error: unknown) =>
  isAxiosError(error)
    ? error.response?.data?.message ?? 'Something went wrong'
    : null;