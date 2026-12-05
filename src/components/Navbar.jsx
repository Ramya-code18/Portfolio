import { useEffect, useState } from 'react';
import { FileDown, Menu, Search, Users, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  onOpenCommandPalette,
  onOpenProfileModal,
  onSwitchProfileGate,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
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
          ? 'bg-[#080808]/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/60'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Netflix-style Brand Wordmark + Links */}
        <div className="flex items-center gap-7">
          <a
            href="#hero"
            className="font-cinema text-2xl sm:text-3xl tracking-[0.08em] text-[#E50914] hover:text-red-400 transition-colors shrink-0"
          >
            {profile.brandTitle}
            <span className="text-white">.DEV</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
            title="Search Portfolio (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#E50914]" />
            <span>Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-black/50 text-[10px] text-zinc-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onSwitchProfileGate}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Switch Who's Watching profile"
          >
            <Users className="w-3.5 h-3.5 text-zinc-300" />
            Profiles
          </button>

          <a
            href={profile.resumePath}
            download="Ramya_K_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold bg-[#E50914] hover:bg-[#f40612] text-white transition-colors"
          >
            <FileDown className="w-4 h-4" />
            Resume
          </a>

          <button
            type="button"
            onClick={onOpenProfileModal}
            className="w-9 h-9 rounded-md overflow-hidden border border-white/25 hover:border-white transition-all cursor-pointer shrink-0"
            title="View Ramya K Profile Details"
            aria-label="View Ramya K Profile Details"
          >
            <img
              src={profile.avatarPath}
              alt="Ramya K"
              className="w-full h-full object-cover object-top bg-zinc-100"
            />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="p-2 rounded-md text-zinc-300 hover:text-white bg-white/5 border border-white/10"
            aria-label="Search Portfolio"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="w-8 h-8 rounded-md overflow-hidden border border-white/25"
            aria-label="Profile Details"
          >
            <img
              src={profile.avatarPath}
              alt="Ramya K"
              className="w-full h-full object-cover object-top bg-zinc-100"
            />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2 rounded-md text-zinc-300 hover:text-white hover:bg-white/10"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#0b0b0b]/98 backdrop-blur-xl border-b border-white/10 px-4 pb-5 pt-2 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeId === link.id
                  ? 'bg-[#E50914]/20 text-white border border-[#E50914]/40'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onSwitchProfileGate();
              }}
              className="px-3 py-2.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-zinc-200"
            >
              Switch Profile
            </button>
            <a
              href={profile.resumePath}
              download="Ramya_K_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold bg-[#E50914] text-white"
            >
              <FileDown className="w-4 h-4" />
              Resume PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
