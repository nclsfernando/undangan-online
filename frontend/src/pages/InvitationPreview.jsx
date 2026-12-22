
import { useState } from 'react'
import './invitation-preview.css'

const defaultData = {
  groom: 'Aditya',
  bride: 'Anindya',
  date: '2027-06-20',
  time: '09:00',
  venue: 'Semarang, Indonesia',
  address: 'Semarang, Jawa Tengah',
  description:
    'Dengan penuh rasa syukur, kami mengundang Anda untuk hadir di hari bahagia kami.',
  templateId: '1',
}

function getInvitationId() {
  const segments = window.location.pathname.split('/').filter(Boolean)
  return segments.length > 1 ? segments[segments.length - 1] : null
}

function getInvitationData(invitationId) {
  try {
    const invitations = JSON.parse(
      localStorage.getItem('invitations') || '[]'
    )

    const invitation = invitations.find(
      item => item.id === invitationId
    )

    return invitation
      ? { ...defaultData, ...invitation }
      : null
  } catch {
    return null
  }
}

function formatDate(date) {
  if (!date) return 'Tanggal acara'

  const parsedDate = new Date(`${date}T00:00:00`)

  if (Number.isNaN(parsedDate.getTime())) return date

  return parsedDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function RSVPForm({ invitationId }) {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState('Hadir')
  const [guests, setGuests] = useState(1)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setStatus('')

    if (!name.trim()) {
      setStatus('Silakan masukkan nama Anda.')
      return
    }

    if (
      attendance === 'Hadir' &&
      (!Number.isInteger(Number(guests)) ||
        Number(guests) < 1 ||
        Number(guests) > 10)
    ) {
      setStatus('Jumlah tamu harus antara 1 sampai 10.')
      return
    }

    try {
      const storageKey = `rsvp-${invitationId}`

      const savedResponses = JSON.parse(
        localStorage.getItem(storageKey) || '[]'
      )

      const newResponse = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`,
        name: name.trim(),
        attendance,
        guests: attendance === 'Hadir' ? Number(guests) : 0,
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      }

      const updatedResponses = [
        ...(Array.isArray(savedResponses) ? savedResponses : []),
        newResponse,
      ]

      localStorage.setItem(
        storageKey,
        JSON.stringify(updatedResponses)
      )

      setStatus('Konfirmasi kehadiran berhasil disimpan!')
      setName('')
      setAttendance('Hadir')
      setGuests(1)
      setMessage('')
    } catch (error) {
      console.error('Gagal menyimpan RSVP:', error)
      setStatus('Gagal menyimpan konfirmasi. Silakan coba lagi.')
    }
  }

  return (
    <section className="rsvp-section" id="rsvp">
      <div className="rsvp-form-container">
        <p className="eyebrow">KONFIRMASI KEHADIRAN</p>
        <h2>RSVP</h2>
        <p>Mohon konfirmasi kehadiran Anda.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="rsvp-name">Nama Lengkap</label>
          <input
            id="rsvp-name"
            type="text"
            value={name}
            onChange={event => setName(event.target.value)}
            placeholder="Masukkan nama Anda"
            required
          />

          <label htmlFor="rsvp-attendance">Konfirmasi Kehadiran</label>
          <select
            id="rsvp-attendance"
            value={attendance}
            onChange={event => setAttendance(event.target.value)}
          >
            <option value="Hadir">Hadir</option>
            <option value="Tidak Hadir">Tidak Hadir</option>
          </select>

          {attendance === 'Hadir' && (
            <>
              <label htmlFor="rsvp-guests">Jumlah Tamu</label>
              <input
                id="rsvp-guests"
                type="number"
                min="1"
                max="10"
                value={guests}
                onChange={event => setGuests(event.target.value)}
                required
              />
            </>
          )}

          <label htmlFor="rsvp-message">Ucapan dan Doa</label>
          <textarea
            id="rsvp-message"
            value={message}
            onChange={event => setMessage(event.target.value)}
            placeholder="Tuliskan ucapan dan doa..."
            rows="4"
          />

          <button type="submit">Kirim Konfirmasi</button>

          {status && (
            <p role="status" aria-live="polite">{status}</p>
          )}
        </form>
      </div>
    </section>
  )
}

export default function InvitationPreview() {
  const invitationId = getInvitationId()
  const invitation = getInvitationData(invitationId)

  if (!invitation) {
    return (
      <main className="invitation-preview">
        <section className="invitation-detail">
          <h2>Undangan tidak ditemukan</h2>
          <p>Undangan ini mungkin sudah dihapus atau tautannya tidak valid.</p>
          <a href="/dashboard">Kembali ke Dashboard</a>
        </section>
      </main>
    )
  }

  const allowedTemplates = ['1', '2', '3', '4', '5', '6']
  const templateId = allowedTemplates.includes(String(invitation.templateId))
    ? String(invitation.templateId)
    : '1'

  return (
    <main className={`invitation-preview template-design-${templateId}`}>
      <section className="invitation-cover">
        <p className="eyebrow">THE WEDDING OF</p>

        <div className="invitation-art">✦</div>

        <h1>
          {invitation.groom || 'Aditya'}
          {' & '}
          {invitation.bride || 'Anindya'}
        </h1>

        <p>{formatDate(invitation.date)}</p>
        <p>{invitation.venue}</p>

        <a href="#invitation-detail">Buka Undangan</a>
      </section>

      <section className="invitation-detail" id="invitation-detail">
        <p className="eyebrow">ASSALAMUALAIKUM WR. WB.</p>

        <h2>Dengan penuh kebahagiaan, kami mengundang Anda.</h2>

        <div className="couple-names">
          <h3>{invitation.groom || 'Aditya'}</h3>
          <span>&</span>
          <h3>{invitation.bride || 'Anindya'}</h3>
        </div>

        <p>{invitation.description}</p>
      </section>

      <section className="event-section">
        <p className="eyebrow">SAVE THE DATE</p>
        <h2>Detail Acara</h2>

        <div className="event-card">
          <h3>Akad & Resepsi</h3>
          <p>{formatDate(invitation.date)}</p>
          <p>{invitation.time} WIB</p>
          <h4>{invitation.venue}</h4>
          <p>{invitation.address}</p>
        </div>
      </section>

      <RSVPForm invitationId={invitationId} />

      <footer className="invitation-footer">
        <p>Merupakan kebahagiaan bagi kami atas kehadiran Anda.</p>

        <h2>
          {invitation.groom || 'Aditya'}
          {' & '}
          {invitation.bride || 'Anindya'}
        </h2>

        <small>Thank you for being part of our special day.</small>
      </footer>
    </main>
  )
}

