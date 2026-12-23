import { useEffect, useState } from 'react'
import InvitationPaper from './InvitationPaper'
import InvitationOrnaments from './InvitationOrnaments'
import Rsvp from './Rsvp'
import { getInvitation } from '../lib/data'
import './invitation-builder.css'

const isUrl = value => /^https?:\/\//i.test(String(value || '').trim())
const mapsUrl = (place, where) => `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: `${place || ''} ${where || ''}` })}`
const formatDay = value => {
  const day = new Date(`${value}T00:00:00`)
  return Number.isNaN(day.getTime()) ? value : day.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function Countdown({ target }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const left = Math.max(0, Math.floor((target - now) / 1000))
  const units = [['Hari', left / 86400], ['Jam', (left / 3600) % 24], ['Menit', (left / 60) % 60], ['Detik', left % 60]]
  return (
    <div className="countdown">
      {units.map(([label, value]) => <p key={label}><strong>{Math.floor(value)}</strong>{label}</p>)}
    </div>
  )
}

export default function InvitationPage({ invitation: providedInvitation }) {
  const [open, setOpen] = useState(false)
  const [invitation, setInvitation] = useState(providedInvitation || null)
  const [loading, setLoading] = useState(!providedInvitation)

  useEffect(() => {
    if (providedInvitation) return undefined

    const id = window.location.pathname.split('/').filter(Boolean)[1]
    let active = true

    getInvitation(id)
      .then(data => {
        if (active) setInvitation(data)
      })
      .catch(() => {
        if (active) setInvitation(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [providedInvitation])

  useEffect(() => {
    if (!open) return
    window.scrollTo(0, 0)
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: 0.01 })
    document.querySelectorAll('.invite section').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [open])
  if (loading) return <p className="invite-missing">Memuat undangan...</p>
  if (!invitation) return <p className="invite-missing">Undangan tidak ditemukan. <a href="/dashboard">Buka dashboard</a></p>

  const { groom, bride, date, time, venue, address, templateId = '1' } = invitation
  const guest = new URLSearchParams(window.location.search).get('to') || 'Bapak/Ibu/Saudara/i'
  const target = new Date(`${date}T${time || '00:00'}:00`).getTime()
  const stamp = ms => {
    const d = new Date(ms)
    const two = n => String(n).padStart(2, '0')
    return `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}T${two(d.getHours())}${two(d.getMinutes())}00`
  }
  const calendar = target && `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: 'TEMPLATE', text: `Pernikahan ${groom} & ${bride}`, dates: `${stamp(target)}/${stamp(target + 7200000)}`, location: `${venue}, ${address}`,
  })}`
  const filled = [
    ['Akad', invitation.akadDate, invitation.akadTime, invitation.akadVenue, invitation.akadAddress],
    ['Resepsi', invitation.receptionDate, invitation.receptionTime, invitation.receptionVenue, invitation.receptionAddress],
  ].filter(event => event.slice(1).some(Boolean))
  const events = filled.length ? filled : [['Akad & Resepsi', date, time, venue, address]]
  const photos = [...new Set(String(invitation.gallery || '').split('\n').map(line => line.trim()).filter(isUrl))]

  return (
    <main style={{ '--chars': Math.max(6, ...`${groom} ${bride}`.split(/\s+/).map(word => word.length)) }} className={`invite template-design-${templateId} ${open ? 'is-open' : ''}`}>
      <div className="petals" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i * 1.7) % 12}s`, animationDuration: `${9 + (i % 5) * 2}s`, scale: `${0.6 + (i % 4) * 0.2}` }} />
        ))}
      </div>
      <div className="gate" inert={open}>
        <div className="door door-left" /><div className="door door-right" />
        <InvitationOrnaments templateId={templateId} />
        <div className="gate-card">
          <p>Undangan Pernikahan</p>
          <h1>{groom}<br />&amp;<br />{bride}</h1>
          <p>Kepada Yth.<br /><strong>{guest}</strong></p>
          <button type="button" onClick={() => setOpen(true)}><span className="seal">{groom?.[0]}&amp;{bride?.[0]}</span>Buka Undangan</button>
        </div>
      </div>
      {open && (
        <>
          <InvitationPaper form={invitation} templateId={templateId} />
          <section className="couple">
            <p>Assalamualaikum Wr. Wb.</p>
            <p>Dengan penuh kebahagiaan, kami mengundang Anda pada pernikahan</p>
            {isUrl(invitation.heroPhoto) && <img className="photo" src={invitation.heroPhoto.trim()} alt={`${groom} dan ${bride}`} />}
            <h3>{groom}</h3>
            {invitation.groomParents && <p className="parents">{invitation.groomParents}</p>}
            <span>&amp;</span>
            <h3>{bride}</h3>
            {invitation.brideParents && <p className="parents">{invitation.brideParents}</p>}
          </section>
          {(invitation.storyTitle || invitation.storyDescription) && (
            <section>
              <h2>{invitation.storyTitle || 'Kisah Kami'}</h2>
              <p className="parents">{invitation.storyDescription}</p>
            </section>
          )}
          {target ? <section><h2>Menuju hari bahagia</h2><Countdown target={target} /></section> : null}
          {events.map(([title, day, clock, place, where]) => (
            <section key={title}>
              <h2>{title}</h2>
              {day && <p>{formatDay(day)}{clock ? ` · ${clock} WIB` : ''}</p>}
              <p><strong>{place}</strong></p>
              <p>{where}</p>
              {(place || where) && <a href={mapsUrl(place, where)} target="_blank" rel="noreferrer">Buka peta</a>}
            </section>
          ))}
          {photos.length > 0 && (
            <section>
              <h2>Galeri</h2>
              <div className="photos">{photos.map(url => <img key={url} className="photo" src={url} alt="Foto mempelai" loading="lazy" />)}</div>
            </section>
          )}
          {calendar && <section><a href={calendar} target="_blank" rel="noreferrer">Simpan ke kalender</a></section>}
          <Rsvp invitation={invitation} guest={new URLSearchParams(window.location.search).get('to') || ''} />
          <section>
            <p>Merupakan kebahagiaan bagi kami atas kehadiran Anda.</p>
            <h2>{groom} &amp; {bride}</h2>
          </section>
        </>
      )}
    </main>
  )
}
