import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  Play,
} from 'lucide-react';
import { additionalProjects, featuredProjects } from '../data/portfolioData';
import Reveal from './Reveal';

const filterTabs = [
  { id: 'all', label: 'All Originals' },
  { id: 'fullstack', label: 'Full-Stack & Backend' },
  { id: 'ai', label: 'AI / ML & Research' },
];

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'fullstack') {
    return project.id === 'study-sphere' || project.id === 'bugflow' || project.id === 'real-estate-leads';
  }
  if (filterId === 'ai') {
    return (
      project.id === 'bugflow' ||
      project.id === 'ecoear' ||
      project.id === 'milksense' ||
      project.id === 'ml-dashboard'
    );
  }
  return true;
}

function NetflixProjectCard({ project, onOpenDetails }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpenDetails(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDetails(project);
        }
      }}
      className="group relative flex-none w-[82vw] sm:w-[370px] lg:w-[410px] snap-start rounded-xl overflow-hidden bg-[#141414] border border-white/10 hover:border-[#E50914] transition-all duration-300 hover:scale-[1.03] hover:z-20 shadow-xl shadow-black/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
    >
      {/* Thumbnail */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#080808]">
        <img
          src={project.imagePath}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-black/30 to-transparent" />

        {/* Top Netflix Episode Tag */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-red-300 border border-white/10">
            {project.episodeTag}
          </span>
          <span className="px-2.5 py-0.5 rounded bg-[#E50914]/90 text-[10px] font-semibold text-white">
            {project.status}
          </span>
        </div>

        {/* Hover Reveal Details Overlay */}
        <div className="absolute inset-0 bg-black/82 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#E50914]">
              {project.category}
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Click for Sandbox</span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-200 line-clamp-3 leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-zinc-100"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-zinc-400">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#E50914] transition-colors truncate">
            {project.title}
          </h3>
          <p className="text-xs text-zinc-400 truncate mt-0.5">{project.subtitle}</p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails(project);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-colors cursor-pointer"
            >
              <Play className="w-3 h-3 fill-black" />
              Details
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-zinc-100 text-xs font-medium transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#E50914]/20 hover:bg-[#E50914] text-red-200 hover:text-white text-xs font-medium transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live
              </a>
            )}
          </div>

          <span
            className="p-1.5 rounded-full bg-white/5 text-zinc-400 group-hover:text-white"
            title="Interactive Preview & Info"
          >
            <Info className="w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

function CarouselRow({ title, subtitle, projects, onOpenDetails }) {
  const trackRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!trackRef.current) return;
    const distance = Math.min(trackRef.current.clientWidth * 0.8, 440);
    trackRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-4 relative">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">{title}</h3>
          <p className="text-xs sm:text-sm text-zinc-400">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            className="p-2 rounded-full bg-white/5 hover:bg-[#E50914] border border-white/10 text-zinc-200 hover:text-white transition-colors cursor-pointer"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            className="p-2 rounded-full bg-white/5 hover:bg-[#E50914] border border-white/10 text-zinc-200 hover:text-white transition-colors cursor-pointer"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory py-3 px-1"
      >
        {projects.map((project) => (
          <NetflixProjectCard
            key={project.id}
            project={project}
            onOpenDetails={onOpenDetails}
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const filteredFeatured = featuredProjects.filter((p) => matchesFilter(p, activeFilter));
  const filteredAdditional = additionalProjects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <section id="projects" className="py-20 sm:py-24 bg-[#080808] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="px-2 py-0.5 rounded bg-[#E50914] text-white font-mono text-[11px] font-semibold">
                  STREAMING NOW
                </span>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                  02 · My Projects
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured Originals &amp; Applied Builds
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                Hover over any card to preview details, or click to launch its full breakdown and
                interactive sandbox.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-[#E50914] text-white'
                      : 'bg-white/5 text-zinc-300 hover:text-white border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {filteredFeatured.length > 0 && (
          <Reveal delay={60}>
            <CarouselRow
              title="Trending Now · Flagship Projects"
              subtitle="Study Sphere, BugFlow, EcoEar, and MilkSense"
              projects={filteredFeatured}
              onOpenDetails={onSelectProject}
            />
          </Reveal>
        )}

        {filteredAdditional.length > 0 && (
          <Reveal delay={120}>
            <CarouselRow
              title="More Originals · Data Science & Full-Stack"
              subtitle="ML Data Processing & Prediction Dashboard and Real Estate Lead Generation System"
              projects={filteredAdditional}
              onOpenDetails={onSelectProject}
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}
