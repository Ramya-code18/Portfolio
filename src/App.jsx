import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import IntroLoader from './components/IntroLoader';
import JourneySection from './components/JourneySection';
import Navbar from './components/Navbar';
import ProfileGate from './components/ProfileGate';
import ProfileModal from './components/ProfileModal';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import SkillsSection from './components/SkillsSection';
import SparkleCursor from './components/SparkleCursor';

export default function App() {
  const [loadingIntro, setLoadingIntro] = useState(true);
  const [showProfileGate, setShowProfileGate] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -500, y: -500 });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [showProfileGate]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  const handleSelectGateProfile = (targetSectionId) => {
    setShowProfileGate(false);
    setTimeout(() => {
      const target = document.getElementById(targetSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 80);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-zinc-100 relative">
      <SparkleCursor />

      {loadingIntro && <IntroLoader onDone={() => setLoadingIntro(false)} />}

      {!loadingIntro && showProfileGate ? (
        <ProfileGate onSelectProfile={handleSelectGateProfile} />
      ) : (
        <>
          {/* Top scroll progress indicator */}
          <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none">
            <div
              className="h-full bg-[#E50914] transition-[width] duration-100"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Interactive pointer aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 hidden md:block transition-opacity duration-300"
            style={{
              background: `radial-gradient(500px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(229, 9, 20, 0.08), transparent 65%)`,
            }}
          />

          <Navbar
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onOpenProfileModal={() => setProfileModalOpen(true)}
            onSwitchProfileGate={() => setShowProfileGate(true)}
          />
          <main className="relative z-10">
            <Hero onOpenProfile={() => setProfileModalOpen(true)} />
            <AboutSection onOpenProfile={() => setProfileModalOpen(true)} />
            <ProjectsSection onSelectProject={setSelectedProject} />
            <SkillsSection />
            <EducationSection />
            <JourneySection />
            <ResumeSection />
            <ContactSection />
          </main>
          <Footer />

          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />
          <ProfileModal
            open={profileModalOpen}
            onClose={() => setProfileModalOpen(false)}
          />
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </>
      )}
    </div>
  );
}
