import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Branches from './pages/Branches';
import Etimesgut from './pages/Etimesgut';
import Yenimahalle from './pages/Yenimahalle';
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
            <Route path="/etimesgut" element={<Etimesgut />} />
            <Route path="/yenimahalle" element={<Yenimahalle />} />
            {/* Eski adresler: kalıcı (301) yönlendirme netlify.toml'da; bu satırlar uygulama içi yedek */}
            <Route path="/eryaman" element={<Navigate to="/etimesgut" replace />} />
            <Route path="/ivedik" element={<Navigate to="/yenimahalle" replace />} />
            <Route path="/galeri" element={<Gallery />} />
            <Route path="/rezervasyon" element={<Reservation />} />
            <Route path="/is-birlikleri" element={<Partnerships />} />
            <Route path="/yorumlar" element={<Reviews />} />
            <Route path="/iletisim" element={<Contact />} />
            <Route path="/sikca-sorulan-sorular" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
