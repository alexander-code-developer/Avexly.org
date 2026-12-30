import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React, { useState } from 'react';
import Layout from './layouts/Layout';
import { ModalProvider } from './context/ModalContext';
import NotFound from './pages/NotFound';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';
import HowWorking from './pages/HowWorking';
import Maintenance from './pages/Maintenance';
// import Certifications from './extra/portfolio/Certifications'; // descomenta si reactivas la ruta
import SplashScreen from './components/SplashScreen';

// Library
import { LibraryLayout } from './extra/library/layout';
import {
  LibraryHome,
  DesignTokens,
  ButtonsDocs,
  TypographyDocs,
} from './extra/library/pages';

// Principales
import Home from './pages/Home';

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <SplashScreen onFinished={() => setLoading(false)} />;
  }

  return (
    <ModalProvider>
      <Router>
        <Routes>
          {/* Ruta comodín para 404 */}
          <Route path="*" element={<NotFound />} />

          {/* Todas las rutas principales dentro del Layout (Navbar + Footer + Sidebar) */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projects" element={<Projects />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="howWorking" element={<HowWorking />} />
            <Route path="*" element={<Maintenance/>} />
          </Route>

          {/* Library: layout propio (sin Footer ni Sidebar) */}
          <Route path="/library" element={<LibraryLayout />}>
            <Route index element={<LibraryHome />} />
            <Route path="tokens" element={<DesignTokens />} />
            <Route path="typography" element={<TypographyDocs />} />
            <Route path="buttons" element={<ButtonsDocs />} />
            <Route path="*" element={<Maintenance/>} />
          </Route>
        </Routes>
      </Router>
    </ModalProvider>
  );
}

export default App;