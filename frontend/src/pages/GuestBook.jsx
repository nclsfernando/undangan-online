import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../lib/auth-context'
import { checkIn, getOwnerId, listGuests, submitRsvp } from '../lib/data'
import './roles.css'

export default function GuestBook() {
  const id = window.location.pathname.split('/').filter(Boolean)[2]
  const { role, user } = useAuth()
  const [ownerId, setOwnerId] = useState(null)
  const canEdit = role === 'super_admin' || ownerId === user?.id
  useEffect(() => { getOwnerId(id).then(setOwnerId).catch(() => {}) }, [id])
  const [guests, setGuests] = useState([])
  const [search, setSearch] = useState('')
  const [name, setName] = useState('')
  const [count, setCount] = useState(1)
  const [notice, setNotice] = useState('Memuat buku tamu...')

  const load = useCallback(() => listGuests(id)
    .then(data => { setGuests(data); setNotice('') })
    .catch(error => setNotice(error.message)), [id])
  useEffect(() => { load() }, [load])

  async function mark(guest, present, people = guest.checked_in_guests || guest.guests || 1) {
    try {
      await checkIn(guest.id, present, people)
      await load()
    } catch (error) {
      setNotice(error.message)
    }
  }

  async function addWalkIn(event) {
    event.preventDefault()
    if (!name.trim()) return
    try {
      const guestId = await submitRsvp(id, { name: name.trim(), attendance: 'Hadir', guests: count, message: '' })
      await checkIn(guestId, true, count)
      setName('')
      setCount(1)
      await load()
    } catch (error) {
      setNotice(error.message)
    }
  }

  const present = guests.filter(guest => guest.checked_in_at)
  const total = (list, field) => list.reduce((sum, guest) => sum + (guest[field] || 0), 0)
  const shown = guests.filter(guest => guest.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="role-page">
      <a href="/dashboard">← Dashboard</a>
      <h1>Buku Tamu</h1>
      <div className="role-stats">
        <p><strong>{guests.length}</strong>konfirmasi hadir</p>
        <p><strong>{total(guests, 'guests')}</strong>orang (RSVP)</p>
        <p><strong>{present.length}</strong>sudah datang</p>
        <p><strong>{total(present, 'checked_in_guests')}</strong>orang datang</p>
      </div>
      <div className="role-row">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama tamu" aria-label="Cari nama tamu" />
        <button type="button" onClick={load}>Muat ulang</button>
      </div>
      {notice && <p role="status">{notice}</p>}
      <ul className="guest-list">
        {shown.map(guest => (
          <li key={guest.id} className={guest.checked_in_at ? 'present' : ''}>
            <label>
              <input type="checkbox" checked={Boolean(guest.checked_in_at)} disabled={!canEdit} onChange={e => mark(guest, e.target.checked)} />
              <span><strong>{guest.name}</strong><small>RSVP {guest.guests} orang{guest.checked_in_at ? ` · datang ${new Date(guest.checked_in_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}` : ''}</small></span>
            </label>
            {guest.checked_in_at && (
              <select value={guest.checked_in_guests || 1} disabled={!canEdit} onChange={e => mark(guest, true, Number(e.target.value))} aria-label={`Jumlah datang ${guest.name}`}>
                {Array.from({ length: 20 }, (_, i) => <option key={i} value={i + 1}>{i + 1} orang</option>)}
              </select>
            )}
          </li>
        ))}
      </ul>
      {!notice && shown.length === 0 && <p>Belum ada tamu yang konfirmasi hadir.</p>}
      {canEdit && (
        <form className="role-row" onSubmit={addWalkIn}>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Tamu datang tanpa RSVP" aria-label="Nama tamu" maxLength={100} />
          <select value={count} onChange={e => setCount(Number(e.target.value))} aria-label="Jumlah orang">
            {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} orang</option>)}
          </select>
          <button type="submit">Tambah</button>
        </form>
      )}
    </div>
  )
}
