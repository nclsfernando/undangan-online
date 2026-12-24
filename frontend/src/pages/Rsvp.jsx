import { useEffect, useState } from 'react'
import { listWishes, submitRsvp } from '../lib/data'

export default function Rsvp({ invitation, guest }) {
  const { id, bank, accountNumber, accountName } = invitation
  const [name, setName] = useState(guest || '')
  const [status, setStatus] = useState('')
  const [guests, setGuests] = useState('1')
  const [message, setMessage] = useState('')
  const [wishes, setWishes] = useState([])
  const [notice, setNotice] = useState('')
  const [gift, setGift] = useState(false)
  const [copied, setCopied] = useState('')

  useEffect(() => {
    let active = true
    listWishes(id).then(data => { if (active) setWishes(data) }).catch(() => {})
    return () => { active = false }
  }, [id])

  async function submit(event) {
    event.preventDefault()
    if (!name.trim()) return setNotice('Mohon isi nama Anda.')
    if (!status) return setNotice('Mohon pilih konfirmasi kehadiran.')
    const entry = { name: name.trim(), attendance: status, guests: status === 'Hadir' ? Number(guests) : 0, message: message.trim() }
    try {
      await submitRsvp(id, entry)
      if (entry.message) setWishes(list => [entry, ...list.filter(item => item.name.toLowerCase() !== entry.name.toLowerCase())])
      setNotice('Terima kasih, konfirmasi dan ucapan Anda sudah terkirim.')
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
    <section className="rsvp" id="ucapan">
      <h2 className="script">Doa &amp; Ucapan</h2>
      <form onSubmit={submit}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nama Anda" aria-label="Nama Anda" maxLength={100} />
        <textarea value={message} onChange={e => setMessage(e.target.value)} rows={4} maxLength={300} placeholder="Pesan untuk mempelai" aria-label="Pesan untuk mempelai" />
        <div className="rsvp-choice">
          {['Hadir', 'Tidak Hadir'].map(value => (
            <button type="button" key={value} aria-pressed={status === value} onClick={() => { setStatus(value); setNotice('') }}>{value}</button>
          ))}
        </div>
        {status === 'Hadir' && (
          <label>Jumlah tamu (maksimal 4 orang)
            <select value={guests} onChange={e => setGuests(e.target.value)}>
              {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} orang</option>)}
            </select>
          </label>
        )}
        <button type="submit">Kirim Pesan</button>
        {bank && accountNumber && <button type="button" aria-expanded={gift} onClick={() => setGift(!gift)}>Kirim Kado</button>}
        {gift && (
          <div className="gift">
            <p>Tanda kasih dapat dikirim ke</p>
            <strong>{bank} · {accountNumber}</strong>
            <p>a.n. {accountName}</p>
            <button type="button" onClick={copy}>{copied || 'Salin Nomor Rekening'}</button>
          </div>
        )}
      </form>
      {notice && <p role="status">{notice}</p>}
      {wishes.length > 0 && (
        <ul className="wishes">
          {wishes.map((item, i) => <li key={`${item.name}-${i}`}><strong>{item.name}</strong>{item.message}</li>)}
        </ul>
      )}
    </section>
  )
}
