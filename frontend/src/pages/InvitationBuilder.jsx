import { useEffect, useRef, useState } from 'react'
import InvitationPaper from './InvitationPaper'
import PhotoPicker from './PhotoPicker'
import { createPlayer, songs } from '../lib/music'
import { getInvitation, saveInvitation as saveInvitationToCloud } from '../lib/data'
import './invitation-builder.css'

const defaultData = {
  groomPhoto: '',
  bridePhoto: '',
  story: '',
  groomFamily: '',
  brideFamily: '',
  music: '',
  musicUrl: '',
  bank: '',
  accountNumber: '',
  accountName: '',
  groom: 'Aditya',
  bride: 'Anindya',
  groomParents: '',
  brideParents: '',
  heroPhoto: '',
  gallery: '',
  storyTitle: '',
  storyDescription: '',
  akadDate: '',
  akadTime: '',
  akadVenue: '',
  akadAddress: '',
  receptionDate: '',
  receptionTime: '',
  receptionVenue: '',
  receptionAddress: '',
  date: '2027-06-20',
  time: '09:00',
  venue: 'Semarang, Indonesia',
  address: 'Semarang, Jawa Tengah',
  description:
    'Dengan penuh rasa syukur, kami mengundang Anda untuk hadir di hari bahagia kami.',
}

const templateList = [
  { id: '1', name: 'The Classic', category: 'Classic', symbol: '✧' },
  { id: '2', name: 'Modern Romance', category: 'Modern', symbol: '♡' },
  { id: '3', name: 'Eternal Bloom', category: 'Floral', symbol: '❀' },
  { id: '4', name: 'Minimal Elegance', category: 'Minimalist', symbol: '◇' },
  { id: '5', name: 'Golden Memories', category: 'Luxury', symbol: '✺' },
  { id: '6', name: 'Soft Garden', category: 'Garden', symbol: '❋' },
]

function getInvitationId() {
  const segments = window.location.pathname.split('/').filter(Boolean)
  return segments.length > 1 ? segments[1] : null
}

function getInitialTemplate() {
  const queryTemplate = new URLSearchParams(window.location.search).get('template')
  return templateList.some(item => item.id === queryTemplate) ? queryTemplate : '1'
}

export default function InvitationBuilder() {
  const [form, setForm] = useState(defaultData)
  const [templateId, setTemplateId] = useState(getInitialTemplate)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(Boolean(getInvitationId()))

  const invitationId = getInvitationId()
  const [uploading, setUploading] = useState(0)
  const [listening, setListening] = useState(false)
  const preview = useRef(null)
  useEffect(() => () => preview.current?.stop(), [])

  function stopSong() {
    preview.current?.stop()
    preview.current = null
    setListening(false)
  }

  function toggleSong() {
    if (listening) return stopSong()
    preview.current = createPlayer(form.music, form.musicUrl)
    preview.current?.play().then(() => setListening(true)).catch(() => setMessage('Lagu tidak bisa diputar.'))
  }
  const trackUpload = change => setUploading(count => count + change)
  // simpan berikutnya memperbarui undangan yang sama, bukan membuat duplikat
  const savedId = useRef(invitationId)

  useEffect(() => {
    if (!invitationId) {
      return
    }

    let active = true
    getInvitation(invitationId)
      .then(invitation => {
        if (!active || !invitation) return
        setForm({ ...defaultData, ...invitation })
        setTemplateId(String(invitation.templateId || '1'))
      })
      .catch(error => {
        if (active) setMessage(error.message || 'Gagal memuat undangan.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [invitationId])

  function updateField(event) {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
    setMessage('')
  }

  function editPhotos(name, edit) {
    setForm(previous => {
      const lines = String(previous[name] || '').split('\n').map(line => line.trim()).filter(Boolean)
      return { ...previous, [name]: edit(lines).join('\n') }
    })
    setMessage('')
  }

  async function saveInvitation() {
    try {
      const saved = await saveInvitationToCloud({
        ...form,
        id: savedId.current,
        templateId,
      })
      savedId.current = saved.id
      setMessage('Undangan berhasil disimpan!')
      return saved.id
    } catch (error) {
      console.error('Gagal menyimpan undangan:', error)
      setMessage('Gagal menyimpan undangan. Silakan coba lagi.')
      return null
    }
  }

  async function openPreview() {
    const id = await saveInvitation()
    if (id) window.location.href = `/preview/${id}`
  }

  return (
    <main className="builder-page">
      <header className="builder-header">
        <a className="brand" href="/">UNDANGAN<span>.</span></a>
        <span>INVITATION BUILDER</span>
        <a href="/dashboard">Dashboard</a>
      </header>

      <section className="builder-template-section">
        <div className="builder-section-heading">
          <p className="eyebrow">DESIGN COLLECTION · 2027</p>
          <h2>Pilih Desain Undangan</h2>
          <p>Enam karakter desain dengan tata letak dan ornamen yang berbeda.</p>
        </div>

        <div className="builder-template-grid">
          {templateList.map(template => (
            <button
              type="button"
              key={template.id}
              className={`builder-template-card template-choice-${template.id} ${templateId === template.id ? 'active' : ''}`}
              onClick={() => {
                setTemplateId(template.id)
                setMessage('')
              }}
              aria-pressed={templateId === template.id}
            >
              <span className="thumb" aria-hidden="true">
                <InvitationPaper form={form} templateId={template.id} />
              </span>
              <strong>{template.name}</strong>
              {templateId === template.id && <small>✓ Dipilih</small>}
            </button>
          ))}
        </div>
      </section>

      <div className="builder-layout">
        <section className="builder-form">
          <p className="eyebrow">PERSONALIZE YOUR INVITATION</p>
          <h1>{invitationId ? 'Edit Undangan' : 'Buat Undanganmu'}</h1>
          <p className="builder-subtitle">
            Lengkapi informasi acara. Preview di samping akan berubah otomatis.
          </p>

          <h3>01. Informasi Mempelai</h3>

          <div className="form-group">
            <label htmlFor="groom">Nama Mempelai Pria</label>
            <input id="groom" name="groom" value={form.groom} onChange={updateField} placeholder="Nama mempelai pria" />
          </div>

          <div className="form-group">
            <label htmlFor="bride">Nama Mempelai Wanita</label>
            <input id="bride" name="bride" value={form.bride} onChange={updateField} placeholder="Nama mempelai wanita" />
          </div>

          <div className="form-group">
            <label htmlFor="groomParents">Nama Orang Tua Mempelai Pria</label>
            <textarea id="groomParents" name="groomParents" value={form.groomParents} onChange={updateField} rows={2} placeholder="Contoh: Putra dari Bapak ... dan Ibu ..." />
          </div>

          <div className="form-group">
            <label htmlFor="brideParents">Nama Orang Tua Mempelai Wanita</label>
            <textarea id="brideParents" name="brideParents" value={form.brideParents} onChange={updateField} rows={2} placeholder="Contoh: Putri dari Bapak ... dan Ibu ..." />
          </div>

          <div className="form-group">
            <label htmlFor="description">Kata Pengantar</label>
            <textarea id="description" name="description" value={form.description} onChange={updateField} rows={4} placeholder="Tuliskan kata pengantar undangan" />
          </div>

          <h3>02. Foto dan Galeri</h3>

          <div className="form-group">
            <label htmlFor="heroPhoto">URL Foto Utama</label>
            <input id="heroPhoto" type="url" name="heroPhoto" value={form.heroPhoto} onChange={updateField} placeholder="https://contoh.com/foto-utama.jpg" />
            <small>Pilih dari galeri, atau tempel URL gambar publik.</small>
            <PhotoPicker value={form.heroPhoto} onBusy={trackUpload}
              onAdd={url => editPhotos('heroPhoto', () => [url])}
              onRemove={() => editPhotos('heroPhoto', () => [])} />
          </div>

          <div className="form-group">
            <label htmlFor="gallery">URL Foto Galeri</label>
            <textarea id="gallery" name="gallery" value={form.gallery} onChange={updateField} rows={5} placeholder={'Masukkan satu URL gambar per baris:\nhttps://contoh.com/foto-1.jpg\nhttps://contoh.com/foto-2.jpg'} />
            <small>Setiap baris akan menjadi satu foto galeri.</small>
            <PhotoPicker multiple value={form.gallery} onBusy={trackUpload}
              onAdd={url => editPhotos('gallery', lines => [...lines, url])}
              onRemove={url => editPhotos('gallery', lines => lines.filter(line => line !== url))} />
          </div>

          <h3>03. Cerita Perjalanan</h3>

          <div className="form-group">
            <label htmlFor="storyTitle">Judul Cerita</label>
            <input id="storyTitle" name="storyTitle" value={form.storyTitle} onChange={updateField} placeholder="Contoh: Kisah Kami" />
          </div>

          <div className="form-group">
            <label htmlFor="storyDescription">Cerita Pasangan</label>
            <textarea id="storyDescription" name="storyDescription" value={form.storyDescription} onChange={updateField} rows={6} placeholder="Ceritakan perjalanan hubungan kalian..." />
          </div>

          <h3>04. Akad Nikah</h3>

          <div className="form-group">
            <label htmlFor="akadDate">Tanggal Akad</label>
            <input id="akadDate" type="date" name="akadDate" value={form.akadDate} onChange={updateField} />
          </div>

          <div className="form-group">
            <label htmlFor="akadTime">Waktu Akad</label>
            <input id="akadTime" type="time" name="akadTime" value={form.akadTime} onChange={updateField} />
          </div>

          <div className="form-group">
            <label htmlFor="akadVenue">Lokasi Akad</label>
            <input id="akadVenue" name="akadVenue" value={form.akadVenue} onChange={updateField} placeholder="Nama gedung atau lokasi" />
          </div>

          <div className="form-group">
            <label htmlFor="akadAddress">Alamat Akad</label>
            <textarea id="akadAddress" name="akadAddress" value={form.akadAddress} onChange={updateField} rows={2} placeholder="Alamat lengkap akad" />
          </div>

          <h3>05. Resepsi</h3>

          <div className="form-group">
            <label htmlFor="receptionDate">Tanggal Resepsi</label>
            <input id="receptionDate" type="date" name="receptionDate" value={form.receptionDate} onChange={updateField} />
          </div>

          <div className="form-group">
            <label htmlFor="receptionTime">Waktu Resepsi</label>
            <input id="receptionTime" type="time" name="receptionTime" value={form.receptionTime} onChange={updateField} />
          </div>

          <div className="form-group">
            <label htmlFor="receptionVenue">Lokasi Resepsi</label>
            <input id="receptionVenue" name="receptionVenue" value={form.receptionVenue} onChange={updateField} placeholder="Nama gedung atau lokasi" />
          </div>

          <div className="form-group">
            <label htmlFor="receptionAddress">Alamat Resepsi</label>
            <textarea id="receptionAddress" name="receptionAddress" value={form.receptionAddress} onChange={updateField} rows={2} placeholder="Alamat lengkap resepsi" />
          </div>

          <h3>06. Informasi Acara Utama</h3>
          <p className="builder-subtitle">
            Data ini menjadi informasi acara utama untuk undangan lama atau jika data akad dan resepsi belum diisi.
          </p>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Tanggal Acara</label>
              <input id="date" type="date" name="date" value={form.date} onChange={updateField} />
            </div>
            <div className="form-group">
              <label htmlFor="time">Waktu Acara</label>
              <input id="time" type="time" name="time" value={form.time} onChange={updateField} />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="venue">Nama Lokasi</label>
            <input id="venue" name="venue" value={form.venue} onChange={updateField} placeholder="Nama gedung atau lokasi" />
          </div>

          <div className="form-group">
            <label htmlFor="address">Alamat Acara</label>
            <textarea id="address" name="address" value={form.address} onChange={updateField} rows={3} placeholder="Masukkan alamat lengkap" />
          </div>

          <h3>07. Informasi Hadiah</h3>

          <div className="form-group">
            <label htmlFor="bank">Nama Bank (opsional)</label>
            <input id="bank" name="bank" value={form.bank} onChange={updateField} placeholder="Contoh: BCA" />
          </div>

          <div className="form-group">
            <label htmlFor="accountNumber">Nomor Rekening</label>
            <input id="accountNumber" name="accountNumber" value={form.accountNumber} onChange={updateField} placeholder="Nomor rekening" />
          </div>

          <div className="form-group">
            <label htmlFor="accountName">Nama Pemilik Rekening</label>
            <input id="accountName" name="accountName" value={form.accountName} onChange={updateField} placeholder="Nama pemilik rekening" />
          </div>

          <h3>08. Foto Mempelai, Cerita, Keluarga, Musik</h3>
          <div className="form-group">
            <label htmlFor="groomPhoto">Foto Mempelai Pria</label>
            <input id="groomPhoto" type="url" name="groomPhoto" value={form.groomPhoto} onChange={updateField} placeholder="https://" />
            <PhotoPicker value={form.groomPhoto} onBusy={trackUpload}
              onAdd={url => editPhotos('groomPhoto', () => [url])}
              onRemove={() => editPhotos('groomPhoto', () => [])} />
          </div>
          <div className="form-group">
            <label htmlFor="bridePhoto">Foto Mempelai Wanita</label>
            <input id="bridePhoto" type="url" name="bridePhoto" value={form.bridePhoto} onChange={updateField} placeholder="https://" />
            <PhotoPicker value={form.bridePhoto} onBusy={trackUpload}
              onAdd={url => editPhotos('bridePhoto', () => [url])}
              onRemove={() => editPhotos('bridePhoto', () => [])} />
          </div>
          <div className="form-group">
            <label htmlFor="story">Cerita Bertahap (satu per baris)</label>
            <textarea id="story" name="story" value={form.story} onChange={updateField} rows={4} placeholder={'Kenalan | Januari 2025 | Pertama bertemu...'} />
          </div>
          <div className="form-group">
            <label htmlFor="groomFamily">Turut Mengundang: Keluarga Pria</label>
            <textarea id="groomFamily" name="groomFamily" value={form.groomFamily} onChange={updateField} rows={4} placeholder={'Satu nama per baris'} />
          </div>
          <div className="form-group">
            <label htmlFor="brideFamily">Turut Mengundang: Keluarga Wanita</label>
            <textarea id="brideFamily" name="brideFamily" value={form.brideFamily} onChange={updateField} rows={4} placeholder={'Satu nama per baris'} />
          </div>
          <div className="form-group">
            <label htmlFor="music">Lagu Undangan</label>
            <select id="music" name="music" value={form.music} onChange={event => { updateField(event); stopSong() }}>
              {songs.map(song => <option key={song.id} value={song.id}>{song.name}</option>)}
            </select>
            {form.music === 'custom' && <input type="url" name="musicUrl" aria-label="URL MP3" value={form.musicUrl} onChange={updateField} placeholder="https://.../lagu.mp3" />}
            {form.music && <button type="button" className="song-preview" onClick={toggleSong}>{listening ? '❚❚ Hentikan' : '▶ Dengarkan'}</button>}
          </div>

          {loading && <p className="builder-status">Memuat undangan...</p>}

          <div className="builder-actions">
            <button type="button" className="builder-save" disabled={uploading > 0} onClick={() => saveInvitation()}>
              Simpan Draft
            </button>
            <button type="button" className="builder-save builder-preview-button" disabled={uploading > 0} onClick={openPreview}>
              Lihat Undangan <span>↗</span>
            </button>
          </div>

          {message && <p className="builder-status" role="status">{message}</p>}
        </section>

        <section className="builder-preview">
          <div className="preview-heading">
            <span>LIVE PREVIEW</span>
            <span>Perubahan tampil otomatis</span>
          </div>
          <InvitationPaper form={form} templateId={templateId} />
        </section>
      </div>
    </main>
  )
}
