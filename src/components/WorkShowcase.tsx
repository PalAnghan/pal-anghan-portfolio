import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Github,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  ADDITIONAL_REPOS,
  CONTACT_LINKS,
  FEATURED_PROJECTS,
  FeaturedProject,
  GITHUB_SUMMARY,
} from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { CountUpText } from './CountUpText';
import { HairlineRule } from './HairlineRule';
import { TiltCard } from './TiltCard';

const PARALLAX_SPEEDS: [number, number][] = [
  [24, -22],
  [42, -38],
  [18, -16],
];

const CODE_KEYWORDS = new Set([
  'DIVIDE',
  'CALCULATE',
  'COUNTROWS',
  'AVERAGEX',
  'VALUES',
  'AVERAGE',
  'ABS',
  'SUM',
  'SELECT',
  'DISTINCT',
  'COUNT',
  'AS',
  'DENSE_RANK',
  'OVER',
  'ORDER',
  'BY',
  'DESC',
  'CASE',
  'WHEN',
  'THEN',
  'ELSE',
  'END',
  'FROM',
  'JOIN',
  'ON',
  'WHERE',
  'GROUP',
]);

function renderHighlightedCode(code: string) {
  return code.split(/(\b[A-Za-z_]+\b)/g).map((token, idx) =>
    CODE_KEYWORDS.has(token) ? (
      <span key={idx} className="theme-sync text-[var(--accent)] font-medium">
        {token}
      </span>
    ) : (
      <span key={idx}>{token}</span>
    )
  );
}

interface ChoreographedCardProps {
  project: FeaturedProject;
  index: number;
  onSelect: (project: FeaturedProject) => void;
}

function ChoreographedProjectCard({ project, index, onSelect }: ChoreographedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isMobileOrTouch, prefersReducedMotion } = useMotionConfig();
  const disable3DScroll = isMobileOrTouch || prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const [yStart, yEnd] = PARALLAX_SPEEDS[index] ?? [20, -20];
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isMobileOrTouch ? [10, -10] : [yStart, yEnd]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.38, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.94, 1, 0.99]
  );
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.38, 1],
    disable3DScroll ? [0, 0, 0] : [7, 0, -2]
  );

  return (
    <div
      ref={cardRef}
      style={disable3DScroll ? undefined : { perspective: 1200 }}
      className={`relative ${index === 1 ? 'lg:pl-10' : index === 2 ? 'lg:pr-10' : ''}`}
    >
      <motion.div
        style={{
          y,
          scale,
          rotateX,
          transformStyle: disable3DScroll ? undefined : 'preserve-3d',
        }}
      >
        <TiltCard
          onClick={() => onSelect(project)}
          className="p-6 sm:p-10 lg:p-12 rounded-2xl bg-[#111215]/85"
          tiltMaxDeg={3.5}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B8D98]">
                  <span className="theme-sync text-[var(--accent)]">{project.index}</span>
                  <span>/</span>
                  <span>{project.stackLabel}</span>
                </div>

                {/* Always-visible Direct GitHub Repo Link */}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="theme-sync inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-white/[0.12] bg-[#09090B]/70 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#F4F4F5] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="w-3 h-3" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-[#F4F4F5]">
                {project.title}
              </h3>

              <p className="text-sm sm:text-base font-medium text-[#F4F4F5]/90">
                {project.headlineMetric}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#8B8D98] max-w-2xl">
                {project.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-label text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded border border-white/[0.08] bg-[#09090B]/70 text-[#F4F4F5]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Telemetry Grid with Animated Count-Up Numbers */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 sm:gap-6">
              <div className="grid grid-cols-2 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3.5 sm:p-4 rounded-xl border border-white/[0.08] bg-[#09090B]/75"
                  >
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B8D98]">
                      {metric.label}
                    </div>
                    <div className="theme-sync mt-1.5 font-display font-semibold text-sm sm:text-base text-[var(--accent)]">
                      <CountUpText value={metric.value} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] font-mono-label text-xs uppercase tracking-[0.14em] text-[#8B8D98]">
                <span>Impact &amp; Code Proof</span>
                <span className="inline-flex items-center gap-1.5 text-[#F4F4F5]">
                  <span>Inspect</span>
                  <ArrowUpRight className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
                </span>
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </div>
  );
}

interface WorkShowcaseProps {
  onModalOpenChange?: (isOpen: boolean) => void;
}

export function WorkShowcase({ onModalOpenChange }: WorkShowcaseProps) {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [imgHidden, setImgHidden] = useState(false);
  const [codeExpanded, setCodeExpanded] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setImgHidden(false);
    setCodeExpanded(true);
    setCopiedCode(false);
  }, [selectedProject]);

  useEffect(() => {
    const isOpen = selectedProject !== null;
    onModalOpenChange?.(isOpen);

    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSelectedProject(null);
      };
      window.addEventListener('keydown', onKeyDown);

      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    return undefined;
  }, [selectedProject, onModalOpenChange]);

  const handleCopySnippet = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const modalNode = (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[999] bg-[#09090B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="featured-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#111215] text-[#F4F4F5] border border-white/[0.12] p-6 sm:p-10 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
              <div>
                <div className="theme-sync font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                  {selectedProject.index} / {selectedProject.stackLabel}
                </div>
                <h3
                  id="featured-modal-title"
                  className="mt-2 font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="theme-sync p-2 rounded-lg border border-white/[0.08] hover:border-[var(--accent)]/50 cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Ready Dashboard Image Preview Slot (gracefully hidden if PNG not present) */}
            {selectedProject.previewImage && !imgHidden && (
              <div className="mt-6 aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]">
                <img
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} dashboard preview`}
                  onError={() => setImgHidden(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="mt-6 text-lg font-medium text-[#F4F4F5]">
              {selectedProject.headlineMetric}
            </div>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#8B8D98]">
              {selectedProject.summary}
            </p>

            {/* Business Recommendation / Impact Callout Box */}
            <div className="theme-sync mt-6 rounded-xl border border-[var(--accent)]/35 bg-[#09090B]/90 p-4 sm:p-5">
              <div className="theme-sync inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>BUSINESS RECOMMENDATION / IMPACT</span>
              </div>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F4F4F5]/90">
                {selectedProject.businessImpact}
              </p>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedProject.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-4 rounded-xl border border-white/[0.08] bg-[#09090B]"
                >
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B8D98]">
                    {m.label}
                  </div>
                  <div className="theme-sync mt-1 font-display font-semibold text-sm sm:text-base text-[var(--accent)]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Collapsible SQL / DAX Preview Block */}
            <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#09090B] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setCodeExpanded((prev) => !prev)}
                  className="theme-sync inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#F4F4F5] hover:text-[var(--accent)] cursor-pointer"
                >
                  <Code2 className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>
                    {selectedProject.codeLanguage} PREVIEW · {selectedProject.codeTitle}
                  </span>
                  {codeExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[#8B8D98]" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[#8B8D98]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopySnippet(selectedProject.codeSnippet)}
                  className="theme-sync inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-white/[0.1] hover:border-[var(--accent)]/60 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#F4F4F5] hover:text-[var(--accent)] cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="theme-sync w-3 h-3 text-[var(--accent)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Snippet</span>
                    </>
                  )}
                </button>
              </div>

              {codeExpanded && (
                <pre className="p-4 sm:p-5 font-mono-label text-xs leading-relaxed text-[#F4F4F5]/90 overflow-x-auto">
                  <code>{renderHighlightedCode(selectedProject.codeSnippet)}</code>
                </pre>
              )}
            </div>

            {/* Architecture & Execution Notes */}
            <div className="mt-6 space-y-3">
              <div className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B8D98]">
                ARCHITECTURE &amp; EXECUTION
              </div>
              <ul className="space-y-2.5">
                {selectedProject.architectureNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#F4F4F5]/85"
                  >
                    <span className="theme-sync mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-label text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded border border-white/[0.08] bg-[#09090B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-sync inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 bg-[var(--accent)] text-[#09090B] hover:brightness-110 transition-[filter] font-mono-label text-xs uppercase tracking-[0.12em] shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section
      id="work"
      className="relative z-10 bg-transparent text-[#F4F4F5] py-20 sm:py-32 lg:py-36 px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Section Header */}
        <div className="pb-10 mb-14 sm:mb-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#8B8D98] mb-4">
                <span
                  className="theme-sync w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>03 / SELECTED WORK</span>
              </div>
              <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.75rem)] tracking-[-0.04em] leading-[1.02]">
                Built from messy rows &amp; real schemas.
              </h2>
            </div>
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B8D98] lg:text-right lg:whitespace-nowrap shrink-0">
              3 FEATURED BUILDS · CLICK TO INSPECT
            </p>
          </div>
          <HairlineRule />
        </div>

        {/* 3 Scroll-Choreographed Featured Project Cards */}
        <div className="space-y-8 sm:space-y-12">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ChoreographedProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        {/* Crisp Link Strip for Remaining GitHub Repos & Full Profile CTA */}
        <div className="mt-20 sm:mt-24 pt-12">
          <HairlineRule className="mb-10" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B8D98]">
              MORE OPEN-SOURCE REPOSITORIES · {GITHUB_SUMMARY.handle} ({GITHUB_SUMMARY.contributions})
            </div>
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-sync self-start sm:self-auto inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/[0.12] hover:border-[var(--accent)]/60 font-mono-label text-xs uppercase tracking-[0.14em] text-[#F4F4F5] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
            >
              <Github className="w-3.5 h-3.5 shrink-0" />
              <span>View all 40 repos on GitHub</span>
              <ArrowUpRight className="theme-sync w-3.5 h-3.5 shrink-0 text-[var(--accent)]" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ADDITIONAL_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-sync group p-6 rounded-2xl border border-white/[0.08] bg-[#111215]/85 backdrop-blur-sm hover:border-[var(--accent)]/40 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#8B8D98]">
                      {repo.stack}
                    </span>
                    <span className="theme-sync inline-flex items-center gap-1 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#F4F4F5] group-hover:text-[var(--accent)] shrink-0">
                      <Github className="w-3 h-3" />
                      <span>GitHub</span>
                      <ArrowUpRight className="theme-sync w-3 h-3 text-[var(--accent)]" />
                    </span>
                  </div>
                  <h4 className="mt-3 font-display font-semibold text-base sm:text-lg text-[#F4F4F5] break-words">
                    {repo.name}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#8B8D98]">
                  {repo.highlight}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Portal-mounted Project Detail Modal above all stacking contexts */}
      {typeof document !== 'undefined' ? createPortal(modalNode, document.body) : null}
    </section>
  );
}
