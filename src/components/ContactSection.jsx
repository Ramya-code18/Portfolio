import { useState } from 'react';
import {
  Check,
  Copy,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSendMailto = (e) => {
    e.preventDefault();
    const finalSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const finalBody = encodeURIComponent(
      `${message.trim() || 'Hi Ramya, I checked out your portfolio and would love to connect!'}\n\nBest,\n${
        senderName.trim() || ''
      }`
    );
    window.location.href = `mailto:${profile.email}?subject=${finalSubject}&body=${finalBody}`;
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#080808] border-t border-white/5 relative overflow-hidden"
    >
      {/* Cinematic red finale backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[40rem] h-72 rounded-full bg-[#E50914]/15 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block px-3 py-1 rounded bg-[#E50914] text-white font-mono text-xs font-semibold">
              SEASON FINALE · NEXT EPISODE
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Thanks for Watching. Let&apos;s Build Together.
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {profile.availability} Reach out for internships, software projects, or hackathon
              collaborations!
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Direct Channels & Resume */}
          <Reveal className="lg:col-span-5 space-y-4" delay={60}>
            <div className="rounded-xl p-5 bg-[#121212] border border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-3 rounded-lg bg-[#E50914]/15 text-[#E50914] border border-[#E50914]/30 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm sm:text-base font-semibold text-white hover:text-red-300 transition-colors truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl p-5 bg-[#121212] border border-white/10 hover:border-[#E50914]/60 flex items-center gap-3.5 transition-all group"
            >
              <div className="p-3 rounded-lg bg-white/5 text-[#E50914] border border-white/10">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  LinkedIn
                </p>
                <p className="text-sm sm:text-base font-semibold text-white group-hover:text-red-300">
                  linkedin.com/in/ramya-k-890b64317
                </p>
              </div>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl p-5 bg-[#121212] border border-white/10 hover:border-[#E50914]/60 flex items-center gap-3.5 transition-all group"
            >
              <div className="p-3 rounded-lg bg-white/5 text-[#E50914] border border-white/10">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">GitHub</p>
                <p className="text-sm sm:text-base font-semibold text-white group-hover:text-red-300">
                  github.com/Ramya-code18
                </p>
              </div>
            </a>

            <div className="rounded-xl p-5 bg-[#121212] border border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">Phone</p>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-red-300 transition-colors"
                >
                  {profile.phone}
                </a>
              </div>
              <span className="text-xs font-mono text-zinc-400">{profile.location}</span>
            </div>

            {profile.instagram && (
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl p-5 bg-[#121212] border border-white/10 hover:border-[#E50914]/60 flex items-center gap-3.5 transition-all group"
              >
                <div className="p-3 rounded-lg bg-white/5 text-[#E50914] border border-white/10">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Instagram
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white group-hover:text-red-300">
                    Connect on Instagram
                  </p>
                </div>
              </a>
            )}

            <a
              href={profile.resumePath}
              download="Ramya_K_Resume.pdf"
              className="w-full rounded-xl p-4 bg-[#E50914] hover:bg-[#f40612] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-[#E50914]/25 transition-all"
            >
              <FileDown className="w-5 h-5" />
              Download Resume (PDF)
            </a>
          </Reveal>

          {/* Right: Quick Message Composer */}
          <Reveal className="lg:col-span-7" delay={120}>
            <form
              onSubmit={handleSendMailto}
              className="rounded-2xl p-6 sm:p-8 bg-[#121212] border border-white/10 space-y-5 h-full"
            >
              <div>
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  Composes a prefilled email directly in your mail client.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Hiring Manager / Teammate"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#080808] border border-white/10 focus:border-[#E50914] focus:outline-none text-sm text-white placeholder:text-zinc-500"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship / Software Role / Project"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#080808] border border-white/10 focus:border-[#E50914] focus:outline-none text-sm text-white placeholder:text-zinc-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about your team, opportunity, or project..."
                  className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/10 focus:border-[#E50914] focus:outline-none text-sm text-white placeholder:text-zinc-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-sm bg-white hover:bg-zinc-200 text-black transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Open in Email App
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
