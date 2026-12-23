
import { useCallback, useEffect, useState } from 'react'
import { deleteRsvp, listRsvps } from '../lib/data'
import './rsvp-dashboard.css'

export default function RSVPDashboard() {
  const segments = window.location.pathname.split('/').filter(Boolean)
  const invitationId = segments[segments.length - 1] || 'default'
  const [responses, setResponses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadResponses = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setResponses(await listRsvps(invitationId))
    } catch (reason) {
      setError(reason.message || 'Gagal memuat RSVP.')
    } finally {
      setLoading(false)
    }
  }, [invitationId])

  useEffect(() => {
    let active = true
    listRsvps(invitationId)
      .then(data => {
        if (active) setResponses(data)
      })
      .catch(reason => {
        if (active) setError(reason.message || 'Gagal memuat RSVP.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [invitationId])

  const totalResponses = responses.length

  const attending = responses.filter(
    item => item.attendance === 'Hadir'
  )

  const notAttending = responses.filter(
    item => item.attendance === 'Tidak Hadir'
  )

  const totalGuests = attending.reduce(
    (total, item) => total + Number(item.guests || 0),
    0
  )

  async function deleteResponse(id) {
    const confirmed = window.confirm('Hapus konfirmasi ini?')

    if (!confirmed) return

    try {
      await deleteRsvp(id)
      setResponses(previous => previous.filter(item => item.id !== id))
    } catch (reason) {
      setError(reason.message || 'Gagal menghapus konfirmasi.')
    }
  }

  function exportCSV() {
    const headers = [
      'Nama',
      'Kehadiran',
      'Jumlah Tamu',
      'Ucapan',
      'Tanggal Konfirmasi'
    ]

    const rows = responses.map(item => [
      item.name,
      item.attendance,
      item.guests,
      item.message,
      item.submittedAt
    ])

    const csv = [headers, ...rows]
      .map(row =>
        row
          .map(value => `"${String(value ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n')

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `rsvp-${invitationId}.csv`
    link.click()

    URL.revokeObjectURL(url)
  }

  return (
    <main className="rsvp-dashboard">

      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">
            INVITATION MANAGEMENT
          </p>

          <h1>RSVP Dashboard</h1>

          <p>Ringkasan konfirmasi kehadiran tamu.</p>
        </div>

        <button
          onClick={exportCSV}
          disabled={responses.length === 0}
        >
          Export CSV
        </button>
      </header>

      {error && <p className="rsvp-error" role="alert">{error}</p>}
      {loading && <p className="rsvp-loading">Memuat konfirmasi...</p>}

      {!loading && <section className="rsvp-stats">

        <article>
          <span>Total Konfirmasi</span>
          <strong>{totalResponses}</strong>
        </article>

        <article>
          <span>Hadir</span>
          <strong>{attending.length}</strong>
        </article>

        <article>
          <span>Total Tamu Hadir</span>
          <strong>{totalGuests}</strong>
        </article>

        <article>
          <span>Tidak Hadir</span>
          <strong>{notAttending.length}</strong>
        </article>

      </section>}

      <section className="rsvp-table-section">

        <div className="rsvp-table-heading">
          <h2>Daftar Konfirmasi</h2>

          <button onClick={loadResponses}>
            Refresh
          </button>
        </div>

        {!loading && responses.length === 0 ? (

          <div className="rsvp-empty">
            <h3>Belum ada konfirmasi</h3>
            <p>
              Data RSVP akan muncul setelah tamu mengisi formulir.
            </p>
          </div>

        ) : (

          <div className="rsvp-table-wrapper">

            <table className="rsvp-table">

              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Status</th>
                  <th>Jumlah Tamu</th>
                  <th>Ucapan</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {responses.map(item => (

                  <tr key={item.id}>
                    <td>{item.name}</td>

                    <td>
                      <span
                        className={
                          item.attendance === 'Hadir'
                            ? 'status-present'
                            : 'status-absent'
                        }
                      >
                        {item.attendance}
                      </span>
                    </td>

                    <td>{item.guests || 0}</td>

                    <td>{item.message || '-'}</td>

                    <td>
                      {item.submittedAt
                        ? new Date(item.submittedAt).toLocaleDateString('id-ID')
                        : '-'}
                    </td>

                    <td>
                      <button
                        className="delete-rsvp"
                        onClick={() => deleteResponse(item.id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>

                ))}
              </tbody>

            </table>

          </div>

        )}

      </section>

    </main>
  )
}

