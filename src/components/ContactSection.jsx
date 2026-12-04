import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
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
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-400 mb-2">
              05 · Let&apos;s Connect
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Open to{' '}
              <span className="bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
                internships, projects &amp; hackathons
              </span>
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
              Have an internship opportunity, a collaborative AI/ML or full-stack project, or a
              hackathon team in mind? I&apos;d love to hear from you!
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Contact Channels */}
          <Reveal className="lg:col-span-5 space-y-4" delay={80}>
            <div className="rounded-2xl p-5 bg-[#0c0c10]/90 border border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-3 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm sm:text-base font-medium text-white hover:text-red-300 transition-colors truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-red-400" />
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
              className="rounded-2xl p-5 bg-[#0c0c10]/90 border border-white/10 hover:border-red-500/45 flex items-center gap-3.5 transition-all group"
            >
              <div className="p-3 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-500/25">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  LinkedIn
                </p>
                <p className="text-sm sm:text-base font-medium text-white group-hover:text-red-300 transition-colors">
                  linkedin.com/in/ramya-k-890b64317
                </p>
              </div>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl p-5 bg-[#0c0c10]/90 border border-white/10 hover:border-red-500/45 flex items-center gap-3.5 transition-all group"
            >
              <div className="p-3 rounded-xl bg-white/10 text-zinc-200 border border-white/15">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">GitHub</p>
                <p className="text-sm sm:text-base font-medium text-white group-hover:text-red-300 transition-colors">
                  github.com/Ramya-code18
                </p>
              </div>
            </a>

            <div className="rounded-2xl p-5 bg-[#0c0c10]/70 border border-white/10 flex items-center gap-3.5">
              <div className="p-3 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Location &amp; Mode
                </p>
                <p className="text-sm text-zinc-200">
                  {profile.location} · {profile.workPreference}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Quick Message Composer */}
          <Reveal className="lg:col-span-7" delay={140}>
            <form
              onSubmit={handleSendMailto}
              className="rounded-3xl p-6 sm:p-8 bg-[#0c0c10]/90 border border-white/10 space-y-5"
            >
              <div>
                <h3 className="text-xl font-bold text-white">Send a Quick Note</h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  Composes a ready-to-send email directly in your default mail app.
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
                    placeholder="e.g., Priya / Hiring Manager"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500"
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
                    placeholder="Internship / Collaboration / Hackathon"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about your team, project, or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5 cursor-pointer"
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
