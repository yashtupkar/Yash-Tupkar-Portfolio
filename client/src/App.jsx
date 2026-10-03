import Home from "./pages/Home.jsx";
import AboutPage from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectDetails from "./pages/ProjectDetails.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import { Navigate, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/project/:project_name" element={<ProjectDetails />} />
      <Route path="/projects/:project_name" element={<ProjectDetails />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
