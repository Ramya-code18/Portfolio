import { useState } from 'react';
import { Award, Briefcase, GraduationCap, ShieldCheck, Trophy } from 'lucide-react';
import {
  certifications,
  education,
  hackathonHighlights,
  internships,
} from '../data/portfolioData';
import Reveal from './Reveal';

const certFilters = [
  { id: 'all', label: 'All (5)' },
  { id: 'security', label: 'Security & Networks' },
  { id: 'python', label: 'Python & AI' },
];

export default function ExperienceSection() {
  const [certTab, setCertTab] = useState('all');
  const [activeInternIdx, setActiveInternIdx] = useState(0);

  const visibleCerts = certifications.filter((c) => {
    if (certTab === 'all') return true;
    if (certTab === 'security') return c.issuer === 'Infosys Springboard';
    return c.issuer === 'Codefobe';
  });

  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-400 mb-2">
              03 · Experience &amp; Education
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Growing through{' '}
              <span className="bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
                internships, training &amp; research
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Internships Interactive Cards */}
          <Reveal className="lg:col-span-7 space-y-5" delay={80}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Internships &amp; Technical Training</h3>
              </div>
              <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline">
                Click to highlight
              </span>
            </div>

            <div className="space-y-4">
              {internships.map((item, idx) => {
                const active = activeInternIdx === idx;
                return (
                  <button
                    key={item.organization + item.role}
                    type="button"
                    onClick={() => setActiveInternIdx(idx)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-br from-red-950/45 via-[#0c0c10] to-zinc-950 border-red-500/50 shadow-lg shadow-red-950/35'
                        : 'bg-[#0c0c10]/90 border-white/10 hover:border-red-500/35'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-white">
                          {item.organization}
                        </h4>
                        <p className="text-sm font-medium text-red-300">{item.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-red-500/15 text-red-200 border border-red-500/25">
                          {item.mode}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/5 text-zinc-300 border border-white/10">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-zinc-300 mt-3 leading-relaxed">{item.highlight}</p>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Education, Hackathons & Certifications */}
          <Reveal className="lg:col-span-5 space-y-6" delay={160}>
            {/* Education Card */}
            <div className="rounded-3xl p-6 bg-gradient-to-br from-red-950/40 via-[#0c0c10]/95 to-zinc-950 border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-red-300">
                    Education
                  </p>
                  <h3 className="text-lg font-bold text-white">{education.institution}</h3>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-zinc-100">{education.degree}</p>
                <p className="text-sm text-red-300">{education.department}</p>
                <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-mono bg-red-500/15 text-red-200 border border-red-500/30">
                  {education.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                {education.focus.map((f) => (
                  <span
                    key={f}
                    className="px-2.5 py-1 rounded-lg text-[11px] bg-white/5 text-zinc-300 border border-white/10"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Hackathons & Research */}
            <div className="rounded-3xl p-6 bg-[#0c0c10]/90 border border-white/10 space-y-4">
              <div className="flex items-center gap-2.5">
                <Trophy className="w-5 h-5 text-red-400" />
                <h3 className="text-lg font-bold text-white">Hackathons &amp; Academic Projects</h3>
              </div>
              <div className="space-y-3">
                {hackathonHighlights.map((h) => (
                  <div
                    key={h.name}
                    className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{h.name}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{h.description}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-red-500/15 text-red-200 border border-red-500/25 shrink-0">
                      {h.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Filterable Certifications */}
            <div className="rounded-3xl p-6 bg-[#0c0c10]/90 border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-red-400" />
                  <h3 className="text-lg font-bold text-white">Certifications</h3>
                </div>
                <div className="flex gap-1">
                  {certFilters.map((cf) => (
                    <button
                      key={cf.id}
                      type="button"
                      onClick={() => setCertTab(cf.id)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                        certTab === cf.id
                          ? 'bg-red-600/25 text-red-200 border border-red-500/40'
                          : 'bg-white/5 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {cf.label}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="space-y-2.5">
                {visibleCerts.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-start gap-2.5 text-sm text-zinc-300 animate-role-in"
                  >
                    <ShieldCheck className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-zinc-100 font-medium">{cert.title}</span>
                      <span className="block text-xs text-zinc-400">
                        {cert.issuer} · {cert.area}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
