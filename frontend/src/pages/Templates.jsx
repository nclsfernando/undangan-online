import InvitationPaper from './InvitationPaper'
import { templates, sample } from './template-data'
import './invitation-builder.css'
import './gallery.css'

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
