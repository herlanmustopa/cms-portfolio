import { api } from '@/lib/axios'

export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }).then((r) => r.data),
  profile: () => api.get('/auth/profile').then((r) => r.data),
}
