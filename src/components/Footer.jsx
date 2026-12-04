import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 bg-[#040406]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-zinc-200">
            {profile.name} · <span className="text-zinc-400">{profile.headline}</span>
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            Built with React, Vite &amp; Tailwind CSS · {profile.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-white/5 hover:bg-red-600/20 text-zinc-300 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-white/5 hover:bg-red-600/20 text-zinc-300 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="p-2 rounded-lg bg-white/5 hover:bg-red-600/20 text-zinc-300 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-red-600/20 text-xs font-medium text-zinc-300 hover:text-white transition-colors ml-1"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
