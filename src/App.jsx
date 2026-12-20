import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import SolutionsSection from './components/SolutionsSection';
import PartnersSection from './components/PartnersSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import GalleryPage from './components/GalleryPage';
import ProductDetailPage from './components/ProductDetailPage';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';
import ParticleBackground from './components/ParticleBackground';

function parseRouteFromHash() {
  const hash = window.location.hash;
  if (hash === '#gallery') {
    return { page: 'gallery', productId: 'lis' };
  }
  if (hash.startsWith('#product-')) {
    const productId = hash.replace('#product-', '');
    if (['hms', 'lis', 'qms'].includes(productId)) {
      return { page: 'product', productId };
    }
  }
  return { page: 'home', productId: 'lis' };
}

export default function App() {
  const initialRoute = parseRouteFromHash();
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState(initialRoute.productId);
  const [selectedService, setSelectedService] = useState(null);
  const [prefillSubject, setPrefillSubject] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteFromHash();
      setActivePage(next.page);
      setSelectedProductId(next.productId);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function handleNavigate(page, hash = '#top') {
    if (hash === '#contact') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    setActivePage(page);
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }

    if (page === 'gallery' || page === 'product') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setTimeout(() => {
      if (!hash || hash === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 30);
  }

  function handleOpenProduct(productId) {
    const safeId = ['hms', 'lis', 'qms'].includes(productId) ? productId : 'lis';
    setSelectedProductId(safeId);
    handleNavigate('product', `#product-${safeId}`);
  }

  function handleRequestDemo(subjectText = 'LUCIDCare HMS / LIS / QMS Demo Request') {
    setPrefillSubject(subjectText);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onRequestDemo={() => handleRequestDemo('LUCIDCare HMS / LIS / QMS Demo Request')}
      />

      <main className="flex-1">
        {activePage === 'gallery' ? (
          <div className="animate-page-enter">
            <GalleryPage />
          </div>
        ) : activePage === 'product' ? (
          <ProductDetailPage
            productId={selectedProductId}
            onSelectProduct={handleOpenProduct}
            onBackHome={() => handleNavigate('home', '#top')}
            onContactSales={handleRequestDemo}
          />
        ) : (
          <div className="animate-page-enter">
            {/* Light Theme Band with Emerald Particle Network */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#F2F8F4] via-[#F7FAF8] to-[#F6F9F8]">
              <ParticleBackground variant="light" />
              <HeroSection
                onScheduleDemo={() => handleRequestDemo('LUCIDCare HMS / LIS / QMS Demo Request')}
              />
              <ServicesSection onSelectService={setSelectedService} />
              <SolutionsSection onSelectSolution={handleOpenProduct} />
              <PartnersSection />
            </div>
          </div>
        )}

        {/* Dark Navy Theme Band with Soft Mint Particle Network */}
        <div className="relative overflow-hidden bg-navy-900">
          <ParticleBackground variant="dark" />
          {activePage === 'home' && <TeamSection />}
          <ContactSection prefillSubject={prefillSubject} />
        </div>
      </main>

      <Footer onNavigate={handleNavigate} onSelectProduct={handleOpenProduct} />

      <DetailModal
        item={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestDemo={handleRequestDemo}
      />
    </div>
  );
}
