import { useEffect } from 'react';
import {
  Award,
  Briefcase,
  FileDown,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import {
  certifications,
  education,
  internships,
  profile,
} from '../data/portfolioData';

export default function ProfileModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c0c10] border border-red-500/30 p-6 sm:p-8 shadow-2xl shadow-red-950/60 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Close profile details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Portrait + Identity */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pr-6">
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-red-600 via-rose-500 to-red-800 opacity-85 blur-[2px]" />
            <div className="relative w-full h-full rounded-3xl p-[3px] bg-[#0c0c10]">
              <img
                src={profile.avatarPath}
                alt={profile.name}
                className="w-full h-full rounded-[20px] object-cover object-top bg-zinc-100"
              />
            </div>
          </div>

          <div className="text-center sm:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-xs text-red-200">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              Open to Opportunities
            </div>
            <h3 id="profile-modal-title" className="text-3xl font-bold text-white">
              {profile.name}
            </h3>
            <p className="text-base text-red-300 font-medium">{profile.headline}</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-red-400" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-rose-400" />
                {profile.workPreference}
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="rounded-2xl p-4 sm:p-5 bg-white/[0.03] border border-white/10 space-y-2">
          <p className="text-sm uppercase tracking-wider text-red-300 font-semibold">
            About Ramya
          </p>
          <p className="text-base text-zinc-200 leading-relaxed">{profile.bio}</p>
        </div>

        {/* Education & Experience Summary */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/10 space-y-2">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-red-300">
              <GraduationCap className="w-4 h-4" />
              Education
            </p>
            <p className="text-base font-bold text-white">{education.institution}</p>
            <p className="text-sm text-zinc-300">
              {education.degree} in {education.department}
            </p>
            <p className="text-xs text-rose-300">
              {education.status} · CGPA: {education.cgpa}
            </p>
          </div>

          <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/10 space-y-2">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-rose-300">
              <Briefcase className="w-4 h-4" />
              Internships &amp; Training ({internships.length})
            </p>
            <ul className="space-y-1 text-sm text-zinc-300">
              {internships.map((i) => (
                <li key={i.organization}>
                  <strong className="text-white">{i.organization}</strong> — {i.tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications Snapshot */}
        <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/10 space-y-2">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-red-300">
            <Award className="w-4 h-4" />
            Verified Certifications ({certifications.length})
          </p>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {certifications.map((c) => c.title).join(' · ')}
          </p>
        </div>

        {/* Contact & Resume Actions */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-3">
          <a
            href={profile.resumePath}
            download="Ramya_K_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-md shadow-red-900/35"
          >
            <FileDown className="w-4 h-4" />
            Download Resume
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 text-zinc-200 border border-white/10"
          >
            <Mail className="w-4 h-4 text-red-300" />
            Email Me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 text-zinc-200 border border-white/10"
          >
            <Github className="w-4 h-4 text-rose-300" />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 text-zinc-200 border border-white/10"
          >
            <Linkedin className="w-4 h-4 text-red-300" />
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
