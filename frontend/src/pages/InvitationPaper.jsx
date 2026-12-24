import InvitationOrnaments from './InvitationOrnaments'

export default function InvitationPaper({ form, templateId }) {
  const groom = form.groom || 'Nama Pria'
  const bride = form.bride || 'Nama Wanita'
  const parsed = new Date(`${form.date}T00:00:00`)
  const valid = !Number.isNaN(parsed.getTime())
  const part = options => (valid ? parsed.toLocaleDateString('id-ID', options) : '–')

  const chars = Math.max(6, ...`${groom} ${bride}`.split(/\s+/).map(word => word.length))

  const photo = /^(https?:\/\/|data:image\/)/i.test(String(form.heroPhoto || '').trim()) ? form.heroPhoto : ''

  return (
    <div style={{ '--chars': chars }} className={`preview-paper template-design-${templateId} ${photo ? 'has-photo' : ''}`}>
      <div className="invitation-artwork">
        <InvitationOrnaments templateId={templateId} />
        {photo && <img className="paper-photo" src={photo} alt={`${groom} dan ${bride}`} />}
        <div className="monogram">{groom.trim()[0]}<i>&amp;</i>{bride.trim()[0]}</div>
        <p className="preview-kicker">Pernikahan</p>
        <h2 className="preview-names">
          <span>{groom}</span><em>&amp;</em><span>{bride}</span>
        </h2>
        <InvitationOrnaments templateId={templateId} divider />
        <p className="preview-description">{form.description}</p>
        <div className="preview-date">
          <span>{part({ weekday: 'long' })}</span>
          <strong>{part({ day: 'numeric' })}</strong>
          <span>{part({ month: 'long' })}<br />{part({ year: 'numeric' })}</span>
        </div>
        <p className="preview-time">Pukul {form.time ? form.time.replace(':', '.') : '–'}</p>
        <div className="preview-venue">
          <h3>{form.venue || 'Lokasi Acara'}</h3>
          <p>{form.address || 'Alamat acara'}</p>
        </div>
      </div>
    </div>
  )
}
