
import { useEffect, useState } from 'react'
import { useAuth } from '../lib/auth-context'
import {
  deleteInvitation as deleteInvitationFromCloud,
  listInvitations,
  listRsvps,
} from '../lib/data'
import './organizer-dashboard.css'

export default function OrganizerDashboard() {
  const { user, signOut } = useAuth()
  const [invitations, setInvitations] = useState([])
  const [counts, setCounts] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    listInvitations()
      .then(async data => {
        const entries = await Promise.all(
          data.map(async invitation => {
            const responses = await listRsvps(invitation.id)
            return [invitation.id, responses.length]
          })
        )
        if (!active) return
        setInvitations(data)
        setCounts(Object.fromEntries(entries))
      })
      .catch(reason => {
        if (active) setError(reason.message || 'Gagal memuat undangan.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function deleteInvitation(id) {
    const confirmed = window.confirm(
      'Yakin ingin menghapus undangan ini?'
    )

    if (!confirmed) return

    try {
      await deleteInvitationFromCloud(id)
      setInvitations(previous => previous.filter(item => item.id !== id))
      setCounts(previous => {
        const next = { ...previous }
        delete next[id]
        return next
      })
    } catch (reason) {
      setError(reason.message || 'Gagal menghapus undangan.')
    }
  }

  function getRsvpCount(id) {
    return counts[id] || 0
  }

  return (
    <main className="organizer-dashboard">
      <header className="dashboard-header">
        <a className="brand" href="/">
          UNDANGAN<span>.</span>
        </a>

        <nav>
          <a href="/">Beranda</a>
          <a href="/templates">Template</a>
          <span>{user?.email}</span>
          <button type="button" onClick={signOut}>Keluar</button>
        </nav>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">ORGANIZER WORKSPACE</p>
            <h1>Dashboard Undangan</h1>
            <p>Kelola semua undangan dan konfirmasi tamu Anda.</p>
          </div>

          <a className="primary-button" href="/templates">
            + Buat Undangan
          </a>
        </div>

        {error && <p className="dashboard-error" role="alert">{error}</p>}
        {loading && <p className="dashboard-loading">Memuat undangan...</p>}

        {!loading && <div className="dashboard-stats">
          <article>
            <span>Total Undangan</span>
            <strong>{invitations.length}</strong>
          </article>

          <article>
            <span>Total RSVP</span>
            <strong>
              {invitations.reduce(
                (total, item) => total + getRsvpCount(item.id),
                0
              )}
            </strong>
          </article>
        </div>}

        <section className="invitation-list">
          <div className="list-heading">
            <h2>Undangan Saya</h2>
            <span>{invitations.length} undangan</span>
          </div>

          {!loading && invitations.length === 0 ? (
            <div className="dashboard-empty">
              <h3>Belum ada undangan</h3>
              <p>
                Mulai dengan memilih template dan membuat undangan pertama Anda.
              </p>
              <a href="/templates" className="primary-button">
                Pilih Template
              </a>
            </div>
          ) : (
            <div className="dashboard-invitation-grid">
              {invitations.map(invitation => (
                <article
                  className="dashboard-invitation-card"
                  key={invitation.id}
                >
                  <div className="invitation-card-top">
                    <span>WEDDING INVITATION</span>
                    <button
                      type="button"
                      aria-label={`Hapus undangan ${invitation.groom || 'Nama Pria'} dan ${invitation.bride || 'Nama Wanita'}`}
                      onClick={() => deleteInvitation(invitation.id)}
                    >
                      Hapus
                    </button>
                  </div>

                  <h3>
                    {invitation.groom || 'Nama Pria'}
                    {' & '}
                    {invitation.bride || 'Nama Wanita'}
                  </h3>

                  <p>{invitation.date || 'Tanggal belum diatur'}</p>
                  <p>{invitation.venue || 'Lokasi belum diatur'}</p>

                  <div className="invitation-card-rsvp">
                    <span>Konfirmasi RSVP</span>
                    <strong>{getRsvpCount(invitation.id)} tamu</strong>
                  </div>

                  <div className="invitation-card-actions">
                    <a href={`/create/${invitation.id}`}>
                      Edit
                    </a>
                    <a href={`/preview/${invitation.id}`}>
                      Preview
                    </a>
                    <a href={`/dashboard/rsvp/${invitation.id}`}>
                      Kelola RSVP
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

