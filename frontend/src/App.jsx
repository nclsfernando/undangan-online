import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Templates from './pages/Templates.jsx'
import TemplatePreview from './pages/TemplatePreview.jsx'
import InvitationBuilder from './pages/InvitationBuilder.jsx'
import InvitationPreview from './pages/InvitationPreview.jsx'
import InvitationPage from './pages/InvitationPage.jsx'
import OrganizerDashboard from './pages/OrganizerDashboard.jsx'
import RSVPDashboard from './pages/RSVPDashboard.jsx'

function NotFound() {
  return (
    <main style={{
      minHeight: '70vh',
      display: 'grid',
      placeContent: 'center',
      textAlign: 'center',
      padding: '30px',
      fontFamily: 'Inter, sans-serif'
    }}>
      <h1>Halaman tidak ditemukan</h1>
      <p>Halaman yang Anda cari tidak tersedia.</p>
      <a href="/" style={{ color: '#B89562' }}>Kembali ke Beranda</a>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/preview-template/:id" element={<TemplatePreview />} />

        <Route path="/create" element={<InvitationBuilder />} />
        <Route path="/create/:id" element={<InvitationBuilder />} />

        <Route path="/preview/:id" element={<InvitationPreview />} />
        <Route path="/invitation/:id" element={<InvitationPage />} />

        <Route path="/dashboard" element={<OrganizerDashboard />} />
        <Route path="/dashboard/rsvp/:id" element={<RSVPDashboard />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
