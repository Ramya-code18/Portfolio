import { useEffect, useState } from 'react';
import { Command, FileDown, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenCommandPalette, onOpenProfile }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', ...navLinks.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060608]/88 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenProfile}
            className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-br from-red-500 to-red-800 shadow-md shadow-red-600/25 hover:scale-110 transition-transform cursor-pointer"
            title="View Ramya K Profile Details"
            aria-label="View Ramya K Profile Details"
          >
            <img
              src={profile.avatarPath}
              alt="Ramya K"
              className="w-full h-full rounded-full object-cover object-top bg-zinc-100"
            />
          </button>
          <a
            href="#hero"
            className="font-display font-bold tracking-tight text-zinc-100 hover:text-red-400 transition-colors"
          >
            {profile.name}
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'text-white bg-red-600/20 border border-red-500/30'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
            title="Quick Jump (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5 text-red-400" />
            <span>Quick Jump</span>
            <kbd className="px-1.5 py-0.5 rounded bg-black/50 text-[10px] text-zinc-400">
              Ctrl K
            </kbd>
          </button>

          <a
            href={profile.resumePath}
            download="Ramya_K_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-md shadow-red-900/35 transition-all hover:-translate-y-0.5"
          >
            <FileDown className="w-4 h-4" />
            Resume
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="p-2 rounded-lg text-zinc-300 hover:text-white bg-white/5 border border-white/10"
            aria-label="Quick Jump"
          >
            <Command className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0e]/95 backdrop-blur-xl border-b border-white/10 px-4 pb-5 pt-2 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeId === link.id
                  ? 'bg-red-600/20 text-red-200 border border-red-500/30'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumePath}
            download="Ramya_K_Resume.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-red-600 to-red-700 text-white"
          >
            <FileDown className="w-4 h-4" />
            Download Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
