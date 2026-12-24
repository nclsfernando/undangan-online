import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Templates from './pages/Templates.jsx'
import TemplatePreview from './pages/TemplatePreview.jsx'
import InvitationBuilder from './pages/InvitationBuilder.jsx'
import InvitationPage from './pages/InvitationPage.jsx'
import OrganizerDashboard from './pages/OrganizerDashboard.jsx'
import RSVPDashboard from './pages/RSVPDashboard.jsx'
import Auth from './pages/Auth.jsx'
import GuestBook from './pages/GuestBook.jsx'
import AdminUsers from './pages/AdminUsers.jsx'

const editors = ['organizer', 'super_admin']
const admins = ['super_admin']
import ProtectedRoute from './components/ProtectedRoute.jsx'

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
      <AppRoutes />
    </BrowserRouter>
  )
}

function AppRoutes() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname
    let title = 'Undangan Online'

    if (path === '/') title = 'Undangan Online'
    else if (path === '/templates') title = 'Pilih Template | Undangan Online'
    else if (path.startsWith('/preview-template')) title = 'Preview Template | Undangan Online'
    else if (path.startsWith('/create')) title = 'Buat Undangan | Undangan Online'
    else if (path.startsWith('/preview')) title = 'Preview Undangan | Undangan Online'
    else if (path.startsWith('/invitation')) title = 'Undangan Pernikahan | Undangan Online'
    else if (path.startsWith('/dashboard/rsvp')) title = 'RSVP Dashboard | Undangan Online'
    else if (path === '/dashboard') title = 'Dashboard | Undangan Online'
    else if (path === '/auth') title = 'Masuk Organizer | Undangan Online'

    document.title = title
  }, [location.pathname])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/preview-template/:id" element={<TemplatePreview />} />
      <Route path="/auth" element={<Auth />} />

      <Route path="/create" element={<ProtectedRoute roles={editors}><InvitationBuilder /></ProtectedRoute>} />
      <Route path="/create/:id" element={<ProtectedRoute roles={editors}><InvitationBuilder /></ProtectedRoute>} />

      <Route path="/preview/:id" element={<InvitationPage />} />
      <Route path="/invitation/:id" element={<InvitationPage />} />

      <Route path="/dashboard" element={<ProtectedRoute><OrganizerDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/rsvp/:id" element={<ProtectedRoute><RSVPDashboard /></ProtectedRoute>} />

      <Route path="/dashboard/guestbook/:id" element={<ProtectedRoute><GuestBook /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute roles={admins}><AdminUsers /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
