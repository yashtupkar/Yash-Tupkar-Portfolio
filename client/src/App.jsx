import { useEffect } from "react";
import Home from "./pages/Home.jsx";
import AboutPage from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectDetails from "./pages/ProjectDetails.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.jsx";
import TermsPage from "./pages/TermsPage.jsx";
import { Navigate, Route, Routes } from "react-router-dom";
import { setupInteractionSounds } from "./lib/soundManager.js";
import SmoothScroll from "./components/SmoothScroll.jsx";

export default function App() {
  useEffect(() => {
    const cleanup = setupInteractionSounds();
    return () => cleanup();
  }, []);

  return (
    <>
      <SmoothScroll />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/project/:project_name" element={<ProjectDetails />} />
      <Route path="/projects/:project_name" element={<ProjectDetails />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

