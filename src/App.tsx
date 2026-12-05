import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';
import DarkModeNotice from './components/DarkModeNotice';
import Home from './pages/Home';
import About from './pages/About';
import Branches from './pages/Branches';
import Eryaman from './pages/Eryaman';
import Batikent from './pages/Batikent';
import Partnerships from './pages/Partnerships';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Reservation from './pages/Reservation';
import Reviews from './pages/Reviews';
import FAQ from './pages/FAQ';
import { initImagePreloader } from './utils/imagePreloader';

function App() {
  // Sayfa yüklenir yüklenmez tüm kritik görselleri preload et
  useEffect(() => {
    initImagePreloader();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="App min-h-screen bg-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hakkimizda" element={<About />} />
            <Route path="/subelerimiz" element={<Branches />} />
            <Route path="/eryaman" element={<Eryaman />} />
            <Route path="/batikent" element={<Batikent />} />
            {/* Eski adresler: kalıcı (301) yönlendirme netlify.toml'da; bu satırlar uygulama içi yedek */}
            <Route path="/etimesgut" element={<Navigate to="/eryaman" replace />} />
            <Route path="/yenimahalle" element={<Navigate to="/batikent" replace />} />
            <Route path="/ivedik" element={<Navigate to="/batikent" replace />} />
            <Route path="/galeri" element={<Gallery />} />
            <Route path="/rezervasyon" element={<Reservation />} />
            <Route path="/is-birlikleri" element={<Partnerships />} />
            <Route path="/yorumlar" element={<Reviews />} />
            <Route path="/iletisim" element={<Contact />} />
            <Route path="/sikca-sorulan-sorular" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <DarkModeNotice />
      </div>
    </Router>
  );
}

export default App;
