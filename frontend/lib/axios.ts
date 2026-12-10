import axios from "axios";

 const api = axios.create({
  baseURL : process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const isAuthCall =
      error.config?.url?.includes('/users/login') ||
      error.config?.url?.includes('/users/signup');

    if (error.response?.status === 401 && !isAuthCall && typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('username');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;