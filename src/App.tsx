import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import { OfferDetail } from './pages/Offers';
import References from './pages/References';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';

function AppShell() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/approche" element={<Navigate to="/about#approche" replace />} />
          <Route path="/services" element={<Navigate to="/#offres" replace />} />
          <Route path="/offres/:slug" element={<OfferDetail />} />
          <Route path="/expertises" element={<Navigate to="/about#expertises" replace />} />
          <Route path="/references" element={<References />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/diagnostic-temps-collectifs/*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
