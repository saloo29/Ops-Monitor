import api from '@/lib/axios'
import { LoginPayload, LoginResponse, SignupPayload, SignupResponse } from '../types/types'

export const loginService = async (payload: LoginPayload): Promise <LoginResponse> => {
  const response =  await api.post<LoginResponse>('/api/users/login', payload)
  return response.data
}

export const signupService = async (payload: SignupPayload): Promise<SignupResponse> => {
  const response = await api.post<SignupResponse>('/api/users/signup', payload);
  return response.data;
};