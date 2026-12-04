import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProfileModal from './components/ProfileModal';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import SkillsSection from './components/SkillsSection';
import SparkleCursor from './components/SparkleCursor';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -500, y: -500 });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  return (
    <div className="min-h-screen bg-[#060608] text-zinc-100 bg-grid-pattern relative">
      {/* Sparkling interactive cursor canvas */}
      <SparkleCursor />

      {/* Top scroll progress indicator */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-red-700 via-red-500 to-rose-400 transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Subtle fixed obsidian & crimson gradient veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(220,38,38,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(153,27,27,0.10),transparent_55%)]"
      />

      {/* Interactive pointer aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden md:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(220, 38, 38, 0.085), transparent 65%)`,
        }}
      />

      <Navbar
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
      />
      <main className="relative z-10">
        <Hero onOpenProfile={() => setProfileOpen(true)} />
        <AboutSection onOpenProfile={() => setProfileOpen(true)} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
