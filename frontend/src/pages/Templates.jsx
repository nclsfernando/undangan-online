import InvitationPaper from './InvitationPaper'
import './invitation-builder.css'
import './gallery.css'

export const templates = [
  { id: '1', name: 'The Classic', category: 'Classic' },
  { id: '2', name: 'Modern Romance', category: 'Modern' },
  { id: '3', name: 'Eternal Bloom', category: 'Floral' },
  { id: '4', name: 'Minimal Elegance', category: 'Minimalist' },
  { id: '5', name: 'Golden Memories', category: 'Luxury' },
  { id: '6', name: 'Soft Garden', category: 'Garden' },
]

export const sample = {
  id: 'contoh',
  groom: 'Aditya',
  bride: 'Anindya',
  date: '2027-06-20',
  time: '09:00',
  venue: 'Semarang, Indonesia',
  address: 'Semarang, Jawa Tengah',
  description: 'Dengan penuh rasa syukur, kami mengundang Anda untuk hadir di hari bahagia kami.',
}

export default function Templates() {
  return (
    <>
      <header className="navbar">
        <a className="brand" href="/">UNDANGAN<span>.</span></a>
        <a className="nav-button" href="/create">Buat Undangan</a>
      </header>
      <main className="gallery">
        <h1>Pilih Desain Undangan</h1>
        <p>Gambar di bawah adalah tampilan asli tiap undangan.</p>
        <div className="gallery-grid">
          {templates.map(t => (
            <article className="gallery-card" key={t.id}>
              <a href={`/preview-template/${t.id}`} aria-label={`Preview ${t.name}`}>
                <span className="thumb" aria-hidden="true"><InvitationPaper form={sample} templateId={t.id} /></span>
              </a>
              <small>{t.category}</small>
              <h3>{t.name}</h3>
              <div className="gallery-actions">
                <a href={`/preview-template/${t.id}`}>Preview</a>
                <a className="use" href={`/create?template=${t.id}`}>Gunakan</a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}
