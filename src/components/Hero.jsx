import { useEffect, useState } from 'react';
import {
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Play,
  Terminal,
  User,
} from 'lucide-react';
import { highlights, profile } from '../data/portfolioData';

const terminalResponses = {
  whoami: [
    'Ramya K — 3rd Year B.Tech CSBS @ Ramco Institute of Technology',
    'Title: B.Tech CSBS Student | Aspiring Software Developer',
    'Focus: Full-Stack Development · Data Science · AI / ML',
  ],
  skills: [
    'Languages : Python, Java, C, SQL, JavaScript',
    'Frontend  : React.js, Tailwind CSS, HTML, CSS',
    'Backend   : Node.js, Express.js, FastAPI, PHP, JWT & RBAC',
    'Databases : PostgreSQL, SQLite, SQLAlchemy',
  ],
  projects: [
    '01. Study Sphere — AI Smart Learning Platform (React + Node + Postgres)',
    '02. BugFlow — Role-Based Bug Tracking + NLP/XGBoost (FastAPI)',
    '03. EcoEar — AI Agricultural Insect Monitoring Concept',
    '04. MilkSense — AI & Multispectral Sensing Research',
    '05. ML Data Processing & Prediction Dashboard (Streamlit)',
    '06. Real Estate Lead Generation System (Full-Stack)',
  ],
  journey: [
    '• HitaSoft — AI/ML Internship (Madurai · Offline)',
    '• Infosys Springboard — Internship 7.0 (Python Stack)',
    '• Oasis Infobyte — Web Development Internship',
    '• Codefobe — Python Bootcamp / Internship',
  ],
};

export default function Hero({ onOpenProfile }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [viewMode, setViewMode] = useState('poster'); // 'poster' | 'terminal'
  const [activeCmd, setActiveCmd] = useState('whoami');

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-[#080808]"
    >
      {/* Cinematic Netflix ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-[30rem] h-[30rem] rounded-full bg-[#E50914]/18 blur-[140px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[32rem] h-[32rem] rounded-full bg-[#831010]/20 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808] to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Netflix Billboard Info */}
          <div className="lg:col-span-7 space-y-6">
            {/* Netflix Original Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#E50914] text-white font-cinema text-sm tracking-widest shadow-md shadow-[#E50914]/30">
                R ORIGINAL
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
                Developer Showcase · Season 03
              </span>
            </div>

            {/* Large Name & Title */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.03]">
                {profile.name}
              </h1>
              <p className="text-lg sm:text-2xl font-bold text-[#E50914]">
                {profile.headline}
              </p>
              <p className="text-sm sm:text-base font-medium text-zinc-300">
                Currently featuring:{' '}
                <span key={roleIndex} className="inline-block text-white font-semibold animate-role-in">
                  {profile.roles[roleIndex]}
                </span>
              </p>
            </div>

            {/* Metadata Strip (Netflix rating/year style) */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
              <span className="text-emerald-400 font-semibold">Open to Opportunities</span>
              <span className="text-zinc-600">•</span>
              <span>3rd Year B.Tech CSBS</span>
              <span className="text-zinc-600">•</span>
              <span className="px-2 py-0.5 rounded border border-zinc-700 text-xs font-mono text-zinc-200">
                HD · FULL-STACK &amp; AI
              </span>
              <span className="text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                {profile.location}
              </span>
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              {profile.encouragingTagline} Building scalable web applications, intelligent ML
              workflows, and practical technology solutions with continuous curiosity.
            </p>

            {/* Primary Netflix CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-md font-bold text-sm sm:text-base bg-white hover:bg-zinc-200 text-black shadow-lg shadow-black/40 transition-all hover:scale-[1.02]"
              >
                <Play className="w-4 h-4 fill-black" />
                Explore Portfolio
              </a>
              <a
                href={profile.resumePath}
                download="Ramya_K_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-sm sm:text-base bg-zinc-700/75 hover:bg-zinc-600/80 text-white backdrop-blur-md border border-white/15 transition-all"
              >
                <FileDown className="w-4 h-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md font-semibold text-sm sm:text-base bg-[#E50914]/15 hover:bg-[#E50914] text-red-200 hover:text-white border border-[#E50914]/50 transition-all"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
            </div>

            {/* Social Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-zinc-300 hover:text-white hover:border-[#E50914]/60 transition-all"
              >
                <Github className="w-4 h-4 text-[#E50914]" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-zinc-300 hover:text-white hover:border-[#E50914]/60 transition-all"
              >
                <Linkedin className="w-4 h-4 text-[#E50914]" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column: Featured Talent Poster Card / Terminal Switch */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#111111]/95 border border-white/10 p-5 sm:p-6 shadow-2xl shadow-black/70 backdrop-blur-xl space-y-5">
              {/* Toggle Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex p-1 rounded-lg bg-black/60 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setViewMode('poster')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === 'poster'
                        ? 'bg-[#E50914] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    Profile Poster
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('terminal')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === 'terminal'
                        ? 'bg-[#E50914] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    ramya.py
                  </button>
                </div>

                <span className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#E50914]/15 text-red-300 border border-[#E50914]/30">
                  LIVE PROFILE
                </span>
              </div>

              {viewMode === 'poster' ? (
                <div className="space-y-4">
                  {/* Large Clickable Portrait */}
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="group relative w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-white/15 hover:border-[#E50914] transition-all cursor-pointer block focus:outline-none"
                    aria-label="Click photo to view Ramya K full profile details"
                  >
                    <img
                      src={profile.avatarPath}
                      alt="Ramya K"
                      className="w-full h-full object-cover object-top bg-zinc-100 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-left">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#E50914]">
                          Featured Lead
                        </p>
                        <p className="text-lg font-bold text-white">{profile.name}</p>
                        <p className="text-xs text-zinc-300">Ramco Institute of Technology · CSBS</p>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-white/15 backdrop-blur-md text-[11px] font-mono text-white border border-white/20">
                        Click for Details
                      </span>
                    </div>
                  </button>

                  {/* 4 Quick Stats */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {highlights.map((h) => (
                      <div
                        key={h.label}
                        className="rounded-lg p-3 bg-white/[0.03] border border-white/[0.08] hover:border-[#E50914]/45 transition-colors"
                      >
                        <p className="text-xl font-bold text-[#E50914]">{h.value}</p>
                        <p className="text-xs font-semibold text-white">{h.label}</p>
                        <p className="text-[11px] text-zinc-400">{h.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.keys(terminalResponses).map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => setActiveCmd(cmd)}
                        className={`px-2.5 py-1 rounded text-xs font-mono transition-all cursor-pointer ${
                          activeCmd === cmd
                            ? 'bg-[#E50914] text-white'
                            : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
                        }`}
                      >
                        $ {cmd}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#070707] border border-white/10 p-4 font-mono text-xs space-y-2 min-h-[260px]">
                    <div className="flex items-center gap-2 text-zinc-500 pb-2 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E50914]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/70" />
                      <span className="ml-1 text-[11px]">ramya_portfolio — python3</span>
                    </div>
                    <p className="text-red-300">
                      <span className="text-[#E50914]">ramya@csbs</span>:~$ run --{activeCmd}
                    </p>
                    <div className="space-y-1.5 pt-1 text-zinc-200 leading-relaxed">
                      {terminalResponses[activeCmd].map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
