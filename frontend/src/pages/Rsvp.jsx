import { useState } from 'react'

function normalizeResponse(item) {
  const oldStatus = String(item.attendance || item.status || '').toLowerCase()

  return {
    id: item.id || `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    name: String(item.name || '').trim(),
    attendance:
      oldStatus === 'hadir' || oldStatus === 'present'
        ? 'Hadir'
        : 'Tidak Hadir',
    guests:
      oldStatus === 'hadir' || oldStatus === 'present'
        ? Number(item.guests || 1)
        : 0,
    message: item.message || '',
    submittedAt: item.submittedAt || item.createdAt || new Date().toISOString(),
  }
}

function readResponses(invitationId) {
  const storageKey = `rsvp-${invitationId}`

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
    const legacy = JSON.parse(localStorage.getItem('rsvps') || '[]')

    const current = Array.isArray(saved)
      ? saved.filter(item => item && item.name).map(normalizeResponse)
      : []

    const oldResponses = Array.isArray(legacy)
      ? legacy.filter(item => item && item.invitationId === invitationId && item.name)
      : []

    const merged = [...current]
    const existingNames = new Set(
      current.map(item => item.name.toLowerCase())
    )

    oldResponses.forEach(item => {
      const normalized = normalizeResponse(item)
      const nameKey = normalized.name.toLowerCase()

      if (!existingNames.has(nameKey)) {
        merged.push(normalized)
        existingNames.add(nameKey)
      }
    })

    if (oldResponses.length > 0) {
      localStorage.setItem(storageKey, JSON.stringify(merged))
    }

    return merged
  } catch (error) {
    console.error('Gagal membaca data RSVP:', error)
    return []
  }
}

export default function Rsvp({ invitation, guest }) {
  const { id, bank, accountNumber, accountName } = invitation

  const [name, setName] = useState(guest || '')
  const [status, setStatus] = useState('')
  const [guests, setGuests] = useState('1')
  const [message, setMessage] = useState('')
  const [list, setList] = useState(() => readResponses(id))
  const [notice, setNotice] = useState('')
  const [copied, setCopied] = useState('')

  const wishes = list.filter(item => item.message)

  function submit(event) {
    event.preventDefault()

    if (!name.trim()) {
      setNotice('Mohon isi nama Anda.')
      return
    }

    if (!status) {
      setNotice('Mohon pilih konfirmasi kehadiran.')
      return
    }

    try {
      const existing = list.find(
        item => item.name.toLowerCase() === name.trim().toLowerCase()
      )

      const entry = {
        id: existing?.id || (
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
        ),
        name: name.trim(),
        attendance: status === 'hadir' ? 'Hadir' : 'Tidak Hadir',
        guests: status === 'hadir' ? Number(guests) : 0,
        message: status === 'tidak' ? message.trim() : '',
        submittedAt: new Date().toISOString(),
      }

      const next = [
        ...list.filter(
          item => item.name.toLowerCase() !== entry.name.toLowerCase()
        ),
        entry,
      ]

      localStorage.setItem(`rsvp-${id}`, JSON.stringify(next))

      setList(next)
      setNotice(
        status === 'hadir'
          ? 'Terima kasih, sampai jumpa di hari bahagia kami.'
          : 'Terima kasih atas doa dan ucapannya.'
      )
    } catch (error) {
      console.error('Gagal menyimpan RSVP:', error)
      setNotice('Gagal menyimpan. Silakan coba lagi.')
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(accountNumber)
      setCopied('Tersalin')
    } catch {
      setCopied('Salin manual nomor di atas')
    }
  }

  return (
    <section className="rsvp">
      <h2>Konfirmasi Kehadiran</h2>

      <form onSubmit={submit}>
        <input
          value={name}
          onChange={event => setName(event.target.value)}
          placeholder="Nama Anda"
          aria-label="Nama Anda"
        />

        <div className="rsvp-choice">
          {[
            ['hadir', 'Hadir'],
            ['tidak', 'Tidak Hadir'],
          ].map(([value, label]) => (
            <button
              type="button"
              key={value}
              aria-pressed={status === value}
              onClick={() => {
                setStatus(value)
                setNotice('')
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {status === 'hadir' && (
          <label>
            Jumlah tamu (maksimal 4 orang)
            <select
              value={guests}
              onChange={event => setGuests(event.target.value)}
            >
              {[1, 2, 3, 4].map(number => (
                <option key={number} value={number}>
                  {number} orang
                </option>
              ))}
            </select>
          </label>
        )}

        {status === 'tidak' && (
          <>
            <textarea
              value={message}
              onChange={event => setMessage(event.target.value)}
              rows={4}
              maxLength={300}
              placeholder="Tulis ucapan selamat dan doa"
              aria-label="Ucapan selamat"
            />

            {bank && accountNumber && (
              <div className="gift">
                <p>Tanda kasih dapat dikirim ke</p>
                <strong>{bank} · {accountNumber}</strong>
                <p>a.n. {accountName}</p>
                <button type="button" onClick={copy}>
                  {copied || 'Salin Nomor Rekening'}
                </button>
              </div>
            )}
          </>
        )}

        {status && <button type="submit">Kirim</button>}
      </form>

      {notice && <p role="status">{notice}</p>}

      {wishes.length > 0 && (
        <ul className="wishes">
          {wishes.map(item => (
            <li key={item.id}>
              <strong>{item.name}</strong>
              {item.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
