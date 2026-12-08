import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LeadDatabaseModal from './components/LeadDatabaseModal'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import InspectionsPage from './pages/InspectionsPage'
import MaintenancePage from './pages/MaintenancePage'
import ReviewsPage from './pages/ReviewsPage'
import ContactPage from './pages/ContactPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  const [leadModalOpen, setLeadModalOpen] = useState(false)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/inspections" element={<InspectionsPage />} />
            <Route path="/maintenance" element={<MaintenancePage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route
              path="/contact"
              element={<ContactPage onOpenLeadViewer={() => setLeadModalOpen(true)} />}
            />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer onOpenLeadViewer={() => setLeadModalOpen(true)} />
        {leadModalOpen && <LeadDatabaseModal onClose={() => setLeadModalOpen(false)} />}
      </div>
    </BrowserRouter>
  )
}
