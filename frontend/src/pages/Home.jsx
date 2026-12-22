import './home.css'

const features = [
  {
    number: '01',
    title: 'Desain Personal',
    description: 'Pilih desain undangan dan sesuaikan informasi acara dengan mudah.',
  },
  {
    number: '02',
    title: 'Manajemen Tamu',
    description: 'Kelola informasi tamu dan persiapkan undangan secara lebih teratur.',
  },
  {
    number: '03',
    title: 'Konfirmasi RSVP',
    description: 'Kumpulkan konfirmasi kehadiran dan ucapan dari para tamu.',
  },
  {
    number: '04',
    title: 'Dashboard Acara',
    description: 'Pantau undangan dan respons tamu dari satu tempat.',
  },
]

const steps = [
  ['01', 'Pilih Template', 'Temukan desain yang sesuai dengan acara Anda.'],
  ['02', 'Personalisasi', 'Masukkan nama, tanggal, lokasi, dan detail acara.'],
  ['03', 'Bagikan Undangan', 'Lihat preview dan bagikan tautan undangan Anda.'],
]

const audiences = [
  ['Pasangan & Keluarga', 'Buat undangan pernikahan dan perayaan keluarga.'],
  ['Wedding Organizer', 'Kelola kebutuhan undangan untuk klien Anda.'],
  ['Event Organizer', 'Persiapkan undangan untuk berbagai jenis acara.'],
  ['Perusahaan', 'Buat undangan acara bisnis dan kegiatan perusahaan.'],
]

const faqs = [
  ['Apa itu Undangan?', 'Undangan adalah platform untuk membuat dan mengelola undangan digital secara praktis.'],
  ['Apakah saya bisa memilih desain?', 'Ya. Anda dapat melihat koleksi template dan memilih desain sebelum membuat undangan.'],
  ['Apakah tamu dapat mengonfirmasi kehadiran?', 'Fitur RSVP tersedia pada halaman undangan yang mendukung pengumpulan konfirmasi.'],
  ['Apakah bisa digunakan untuk acara selain pernikahan?', 'Platform ini dirancang untuk mendukung berbagai kebutuhan acara.'],
]

export default function Home() {
  return (
    <main className="home-page">
      <header className="home-header">
        <a className="home-brand" href="/">UNDANGAN<span>.</span></a>

        <nav className="home-nav">
          <a href="#features">Fitur</a>
          <a href="/templates">Template</a>
          <a href="#how-it-works">Cara Kerja</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="home-header-actions">
          <a className="home-login" href="/dashboard">Dashboard</a>
          <a className="home-button home-button-small" href="/templates">Buat Undangan</a>
        </div>
      </header>

      <section className="home-hero">
        <div className="home-hero-content">
          <p className="home-eyebrow">YOUR MOMENT, BEAUTIFULLY INVITED</p>
          <h1>Setiap momen istimewa, dimulai dari <em>sebuah undangan.</em></h1>
          <p className="home-hero-description">
            Ciptakan undangan digital yang personal, elegan, dan mudah dibagikan.
            Kelola detail acara dan konfirmasi tamu dalam satu platform.
          </p>

          <div className="home-hero-actions">
            <a href="/templates" className="home-button">Jelajahi Template <span>→</span></a>
            <a href="#how-it-works" className="home-text-link">Pelajari cara kerja</a>
          </div>

          <div className="home-hero-note">
            <span className="home-note-line" />
            Undangan digital untuk momen yang berarti.
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-visual-backdrop" />
          <div className="home-invitation-card">
            <div className="home-card-top">THE WEDDING OF</div>
            <div className="home-card-flower">✳</div>
            <p className="home-card-small">Together with our families</p>
            <h2>Aditya <span>&</span><br />Anindya</h2>
            <div className="home-card-divider" />
            <p className="home-card-date">20 . 06 . 2027</p>
            <p className="home-card-location">SEMARANG, INDONESIA</p>
            <div className="home-card-bottom">A NEW CHAPTER BEGINS</div>
          </div>
          <div className="home-visual-caption">
            <span>01 / DIGITAL INVITATION</span>
            <span>DESIGNED FOR YOUR MOMENT</span>
          </div>
        </div>
      </section>

      <section className="home-trust-strip">
        <span>PERSONAL</span>
        <i />
        <span>ELEGANT</span>
        <i />
        <span>EFFORTLESS</span>
        <i />
        <span>MEANINGFUL</span>
      </section>

      <section className="home-section home-features" id="features">
        <div className="home-section-heading">
          <p className="home-eyebrow">EVERYTHING IN ONE PLACE</p>
          <h2>Lebih dari sekadar <em>undangan.</em></h2>
          <p>Persiapkan acara dengan pengalaman yang lebih sederhana dan terorganisir.</p>
        </div>

        <div className="home-feature-grid">
          {features.map(feature => (
            <article className="home-feature-card" key={feature.number}>
              <span className="home-feature-number">{feature.number}</span>
              <div className="home-feature-mark">✳</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-template-section">
        <div className="home-template-copy">
          <p className="home-eyebrow">A DESIGN FOR EVERY STORY</p>
          <h2>Temukan desain yang terasa <em>seperti Anda.</em></h2>
          <p>
            Dari gaya klasik hingga modern, temukan tampilan yang sesuai
            dengan cerita dan karakter acara Anda.
          </p>
          <a href="/templates" className="home-button">Lihat Semua Template <span>→</span></a>
        </div>

        <div className="home-template-showcase">
          <div className="home-template-mini home-template-mini-one">
            <span>THE CLASSIC</span>
            <strong>Aditya<br /><i>&</i><br />Anindya</strong>
            <small>20 JUNI 2027</small>
          </div>
          <div className="home-template-mini home-template-mini-two">
            <span>MODERN ROMANCE</span>
            <strong>A <i>&</i> A</strong>
            <small>OUR WEDDING DAY</small>
          </div>
          <div className="home-template-mini home-template-mini-three">
            <span>ETERNAL BLOOM</span>
            <strong>Forever<br /><i>starts here.</i></strong>
            <small>20 . 06 . 2027</small>
          </div>
        </div>
      </section>

      <section className="home-section home-steps" id="how-it-works">
        <div className="home-section-heading">
          <p className="home-eyebrow">SIMPLE BY DESIGN</p>
          <h2>Tiga langkah menuju <em>momen istimewa.</em></h2>
        </div>

        <div className="home-steps-grid">
          {steps.map(step => (
            <article className="home-step" key={step[0]}>
              <span>{step[0]}</span>
              <div className="home-step-line" />
              <h3>{step[1]}</h3>
              <p>{step[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-audience-section">
        <div className="home-section-heading">
          <p className="home-eyebrow">MADE FOR EVERY OCCASION</p>
          <h2>Satu platform, berbagai <em>kebutuhan.</em></h2>
        </div>
        <div className="home-audience-grid">
          {audiences.map((item, index) => (
            <article key={item[0]}>
              <span>0{index + 1}</span>
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-pricing-section">
        <p className="home-eyebrow">START WITH YOUR STORY</p>
        <h2>Momen Anda layak mendapatkan <em>undangan istimewa.</em></h2>
        <p>Jelajahi template dan mulai siapkan undangan digital Anda.</p>
        <a href="/templates" className="home-button">Mulai Buat Undangan <span>→</span></a>
      </section>

      <section className="home-section home-faq" id="faq">
        <div className="home-faq-heading">
          <p className="home-eyebrow">GOOD TO KNOW</p>
          <h2>Pertanyaan yang <em>sering diajukan.</em></h2>
        </div>
        <div className="home-faq-list">
          {faqs.map((faq, index) => (
            <details key={faq[0]} className="home-faq-item">
              <summary><span>0{index + 1}</span>{faq[0]}<b>+</b></summary>
              <p>{faq[1]}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <div>
          <a className="home-brand" href="/">UNDANGAN<span>.</span></a>
          <p>Setiap momen istimewa pantas dirayakan.</p>
        </div>
        <div className="home-footer-links">
          <a href="/templates">Template</a>
          <a href="/dashboard">Dashboard</a>
          <a href="#features">Fitur</a>
          <a href="#faq">FAQ</a>
        </div>
        <small>© {new Date().getFullYear()} Undangan. All rights reserved.</small>
      </footer>
    </main>
  )
}
