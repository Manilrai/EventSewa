import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import CreditsPage from './pages/CreditsPage.jsx'
import EventFormPage from './pages/EventFormPage.jsx'
import EventPage from './pages/EventPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotReadyPage from './pages/NotReadyPage.jsx'
import OrganiserDashboard from './pages/OrganiserDashboard.jsx'
import QuoteRequestPage from './pages/QuoteRequestPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import VendorsPage from './pages/VendorsPage.jsx'

// Puts a page behind login. Only organisers can open it.
const forOrganiser = (page) => <ProtectedRoute role="organiser">{page}</ProtectedRoute>

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/vendors" element={<VendorsPage />} />
            <Route path="/vendors/:vendorId" element={<VendorPage />} />
            <Route path="/vendors/:vendorId/request" element={forOrganiser(<QuoteRequestPage />)} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/organiser" element={forOrganiser(<OrganiserDashboard />)} />
            <Route path="/events/new" element={forOrganiser(<EventFormPage />)} />
            <Route path="/events/:eventId" element={forOrganiser(<EventPage />)} />
            <Route path="/events/:eventId/edit" element={forOrganiser(<EventFormPage />)} />
            <Route path="/credits" element={<CreditsPage />} />
            <Route path="*" element={<NotReadyPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}