import { useEffect, useState } from 'react';
import {
  ArrowRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';
import { highlights, profile } from '../data/portfolioData';

const terminalResponses = {
  whoami: [
    'Ramya K — 3rd Year B.Tech CSBS @ Ramco Institute of Technology',
    'Focus: Data Science · AI/ML · Full-Stack Web Development',
    'Status: Open to internships, hackathons & collaborative builds!',
  ],
  skills: [
    'Languages : Python, Java, C, SQL, JavaScript',
    'Web Stack : React.js, Node.js, Express.js, Tailwind CSS, FastAPI, PHP',
    'AI / Data : NumPy, Pandas, Matplotlib, Scikit-learn, NLP, XGBoost',
  ],
  projects: [
    '1. Study Sphere — AI-Powered Smart Learning Platform (React + Node + Postgres)',
    '2. BugFlow — Role-Based Bug Tracking + NLP/XGBoost (FastAPI + RBAC)',
    '3. EcoEar — AI Agricultural Insect Monitoring Concept',
    '4. MilkSense — AI & Multispectral Sensing Research',
    '5. ML Data Processing & Prediction Dashboard (Streamlit)',
  ],
  internships: [
    '• HitaSoft — AI/ML Internship (Madurai · Offline)',
    '• Infosys Springboard — Internship 7.0 (Python Stack · Online)',
    '• Oasis Infobyte — Web Development Internship (Online)',
    '• Codefobe — Python Bootcamp / Internship (Online)',
  ],
  contact: [
    `Email    : ${profile.email}`,
    'GitHub   : github.com/Ramya-code18',
    'LinkedIn : linkedin.com/in/ramya-k-890b64317',
  ],
};

export default function Hero({ onOpenProfile }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [cardMode, setCardMode] = useState('profile');
  const [activeCmd, setActiveCmd] = useState('whoami');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 6, y: px * 6 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Ambient crimson gradient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-red-600/20 blur-[125px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-rose-700/15 blur-[135px] animate-float-slow"
        style={{ animationDelay: '3s' }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/15 border border-red-500/30 text-red-200 text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              <span>Open to Internships, Hackathons &amp; Collaborations</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-red-400">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                {profile.name}
                <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-red-400 via-rose-300 to-red-500 bg-clip-text text-transparent animate-gradient-text">
                  <span key={roleIndex} className="inline-block animate-role-in">
                    {profile.roles[roleIndex]}
                  </span>
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              {profile.encouragingTagline} Currently a{' '}
              <span className="text-white font-semibold">3rd-year B.Tech CSBS undergraduate</span>{' '}
              building full-stack applications and exploring machine learning &amp; data science.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-red-400" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-rose-400" />
                {profile.workPreference}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm sm:text-base bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg shadow-red-900/35 transition-all hover:-translate-y-0.5"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={profile.resumePath}
                download="Ramya_K_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm sm:text-base bg-white/5 hover:bg-white/10 text-zinc-100 border border-white/15 hover:border-red-500/45 transition-all hover:-translate-y-0.5"
              >
                <FileDown className="w-4 h-4 text-red-400" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm sm:text-base text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Quick Socials */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-zinc-300 hover:text-white hover:border-red-500/45 transition-all"
              >
                <Github className="w-4 h-4 text-red-400" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-zinc-300 hover:text-white hover:border-red-500/45 transition-all"
              >
                <Linkedin className="w-4 h-4 text-rose-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-zinc-300 hover:text-white hover:border-red-500/45 transition-all"
              >
                <Mail className="w-4 h-4 text-red-300" />
                Email
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Portrait + Terminal Card */}
          <div className="lg:col-span-5 perspective-1000">
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              className="relative rounded-3xl p-6 sm:p-7 bg-[#0c0c10]/92 border border-white/12 shadow-2xl shadow-red-950/35 backdrop-blur-xl transition-transform duration-200 ease-out"
            >
              {/* Mode Switcher Header */}
              <div className="flex items-center justify-between gap-2 pb-5 border-b border-white/10">
                <div className="inline-flex p-1 rounded-xl bg-white/[0.04] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setCardMode('profile')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      cardMode === 'profile'
                        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    Profile Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardMode('terminal')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      cardMode === 'terminal'
                        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    ramya.py
                  </button>
                </div>

                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-red-500/15 text-red-300 border border-red-500/30">
                  3rd Yr CSBS
                </span>
              </div>

              {cardMode === 'profile' ? (
                <div className="pt-5 space-y-5">
                  {/* Large Clickable Portrait & Identity */}
                  <div className="flex flex-col items-center text-center space-y-3">
                    <button
                      type="button"
                      onClick={onOpenProfile}
                      className="group relative w-40 h-40 sm:w-48 sm:h-48 cursor-pointer focus:outline-none"
                      aria-label="Click to view Ramya K full profile details"
                    >
                      <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-red-600 via-rose-500 to-red-800 opacity-90 blur-[3px] group-hover:blur-[6px] transition-all animate-spin-slow" />
                      <div className="relative w-full h-full rounded-full p-[4px] bg-[#0c0c10] group-hover:scale-[1.03] transition-transform duration-300">
                        <img
                          src={profile.avatarPath}
                          alt="Ramya K portrait"
                          className="w-full h-full rounded-full object-cover object-top bg-zinc-100"
                        />
                      </div>
                      <span
                        title="Open to opportunities"
                        className="absolute bottom-2.5 right-2.5 w-5 h-5 rounded-full bg-red-500 border-[3px] border-[#0c0c10]"
                      />
                    </button>

                    <div className="space-y-1">
                      <h2 className="text-xl sm:text-2xl font-bold text-white">{profile.name}</h2>
                      <p className="text-sm text-red-300 font-medium">
                        Ramco Institute of Technology · Data Science, AI/ML &amp; Full-Stack
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={onOpenProfile}
                          className="text-xs font-mono text-rose-300 hover:text-rose-200 underline underline-offset-4 cursor-pointer"
                        >
                          Click photo for full details
                        </button>
                        <span className="text-zinc-600">•</span>
                        <button
                          type="button"
                          onClick={() => setCardMode('terminal')}
                          className="text-xs font-mono text-red-400 hover:text-red-300 underline underline-offset-4 cursor-pointer"
                        >
                          Try terminal →
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl p-3.5 bg-white/[0.03] border border-white/[0.08] hover:border-red-500/40 transition-colors"
                      >
                        <p className="text-xl sm:text-2xl font-display font-bold bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
                          {item.value}
                        </p>
                        <p className="text-xs font-medium text-zinc-200 mt-0.5">{item.label}</p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="pt-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.keys(terminalResponses).map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => setActiveCmd(cmd)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                          activeCmd === cmd
                            ? 'bg-red-600/25 text-red-200 border border-red-500/45'
                            : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
                        }`}
                      >
                        $ {cmd}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#050507] border border-white/10 p-4 font-mono text-xs space-y-2 min-h-[210px]">
                    <div className="flex items-center gap-2 text-zinc-500 pb-2 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/70" />
                      <span className="ml-1 text-[11px]">ramya_portfolio — python3</span>
                    </div>
                    <p className="text-rose-300">
                      <span className="text-red-500">ramya@csbs</span>:~$ run --{activeCmd}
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
