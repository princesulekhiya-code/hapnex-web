import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import BackgroundFlow from './components/motion/BackgroundFlow';
import PageTransition from './components/motion/PageTransition';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Next Level UI Components
import ScrollProgress from './components/ui/ScrollProgress';
import CustomCursor from './components/ui/CustomCursor';
import CyberGlowBackground from './components/ui/CyberGlowBackground';


import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AISolutionsPage from './pages/AISolutionsPage';
import IndustriesPage from './pages/IndustriesPage';
import PortfolioPage from './pages/PortfolioPage';
import CaseStudyPage from './pages/CaseStudyPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

import './styles/globals.css';

const App: React.FC = () => (
  <ThemeProvider>
    <BrowserRouter>
      <div className="min-h-screen" style={{ background: 'var(--bg-1)', color: 'var(--text-1)' }}>
        <ScrollProgress />
        <CustomCursor />
        <CyberGlowBackground />
        <BackgroundFlow />
        <div className="mesh-bg" />
        <LoadingScreen />
        <Header />
        <main>
          <PageTransition>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/ai-solutions" element={<AISolutionsPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/case-study/:slug" element={<CaseStudyPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageTransition>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
