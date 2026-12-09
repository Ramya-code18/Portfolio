import { useState } from 'react';
import { Award, GraduationCap, ShieldCheck, Trophy } from 'lucide-react';
import { certifications, education, hackathonHighlights } from '../data/portfolioData';
import Reveal from './Reveal';

const certFilters = [
  { id: 'all', label: 'All (5)' },
  { id: 'security', label: 'Security & Networks' },
  { id: 'python', label: 'Python & AI' },
];

export default function EducationSection() {
  const [certTab, setCertTab] = useState('all');

  const visibleCerts = certifications.filter((c) => {
    if (certTab === 'all') return true;
    if (certTab === 'security') return c.issuer === 'Infosys Springboard';
    return c.issuer === 'Codefobe';
  });

  return (
    <section id="education" className="py-20 sm:py-24 bg-[#080808] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2 py-0.5 rounded bg-[#E50914] text-white font-mono text-[11px] font-semibold">
                TIMELINE
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                04 · Education &amp; Certifications
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Academic Timeline, Certifications &amp; Achievements
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Timeline: Education & Hackathons */}
          <Reveal className="lg:col-span-6 space-y-6" delay={60}>
            <div className="relative pl-6 border-l-2 border-[#E50914]/45 space-y-8">
              {/* Timeline Node 1: University */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#E50914] ring-4 ring-[#080808]" />
                <div className="rounded-2xl p-6 bg-[#121212] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E50914]">
                      <GraduationCap className="w-4 h-4" />
                      B.Tech Degree · {education.status}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">{education.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{education.institution}</h3>
                  <p className="text-sm text-zinc-300">
                    {education.degree} in {education.department}
                  </p>
                  <p className="text-xs font-mono text-red-300">CGPA: {education.cgpa}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {education.focus.map((f) => (
                      <span
                        key={f}
                        className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-zinc-300"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline Node 2: Hackathons & Research Achievements */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-rose-400 ring-4 ring-[#080808]" />
                <div className="rounded-2xl p-6 bg-[#121212] border border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-red-300">
                    <Trophy className="w-4 h-4 text-[#E50914]" />
                    Hackathons &amp; Academic Research Initiatives
                  </div>
                  <div className="space-y-3">
                    {hackathonHighlights.map((h) => (
                      <div
                        key={h.name}
                        className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-bold text-white">{h.name}</p>
                          <p className="text-xs text-zinc-400 mt-0.5">{h.description}</p>
                        </div>
                        <span className="px-2.5 py-0.5 rounded bg-[#E50914]/20 text-red-200 border border-[#E50914]/35 text-[10px] font-mono shrink-0">
                          {h.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Verified Certifications & Workshops */}
          <Reveal className="lg:col-span-6" delay={140}>
            <div className="rounded-2xl p-6 sm:p-7 bg-[#121212] border border-white/10 space-y-5 h-full">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#E50914]" />
                  <h3 className="text-xl font-bold text-white">
                    Certifications &amp; Workshops
                  </h3>
                </div>

                <div className="flex gap-1.5">
                  {certFilters.map((cf) => (
                    <button
                      key={cf.id}
                      type="button"
                      onClick={() => setCertTab(cf.id)}
                      className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                        certTab === cf.id
                          ? 'bg-[#E50914] text-white'
                          : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
                      }`}
                    >
                      {cf.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {visibleCerts.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-[#E50914]/45 transition-colors flex items-start gap-3 animate-role-in"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm sm:text-base font-bold text-white">{cert.title}</p>
                        <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-zinc-400 border border-white/10">
                          {cert.kind}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">
                        {cert.issuer} · {cert.area}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

