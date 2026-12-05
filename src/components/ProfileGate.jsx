import { useEffect, useState } from 'react';
import { Clapperboard, Code2, Compass, MessageCircle, Play, Sparkles, User } from 'lucide-react';
import { profile, viewerProfiles } from '../data/portfolioData';

const iconMap = {
  User,
  Code2,
  Clapperboard,
  Compass,
};

export default function ProfileGate({ onSelectProfile }) {
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [dollTilt, setDollTilt] = useState({ x: 0, y: 0 });
  const [waveBoost, setWaveBoost] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setGreetingIdx((prev) => (prev + 1) % profile.dollGreetings.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const handleDollClick = () => {
    setGreetingIdx((prev) => (prev + 1) % profile.dollGreetings.length);
    setWaveBoost(true);
    setTimeout(() => setWaveBoost(false), 600);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setDollTilt({ x: -py * 8, y: px * 8 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setDollTilt({ x: 0, y: 0 })}
      className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden"
    >
      {/* Cinematic Netflix spotlight cones & red bokeh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[44rem] h-[28rem] rounded-full bg-[#E50914]/16 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-80 h-80 rounded-full bg-[#831010]/15 blur-[130px]"
      />

      {/* Top Brand Bar */}
      <div className="relative z-10 mb-5 flex items-center gap-3">
        <span className="font-cinema text-3xl tracking-[0.1em] text-[#E50914]">
          {profile.brandTitle}
          <span className="text-white">.DEV</span>
        </span>
        <span className="px-2.5 py-0.5 rounded bg-[#E50914]/15 border border-[#E50914]/35 text-[11px] font-mono text-red-200">
          WELCOME
        </span>
      </div>

      {/* Animated Doll Mascot Showcase */}
      <div className="relative z-10 flex flex-col items-center mb-7">
        {/* Interactive Speech Bubble */}
        <div
          key={greetingIdx}
          className="mb-3 max-w-md px-4 py-2.5 rounded-2xl bg-[#141414]/95 border border-[#E50914]/45 shadow-lg shadow-black/60 flex items-center gap-2.5 animate-role-in"
        >
          <MessageCircle className="w-4 h-4 text-[#E50914] shrink-0" />
          <p className="text-xs sm:text-sm text-zinc-100 font-medium">
            {profile.dollGreetings[greetingIdx]}
          </p>
        </div>

        {/* Floating Animated Doll Avatar */}
        <button
          type="button"
          onClick={handleDollClick}
          style={{
            transform: `perspective(800px) rotateX(${dollTilt.x}deg) rotateY(${dollTilt.y}deg) ${
              waveBoost ? 'scale(1.08)' : 'scale(1)'
            }`,
          }}
          className="group relative w-44 h-44 sm:w-52 sm:h-52 cursor-pointer focus:outline-none transition-transform duration-200"
          aria-label="Ramya animated doll mascot — click for next greeting"
        >
          {/* Pulsing Red Aura */}
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#E50914] via-rose-500 to-[#831010] blur-md animate-doll-ring" />

          {/* Floating Doll Frame */}
          <div className="relative w-full h-full rounded-3xl p-[3px] bg-gradient-to-b from-[#E50914] via-red-700 to-zinc-900 animate-doll-float shadow-2xl shadow-black">
            <img
              src={profile.dollPath}
              alt="Ramya K Animated Doll"
              className="w-full h-full rounded-[21px] object-cover object-center bg-[#080808]"
            />
          </div>

          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#141414] border border-white/20 text-[10px] font-mono text-zinc-200 group-hover:border-[#E50914] group-hover:text-red-300 transition-colors whitespace-nowrap shadow">
            ✨ Tap Ramya&apos;s Doll
          </span>
        </button>
      </div>

      {/* Heading */}
      <div className="relative z-10 text-center space-y-1.5 mb-8">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Who&apos;s watching?
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400">
          Select a profile to jump right in—or stream the complete portfolio.
        </p>
      </div>

      {/* 4 Netflix-style Profile Cards */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl w-full">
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
                className={`relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-br ${vp.gradient} p-1 border-2 border-white/10 group-hover:border-white transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1 shadow-xl shadow-black/70 overflow-hidden`}
              >
                {vp.usePhoto ? (
                  <img
                    src={profile.avatarPath}
                    alt={vp.label}
                    className="w-full h-full rounded-xl object-cover object-top bg-zinc-100"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-[#111111]/80 flex items-center justify-center relative">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-[#E50914] group-hover:border-transparent transition-colors duration-300">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                  </div>
                )}
              </div>

              <span className="mt-3 text-sm sm:text-base font-bold text-zinc-300 group-hover:text-white transition-colors">
                {vp.label}
              </span>
              <span className="text-[11px] sm:text-xs text-zinc-500 group-hover:text-[#E50914] transition-colors">
                {vp.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Enter Full Showcase Button */}
      <div className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onSelectProfile('hero')}
          className="inline-flex items-center gap-2 px-7 py-2.5 rounded-md text-sm font-bold bg-white hover:bg-zinc-200 text-black shadow-lg shadow-black/50 transition-all hover:scale-[1.03] cursor-pointer"
        >
          <Play className="w-4 h-4 fill-black" />
          Enter Full Showcase
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500">
          <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
          Interactive Red &amp; Black Edition
        </span>
      </div>
    </div>
  );
}
