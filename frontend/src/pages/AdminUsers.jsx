import { useEffect, useState } from 'react'
import { useAuth } from '../lib/auth-context'
import { listProfiles, setUserRole } from '../lib/data'
import './roles.css'

export default function AdminUsers() {
  const { user } = useAuth()
  const [profiles, setProfiles] = useState([])
  const [notice, setNotice] = useState('')

  useEffect(() => {
    listProfiles().then(setProfiles).catch(error => setNotice(error.message))
  }, [])

  async function change(profile, role) {
    try {
      await setUserRole(profile.id, role)
      setProfiles(list => list.map(item => item.id === profile.id ? { ...item, role } : item))
      setNotice(`${profile.email} sekarang ${role}.`)
    } catch (error) {
      setNotice(error.message)
    }
  }

  return (
    <div className="role-page">
      <a href="/dashboard">← Dashboard</a>
      <h1>Kelola Akun</h1>
      {notice && <p role="status">{notice}</p>}
      <ul className="guest-list">
        {profiles.map(profile => (
          <li key={profile.id}>
            <span><strong>{profile.email}</strong></span>
            <select value={profile.role} disabled={profile.id === user.id} onChange={e => change(profile, e.target.value)} aria-label={`Peran ${profile.email}`}>
              <option value="super_admin">Super Admin</option>
              <option value="organizer">Organizer</option>
              <option value="client">Client</option>
            </select>
          </li>
        ))}
      </ul>
    </div>
  )
}
