import { Clapperboard, Code2, Compass, Sparkles, User } from 'lucide-react';
import { profile, viewerProfiles } from '../data/portfolioData';

const iconMap = {
  User,
  Code2,
  Clapperboard,
  Compass,
};

export default function ProfileGate({ onSelectProfile }) {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(229,9,20,0.16),transparent_55%)]"
      />

      {/* Brand header */}
      <div className="relative z-10 mb-8 text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/15 border border-[#E50914]/30 text-xs font-mono text-red-200 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
          {profile.name} · B.Tech CSBS Portfolio
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Who&apos;s watching?
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          Choose a profile to jump straight into a chapter—or browse the full experience.
        </p>
      </div>

      {/* 4 Netflix-style Profile Cards */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-7 max-w-4xl w-full">
        {viewerProfiles.map((vp) => {
          const Icon = iconMap[vp.iconName] || User;
          return (
            <button
              key={vp.id}
              type="button"
              onClick={() => onSelectProfile(vp.targetId)}
              className="group flex flex-col items-center text-center focus:outline-none cursor-pointer"
            >
              <div
                className={`relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-gradient-to-br ${vp.gradient} p-1 border-2 border-transparent group-hover:border-white transition-all duration-300 group-hover:scale-105 shadow-xl shadow-black/60 overflow-hidden`}
              >
                {vp.usePhoto ? (
                  <img
                    src={profile.avatarPath}
                    alt={vp.label}
                    className="w-full h-full rounded-xl object-cover object-top bg-zinc-100"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-[#111111]/70 flex flex-col items-center justify-center relative">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-[#E50914] group-hover:border-transparent transition-colors duration-300">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <span className="mt-3.5 text-base sm:text-lg font-semibold text-zinc-300 group-hover:text-white transition-colors">
                {vp.label}
              </span>
              <span className="text-xs text-zinc-500 group-hover:text-red-400 transition-colors">
                {vp.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Browse Full Portfolio CTA */}
      <div className="relative z-10 mt-12">
        <button
          type="button"
          onClick={() => onSelectProfile('hero')}
          className="px-7 py-2.5 rounded-md text-sm font-medium tracking-wide uppercase border border-zinc-600 text-zinc-300 hover:text-white hover:border-white transition-colors cursor-pointer"
        >
          Enter Full Showcase
        </button>
      </div>
    </div>
  );
}
