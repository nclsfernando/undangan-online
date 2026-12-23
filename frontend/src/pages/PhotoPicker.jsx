import { useState } from 'react'
import { uploadPhoto } from '../lib/photos'

export default function PhotoPicker({ value, multiple, onAdd, onRemove, onBusy }) {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const urls = String(value || '').split('\n').map(line => line.trim()).filter(line => /^https?:\/\//i.test(line))

  async function pick(event) {
    const input = event.target
    const files = [...input.files]
    if (!files.length) return
    setBusy(true)
    onBusy(1)
    try {
      for (const [index, file] of files.entries()) {
        setStatus(`Mengunggah ${index + 1} dari ${files.length}...`)
        onAdd(await uploadPhoto(file))
      }
      setStatus('Foto terunggah. Jangan lupa simpan undangan.')
    } catch (error) {
      setStatus(error.message)
    } finally {
      input.value = ''
      setBusy(false)
      onBusy(-1)
    }
  }

  return (
    <div className="photo-picker">
      <label className="photo-button">
        {busy ? 'Mengunggah...' : 'Ambil dari galeri'}
        <input type="file" accept="image/*" multiple={multiple} disabled={busy} onChange={pick} />
      </label>
      {status && <small role="status">{status}</small>}
      {urls.length > 0 && (
        <ul>
          {urls.map(url => (
            <li key={url}>
              <img src={url} alt="" />
              <button type="button" onClick={() => onRemove(url)} aria-label="Hapus foto">×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
