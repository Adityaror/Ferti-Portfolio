import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import CropSolutionPage from './pages/CropSolutionPage'
import CropDetailPage from './pages/CropDetailPage'
import GalleryPage from './pages/GalleryPage'
import AboutPage from './pages/AboutPage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import RndPage from './pages/RndPage'
import WhyChoosePage from './pages/WhyChoosePage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <BrowserRouter>
      {/* Automatically reset scroll position or navigate to anchor on route change */}
      <ScrollToTop />
      
      <Routes>
        {/* Main Landing Page (Untouched) */}
        <Route path="/" element={<HomePage />} />

        {/* Dedicated Brand & Agronomy Pages Navigated From Header */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:productId" element={<ProductDetailPage />} />
        <Route path="/companies" element={<Navigate to="/crop-solutions" replace />} />
        <Route path="/rnd" element={<RndPage />} />
        <Route path="/why-choose" element={<WhyChoosePage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Dedicated Farm Documentation Gallery Page */}
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/farm-gallery" element={<GalleryPage />} />

        {/* Dedicated Vian Crop Solutions Catalog Page (Defaults to UI 2) */}
        <Route path="/crop-solutions" element={<CropSolutionPage defaultUi="ui2" />} />
        <Route path="/crop-solutions-ui2" element={<CropSolutionPage defaultUi="ui2" />} />
        <Route path="/crop-solutions-ui1" element={<CropSolutionPage defaultUi="ui1" />} />
        
        {/* Dedicated Crop Detail Routes (Exact FMC Structure: /crops/cereal, /crops/groundnut, etc.) */}
        <Route path="/crops/:cropId" element={<CropDetailPage />} />
        <Route path="/crop-solutions/:cropId" element={<CropDetailPage />} />
        <Route path="/crop-solution/:cropId" element={<CropDetailPage />} />
        
        {/* Fallback alias routes */}
        <Route path="/crops" element={<Navigate to="/crop-solutions" replace />} />
        <Route path="/crop-solution" element={<Navigate to="/crop-solutions" replace />} />
        <Route path="/vian-crop-solution" element={<Navigate to="/crop-solutions" replace />} />

        {/* 404 Catch-All redirects to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
