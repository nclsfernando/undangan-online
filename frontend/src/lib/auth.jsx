import { useEffect, useMemo, useState } from 'react'
import { supabase } from './supabase'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(Boolean(supabase))
  const [profile, setProfile] = useState(null)
  const userId = session?.user?.id

  // peran hanya untuk tampilan; batas akses sebenarnya ditegakkan database (RLS)
  useEffect(() => {
    if (!supabase || !userId) return undefined
    let active = true
    supabase.from('profiles').select('role').eq('id', userId).maybeSingle().then(({ data, error }) => {
      // sebelum SQL peran dijalankan, tabel profiles belum ada
      const missing = error && ['42P01', 'PGRST205'].includes(error.code)
      if (active) setProfile({ userId, role: data?.role || (missing ? 'organizer' : 'client') })
    })
    return () => { active = false }
  }, [userId])

  const role = profile && profile.userId === userId ? profile.role : null

  useEffect(() => {
    if (!supabase) return undefined

    let active = true

    supabase.auth.getSession()
      .then(({ data }) => {
        if (active) {
          setSession(data.session)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) setLoading(false)
      })

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) setSession(nextSession)
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  const value = useMemo(() => ({
    session,
    user: session?.user || null,
    loading: loading || Boolean(userId && !role),
    role,
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signUp: (email, password) => supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } }),
    resend: email => supabase.auth.resend({ type: 'signup', email, options: { emailRedirectTo: `${window.location.origin}/auth` } }),
    signOut: () => supabase.auth.signOut(),
  }), [session, loading, role, userId])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
