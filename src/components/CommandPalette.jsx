import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  Copy,
  FileDown,
  FolderGit2,
  Github,
  Linkedin,
  Search,
  X,
} from 'lucide-react';
import { additionalProjects, featuredProjects, profile } from '../data/portfolioData';

export default function CommandPalette({ open, onClose, onSelectProject }) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const actions = useMemo(() => {
    const allProjects = [...featuredProjects, ...additionalProjects];
    return [
      {
        id: 'sec-about',
        group: 'Navigate',
        label: 'Go to About & Role Lenses',
        hint: '#about',
        icon: Compass,
        run: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-projects',
        group: 'Navigate',
        label: 'Go to Projects Showcase',
        hint: '#projects',
        icon: Compass,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-experience',
        group: 'Navigate',
        label: 'Go to Education & Certifications',
        hint: '#education',
        icon: Compass,
        run: () => {
          document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-journey',
        group: 'Navigate',
        label: 'Go to My Journey & Internships',
        hint: '#journey',
        icon: Compass,
        run: () => {
          document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-skills',
        group: 'Navigate',
        label: 'Go to Interactive Skills Explorer',
        hint: '#skills',
        icon: Compass,
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      ...allProjects.map((proj) => ({
        id: `proj-${proj.id}`,
        group: 'Open Project Details',
        label: `${proj.title} — ${proj.subtitle}`,
        hint: proj.category,
        icon: FolderGit2,
        run: () => {
          onSelectProject(proj);
          onClose();
        },
      })),
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Ramya K Resume (PDF)',
        hint: 'PDF',
        icon: FileDown,
        run: () => {
          const link = document.createElement('a');
          link.href = profile.resumePath;
          link.download = 'Ramya_K_Resume.pdf';
          link.click();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: copiedEmail ? 'Email Copied!' : `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile (Ramya-code18)',
        hint: 'External',
        icon: Github,
        run: () => {
          window.open(profile.github, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: Linkedin,
        run: () => {
          window.open(profile.linkedin, '_blank', 'noreferrer');
          onClose();
        },
      },
    ];
  }, [copiedEmail, onClose, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Palette"
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#0c0c10] border border-red-500/25 shadow-2xl shadow-red-950/50 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-red-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a project, skill section, or action (e.g. Study Sphere, Resume)..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-400">
              No matching sections or actions found.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-red-600/15 border border-transparent hover:border-red-500/30 transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-white/5 text-red-300 group-hover:bg-red-600/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-100 truncate">{item.label}</p>
                      <p className="text-[11px] font-mono text-zinc-400">{item.group}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-mono text-zinc-400">{item.hint}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-red-300" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-white/[0.02] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>Quick navigation &amp; interactive project launcher</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
