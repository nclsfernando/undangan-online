import { useEffect, useRef, useState } from 'react'
import InvitationPaper from './InvitationPaper'
import InvitationOrnaments from './InvitationOrnaments'
import Rsvp from './Rsvp'
import { getInvitation } from '../lib/data'
import { createPlayer } from '../lib/music'
import './invitation-builder.css'
import './invitation-photo.css'

const isUrl = value => /^(https?:\/\/|data:image\/)/i.test(String(value || '').trim())
const lines = value => String(value || '').split('\n').map(line => line.trim()).filter(Boolean)
const mapsUrl = (place, where) => `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: `${place || ''} ${where || ''}` })}`

function calendarUrl(title, day, clock, location) {
  const start = new Date(`${day}T${clock || '00:00'}:00`).getTime()
  if (Number.isNaN(start)) return null
  const stamp = ms => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '')
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${stamp(start)}/${stamp(start + 7200000)}`, location })}`
}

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

function Slider({ items, render, auto }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!auto || items.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => setIndex(i => (i + 1) % items.length), 3500)
    return () => clearInterval(timer)
  }, [auto, items.length])
  return (
    <div className="slider">
      <div className="slide" key={index}>{render(items[index])}</div>
      {items.length > 1 && (
        <div className="dots">
          {items.map((_, i) => <button type="button" key={i} aria-label={`Slide ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} />)}
        </div>
      )}
    </div>
  )
}

export default function InvitationPage({ invitation: providedInvitation }) {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [invitation, setInvitation] = useState(providedInvitation || null)
  const [loading, setLoading] = useState(!providedInvitation)
  const player = useRef(null)
  useEffect(() => () => player.current?.stop(), [])

  useEffect(() => {
    if (providedInvitation) return undefined
    const id = window.location.pathname.split('/').filter(Boolean)[1]
    let active = true
    getInvitation(id)
      .then(data => { if (active) setInvitation(data) })
      .catch(() => { if (active) setInvitation(null) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [providedInvitation])

  useEffect(() => {
    if (!open) return undefined
    window.scrollTo(0, 0)
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: 0.01 })
    document.querySelectorAll('.invite section').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [open])

  if (loading) return <p className="invite-missing">Memuat undangan...</p>
  if (!invitation) return <p className="invite-missing">Undangan tidak ditemukan. <a href="/dashboard">Buka dashboard</a></p>

  const v = invitation
  const { groom, bride, date, time, venue, address, templateId = '1' } = v
  const guest = new URLSearchParams(window.location.search).get('to') || ''
  const title = `Pernikahan ${groom} & ${bride}`
  const target = new Date(`${date}T${time || '00:00'}:00`).getTime()
  const photos = [...new Set(lines(v.gallery).filter(isUrl))]
  const couple = [[groom, v.groomParents, v.groomPhoto, 'Putra'], [bride, v.brideParents, v.bridePhoto, 'Putri']]
  const filled = [
    ['Akad Nikah', v.akadDate, v.akadTime, v.akadVenue, v.akadAddress],
    ['Resepsi', v.receptionDate, v.receptionTime, v.receptionVenue, v.receptionAddress],
  ].filter(event => event.slice(1).some(Boolean))
  const events = filled.length ? filled : [['Akad & Resepsi', date, time, venue, address]]
  let story = lines(v.story).map(line => line.split('|').map(part => part.trim()))
    .map(([heading, when, ...text]) => ({ heading, when, text: text.join(' | ') }))
  if (!story.length && v.storyDescription) story = [{ heading: v.storyTitle, text: v.storyDescription }]
  const families = [['Keluarga Mempelai Pria', lines(v.groomFamily)], ['Keluarga Mempelai Wanita', lines(v.brideFamily)]].filter(([, names]) => names.length)
  const menu = [['mempelai', 'Mempelai'], ['acara', 'Acara'], story.length && ['cerita', 'Cerita'], photos.length && ['galeri', 'Galeri'], ['ucapan', 'Ucapan']].filter(Boolean)

  function openInvitation() {
    setOpen(true)
    player.current ||= createPlayer(v.music, v.musicUrl)
    player.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }

  function toggleMusic() {
    if (playing) { player.current?.pause(); setPlaying(false) } else player.current?.play().then(() => setPlaying(true)).catch(() => {})
  }

  return (
    <main style={{ '--chars': Math.max(6, ...`${groom} ${bride}`.split(/\s+/).map(word => word.length)) }} className={`invite template-design-${templateId} ${open ? 'is-open' : ''}`}>
      <div className="petals" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i * 1.7) % 12}s`, animationDuration: `${9 + (i % 5) * 2}s`, scale: `${0.6 + (i % 4) * 0.2}` }} />
        ))}
      </div>
      <div className={`gate ${isUrl(v.heroPhoto) ? 'has-photo' : ''}`} inert={open}>
        <div className="door door-left" /><div className="door door-right" />
        <InvitationOrnaments templateId={templateId} />
        {isUrl(v.heroPhoto) && <img className="cover-photo" src={v.heroPhoto} alt="" />}
        <div className="gate-card">
          <p>Undangan Pernikahan</p>
          <h1>{groom}<br />&amp;<br />{bride}</h1>
          <p>Kepada Yth.<br /><strong>{guest || 'Bapak/Ibu/Saudara/i'}</strong></p>
          <button type="button" onClick={openInvitation}><span className="seal">{groom?.[0]}&amp;{bride?.[0]}</span>Buka Undangan</button>
        </div>
      </div>

      {open && (
        <>
          <InvitationPaper form={v} templateId={templateId} />
          {target ? <section><h2 className="script">Save The Date</h2><p>{formatDay(date)}</p><Countdown target={target} /></section> : null}

          <section id="mempelai">
            <h2 className="script">Mempelai</h2>
            <p>Assalamualaikum Wr. Wb.</p>
            <p>Dengan mengucap syukur, kami mengundang Anda untuk menghadiri acara pernikahan kami.</p>
            {couple.map(([name, parents, photo, child]) => (
              <article className="person" key={child}>
                {isUrl(photo) && <img className="portrait" src={photo} alt={name} loading="lazy" />}
                <h3>{name}</h3>
                {parents && <p className="parents">{/^putr/i.test(parents) ? parents : `${child} dari\n${parents}`}</p>}
              </article>
            ))}
          </section>

          <section id="acara">
            <h2 className="script">Detail Acara</h2>
            {events.map(([heading, day, clock, place, where]) => (
              <article className="event" key={heading}>
                <h3>{heading}</h3>
                {day && <p>{formatDay(day)}<br />{clock ? `${clock} WIB` : ''}</p>}
                <p><strong>{place}</strong></p>
                <p>{where}</p>
                {(place || where) && <a href={mapsUrl(place, where)} target="_blank" rel="noreferrer">Buka Peta</a>}
                {calendarUrl(title, day, clock, `${place}, ${where}`) && <a href={calendarUrl(title, day, clock, `${place}, ${where}`)} target="_blank" rel="noreferrer">Kalender</a>}
              </article>
            ))}
          </section>

          {story.length > 0 && (
            <section id="cerita">
              <h2 className="script">Cerita Kami</h2>
              <Slider items={story} render={item => <><h3>{item.heading}</h3><p><strong>{item.when}</strong></p><p className="parents">{item.text}</p></>} />
            </section>
          )}

          {photos.length > 0 && (
            <section id="galeri">
              <h2 className="script">Galeri Foto</h2>
              <Slider auto items={photos} render={url => <img className="photo" src={url} alt="Foto mempelai" />} />
              <div className="photos">{photos.map(url => <img key={url} src={url} alt="Foto mempelai" loading="lazy" />)}</div>
            </section>
          )}

          <Rsvp invitation={v} guest={guest} />

          {families.length > 0 && (
            <section>
              <h2 className="script">Turut Mengundang</h2>
              {families.map(([heading, names]) => <div key={heading}><h3>{heading}</h3><ol>{names.map(name => <li key={name}>{name}</li>)}</ol></div>)}
            </section>
          )}

          <section>
            <p>Merupakan kebahagiaan bagi kami atas kehadiran dan doa Anda.</p>
            <h2 className="script">{groom} &amp; {bride}</h2>
          </section>

          <nav className="invite-nav" aria-label="Bagian undangan">
            {menu.map(([id, label]) => <button type="button" key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}>{label}</button>)}
          </nav>
          {(v.music ? v.music !== 'custom' || isUrl(v.musicUrl) : isUrl(v.musicUrl)) && <button type="button" className="music" onClick={toggleMusic} aria-label={playing ? 'Jeda musik' : 'Putar musik'}>{playing ? '❚❚' : '♪'}</button>}
        </>
      )}
    </main>
  )
}
