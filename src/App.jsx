import React, { useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { PROFILE } from './data/profile';
import { assetUrl } from './utils/assets';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleResumeClick = async () => {
    const resumeHref = assetUrl(PROFILE.resumePath);
    try {
      const response = await fetch(resumeHref, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        window.open(resumeHref, '_blank', 'noopener,noreferrer');
        return;
      }
    } catch {
      // Fall back to placeholder modal if resume.pdf is unavailable
    }
    setResumeModalOpen(true);
  };

  return (
    <HashRouter>
      <div className="editorial-grain" aria-hidden="true" />
      <div className="project-atmosphere-layer" aria-hidden="true" />
      <Navbar onResumeClick={handleResumeClick} />

      <Routes>
        <Route path="/" element={<HomePage onResumeClick={handleResumeClick} />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </HashRouter>
  );
}
