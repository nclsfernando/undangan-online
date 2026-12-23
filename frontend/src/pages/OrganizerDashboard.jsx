
import { useState } from 'react'
import './organizer-dashboard.css'

function getInvitations() {
  try {
    const saved = JSON.parse(localStorage.getItem('invitations') || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function OrganizerDashboard() {
  const [invitations, setInvitations] = useState(getInvitations)

  function deleteInvitation(id) {
    const confirmed = window.confirm(
      'Yakin ingin menghapus undangan ini?'
    )

    if (!confirmed) return

    const updated = invitations.filter(item => item.id !== id)

    localStorage.setItem('invitations', JSON.stringify(updated))
    localStorage.removeItem(`rsvp-${id}`)

    setInvitations(updated)
  }

  function getRsvpCount(id) {
    try {
      const responses = JSON.parse(
        localStorage.getItem(`rsvp-${id}`) || '[]'
      )

      return Array.isArray(responses) ? responses.length : 0
    } catch {
      return 0
    }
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

        <div className="dashboard-stats">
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
        </div>

        <section className="invitation-list">
          <div className="list-heading">
            <h2>Undangan Saya</h2>
            <span>{invitations.length} undangan</span>
          </div>

          {invitations.length === 0 ? (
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

