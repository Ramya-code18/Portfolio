import { useEffect } from 'react';
import { profile } from '../data/portfolioData';

export default function IntroLoader({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1450);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center px-6"
      role="status"
      aria-label="Loading Ramya K portfolio"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-80 h-80 rounded-full bg-[#E50914]/20 blur-[120px]"
      />

      <div className="relative text-center space-y-4 animate-netflix-intro">
        <div className="mx-auto w-14 h-20 relative flex items-center justify-center">
          <span className="font-cinema text-7xl text-[#E50914] drop-shadow-[0_0_24px_rgba(229,9,20,0.65)]">
            R
          </span>
        </div>
        <h1 className="font-cinema text-4xl sm:text-5xl tracking-[0.16em] text-white">
          {profile.brandTitle}
          <span className="text-[#E50914]">.DEV</span>
        </h1>
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-400">
          Streaming Portfolio Experience
        </p>
      </div>

      <div className="mt-8 w-44 h-1 rounded-full bg-zinc-800 overflow-hidden">
        <div className="h-full bg-[#E50914] animate-[gradientFlow_1.4s_ease_forwards] w-full origin-left" />
      </div>

      <button
        type="button"
        onClick={onDone}
        className="mt-8 px-4 py-1.5 rounded-full text-xs font-mono text-zinc-400 hover:text-white border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
      >
        Skip Intro
      </button>
    </div>
  );
}

