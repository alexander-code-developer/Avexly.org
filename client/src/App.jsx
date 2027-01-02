import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState } from "react";
import Layout from "@/layouts/Layout";
import { ModalProvider } from "@/context/ModalContext";
import NotFound from "@/pages/NotFound";
import Projects from "@/pages/Projects";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import HowWorking from "@/pages/HowWorking";
import Maintenance from "@/pages/Maintenance";
import SplashScreen from "@/components/SplashScreen";

// Library
import { LibraryLayout } from "@/library/layout";
import {
  LibraryHome,
  DesignTokens,
  ButtonsDocs,
  TypographyDocs,
  ButtonDocs,
  OverlaysDocs,
  ModalDocs,
  InputDocs,
  InputsDocs

} from "@/library/pages";

// Principal
import Home from "@/pages/Home";

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <SplashScreen onFinished={() => setLoading(false)} />;
  }

  return (
    <ModalProvider>
      <Router>
        <Routes>
          <Route path="*" element={<NotFound />} />

          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projects" element={<Projects />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="howWorking" element={<HowWorking />} />
          </Route>

          <Route path="/library" element={<LibraryLayout />}>
            <Route index element={<LibraryHome />} />
            <Route path="tokens" element={<DesignTokens />} />
            <Route path="typography" element={<TypographyDocs />} />

            <Route path="buttons" element={<ButtonsDocs />} />
            <Route path="buttons/:slug" element={<ButtonDocs />} />

            <Route path="modals" element={<OverlaysDocs />} />
            <Route path="modals/:slug" element={<ModalDocs />} />

            <Route path="inputs" element={<InputsDocs />} />
            <Route path="inputs/:slug" element={<InputDocs />} />

            <Route path="inputs" element={<Maintenance />} />
            <Route path="forms" element={<Maintenance />} />
            <Route path="badges" element={<Maintenance />} />
            <Route path="cards" element={<Maintenance />} />
            <Route path="layout" element={<Maintenance />} />
            <Route path="navigation" element={<Maintenance />} />
            <Route path="overlays" element={<Maintenance />} />
            <Route path="data-display" element={<Maintenance />} />
            <Route path="media" element={<Maintenance />} />
            <Route path="feedback" element={<Maintenance />} />
            <Route path="effects" element={<Maintenance />} />
            <Route path="hooks" element={<Maintenance />} />
            <Route path="utils" element={<Maintenance />} />

            {/* Fallback  of /library */}
            <Route path="*" element={<Maintenance />} />
          </Route>
        </Routes>
      </Router>
    </ModalProvider>
  );
}

export default App;
