import { authApi } from '@/api/auth'
import { Brand } from '@/components/layout/Brand'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuthStore } from '@/stores/auth.store'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { z } from 'zod'

const schema = z.object({ email: z.string().email('Masukkan alamat email yang valid.'), password: z.string().min(6, 'Password minimal 6 karakter.') })
type FormData = z.infer<typeof schema>
export default function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore(s => s.setAuth)
  const authenticated = useAuthStore(s => s.isAuthenticated)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const onSubmit = async (data: FormData) => {
    try {
      setError('')
      const response = await authApi.login(data.email, data.password)
      setAuth(response.user, response.accessToken, response.refreshToken)
      navigate('/')
    } catch { setError('Login gagal. Periksa email, password, dan koneksi kamu.') }
  }
  if (authenticated) return <Navigate to="/" replace />
  return (
    <div className="login-page">
      <section className="login-story">
        <Brand compact />
        <div className="login-story-content"><h1>A little space for<br />your next big thing.</h1><p>Your work, your story. All in one place.</p>
          <div className="login-paper-art" aria-hidden="true"><span /><span /><span /></div>
        </div>
        <a className="login-domain" href="https://herlanmustopa.com" target="_blank" rel="noreferrer">herlanmustopa.com</a>
      </section>
      <section className="login-form-side" aria-label="Sign in">
        <div className="login-mobile-brand"><Brand compact /></div>
        <div className="login-form-wrap">
          <h2>Welcome back.</h2><p className="login-subtitle">Sign in to manage your portfolio.</p>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Input label="Email" type="email" autoComplete="username" placeholder="you@example.com" {...register('email')} error={errors.email?.message} />
            <div className="password-field">
              <Input label="Password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="••••••••" className="!pr-12" {...register('password')} error={errors.password?.message} />
              <button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </div>
            {error && <p role="alert" className="save-feedback error">{error}</p>}
            <Button type="submit" loading={isSubmitting} className="w-full" size="lg">Sign In{!isSubmitting && <ArrowRight size={16} />}</Button>
          </form>
          <p className="login-security"><LockKeyhole size={13} />Your portfolio workspace, securely yours.</p>
        </div>
        <p className="login-copyright">Portfolio CMS © {new Date().getFullYear()}</p>
      </section>
    </div>
  )
}
