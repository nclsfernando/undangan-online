import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'
import { isSupabaseConfigured } from '../lib/supabase'
import './auth.css'

export default function Auth() {
  const { user, signIn, signUp } = useAuth()
  const location = useLocation()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const redirect = new URLSearchParams(location.search).get('redirect') || '/dashboard'

  if (user) return <Navigate to={redirect} replace />

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')

    try {
      const action = mode === 'login' ? signIn : signUp
      const { error } = await action(email.trim(), password)
      if (error) throw error
      setMessage(mode === 'login'
        ? 'Login berhasil.'
        : 'Akun dibuat. Cek email untuk konfirmasi bila diperlukan.')
    } catch (error) {
      setMessage(error.message || 'Autentikasi gagal.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <a className="auth-brand" href="/">UNDANGAN<span>.</span></a>
        <p className="auth-eyebrow">ORGANIZER ACCOUNT</p>
        <h1>{mode === 'login' ? 'Masuk ke dashboard' : 'Buat akun organizer'}</h1>
        <p>Kelola undangan dan RSVP dari satu akun.</p>

        {!isSupabaseConfigured && (
          <p className="auth-error" role="alert">
            Supabase belum dikonfigurasi.
          </p>
        )}

        <form onSubmit={submit}>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            required
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            minLength={6}
            value={password}
            onChange={event => setPassword(event.target.value)}
            required
          />

          <button type="submit" disabled={busy || !isSupabaseConfigured}>
            {busy ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar'}
          </button>
        </form>

        {message && <p className="auth-message" role="status">{message}</p>}

        <button
          type="button"
          className="auth-switch"
          onClick={() => {
            setMode(mode === 'login' ? 'register' : 'login')
            setMessage('')
          }}
        >
          {mode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
        </button>
      </section>
    </main>
  )
}
