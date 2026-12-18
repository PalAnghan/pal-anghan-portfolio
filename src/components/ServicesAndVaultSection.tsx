import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CERTIFICATIONS,
  CertCategory,
  CONTACT_LINKS,
  EXPERIENCE_ROWS,
  ServiceCategory,
  SERVICES,
} from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { HairlineRule } from './HairlineRule';
import { TiltCard } from './TiltCard';

const SERVICE_CATEGORIES: ServiceCategory[] = ['All', 'Data & BI', 'Full-Stack Web'];
const CERT_FILTERS: CertCategory[] = ['All', 'Data & AI', 'Engineering', 'Competitions'];

interface ServicesAndVaultSectionProps {
  onOpenContact: () => void;
}

export function ServicesAndVaultSection({ onOpenContact }: ServicesAndVaultSectionProps) {
  const [serviceFilter, setServiceFilter] = useState<ServiceCategory>('All');
  const [certFilter, setCertFilter] = useState<CertCategory>('All');
  const { isMobileOrTouch, prefersReducedMotion } = useMotionConfig();
  const disable3D = isMobileOrTouch || prefersReducedMotion;

  const visibleServices =
    serviceFilter === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === serviceFilter);

  const visibleCerts =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certFilter);

  return (
    <>
      {/* 05 / Services Grid (Data & BI + Full-Stack Web) */}
      <section
        id="services"
        className="relative z-10 bg-transparent text-[#F4F4F5] py-20 sm:py-32 px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="pb-10 mb-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#8B8D98] mb-4">
                  <span
                    className="theme-sync w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>05 / SERVICES · DATA &amp; FULL-STACK</span>
                </div>
                <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.75rem)] tracking-[-0.04em] leading-[1.02]">
                  Analytics depth meets full-stack execution.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#8B8D98] max-w-2xl">
                  Prioritizing <span className="text-[#F4F4F5]">full-time Data Analyst &amp; BI roles</span> first—also open to selective freelance Data &amp; Full-Stack engagements.
                </p>
              </div>

              <a
                href={CONTACT_LINKS.linkedinServices}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-sync self-start lg:self-end inline-flex items-center gap-2 rounded-full px-5 py-2.5 border border-white/[0.12] hover:border-[var(--accent)]/60 font-mono-label text-xs uppercase tracking-[0.14em] text-[#F4F4F5] active:scale-[0.97] transition-transform whitespace-nowrap shrink-0"
              >
                <span>All Services on LinkedIn</span>
                <ArrowUpRight className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
              </a>
            </div>
            <HairlineRule />

            {/* Service Category Filter Pills */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter services by specialty"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const active = serviceFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setServiceFilter(category)}
                      className={`theme-sync px-4 py-1.5 rounded-full font-mono-label text-[11px] uppercase tracking-[0.14em] border active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[#09090B] font-semibold'
                          : 'border-white/[0.08] text-[#8B8D98] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B8D98]">
                SHOWING {visibleServices.length} OF {SERVICES.length} SERVICES
              </span>
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"
            style={disable3D ? undefined : { perspective: 1200 }}
          >
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service, idx) => (
                <motion.div
                  layout={!prefersReducedMotion}
                  key={service.number}
                  initial={
                    prefersReducedMotion
                      ? false
                      : disable3D
                      ? { opacity: 0, y: 18 }
                      : { opacity: 0, y: 28, rotateX: 11, rotateY: -4 }
                  }
                  whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.94, rotateX: -6 }
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={disable3D ? undefined : { transformStyle: 'preserve-3d' }}
                  className="h-full"
                >
                  <TiltCard
                    className="p-6 rounded-2xl bg-[#111215]/85 flex flex-col justify-between min-h-[320px]"
                    tiltMaxDeg={5}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="theme-sync font-mono-label text-xs tracking-[0.18em] text-[var(--accent)]">
                          {service.number}
                        </span>
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full border border-white/[0.08] bg-[#09090B]/70 text-[#8B8D98] whitespace-nowrap">
                          {service.category}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg sm:text-xl tracking-[-0.025em] text-[#F4F4F5] leading-snug">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#8B8D98]">
                        {service.description}
                      </p>

                      <p className="mt-3 font-mono-label text-[11px] text-[#F4F4F5]/80 leading-relaxed">
                        <span className="theme-sync text-[var(--accent)]">Deliverable:</span>{' '}
                        {service.deliverable}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-white/[0.08] space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {service.tools.map((tool) => (
                          <span
                            key={tool}
                            className="font-mono-label text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded border border-white/[0.08] bg-[#09090B]/75 text-[#8B8D98]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={onOpenContact}
                          className="theme-sync inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--accent)] hover:text-[#F4F4F5] active:scale-[0.97] cursor-pointer"
                        >
                          <span>Inquire</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <a
                          href={CONTACT_LINKS.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#8B8D98] hover:text-[#F4F4F5] transition-colors"
                        >
                          <span>LinkedIn</span>
                          <ArrowUpRight className="theme-sync w-3 h-3 text-[var(--accent)]" />
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 06 / Experience, Education & Certifications Vault */}
      <section
        id="experience"
        className="relative z-10 bg-transparent text-[#F4F4F5] py-20 sm:py-28 px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36"
      >
        <div className="max-w-[1320px] mx-auto space-y-20 sm:space-y-24">
          {/* Experience & Education with Left-to-Right Hairline Rules & Slide-In Rows */}
          <div>
            <div className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#8B8D98] mb-6">
              <span
                className="theme-sync w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>06 / EXPERIENCE &amp; EDUCATION</span>
            </div>
            <HairlineRule />
            <div>
              {EXPERIENCE_ROWS.map((row, idx) => (
                <div key={`${row.organization}-${row.period}`}>
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -22 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                  >
                    <div className="lg:col-span-3 space-y-1 font-mono-label text-xs">
                      <div className="theme-sync uppercase tracking-[0.14em] text-[var(--accent)]">
                        {row.type}
                      </div>
                      <div className="text-[#F4F4F5] font-medium">{row.period}</div>
                      <div className="text-[#8B8D98]">{row.location}</div>
                    </div>
                    <div className="lg:col-span-4">
                      <h3 className="font-display font-bold text-xl text-[#F4F4F5]">
                        {row.role}
                      </h3>
                      <div className="theme-sync mt-1 font-medium text-sm text-[var(--accent)]">
                        {row.organization}
                      </div>
                    </div>
                    <ul className="lg:col-span-5 space-y-2 text-sm sm:text-base text-[#8B8D98] leading-relaxed">
                      {row.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="theme-sync mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                  <HairlineRule />
                </div>
              ))}
            </div>
          </div>

          {/* 10 Verified Certifications with Layout Transitions */}
          <div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#8B8D98]">
                VERIFIED CERTIFICATIONS VAULT ({visibleCerts.length} OF 10)
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certifications">
                {CERT_FILTERS.map((category) => {
                  const active = certFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCertFilter(category)}
                      className={`theme-sync px-3.5 py-1.5 rounded-full font-mono-label text-[11px] uppercase tracking-[0.14em] border active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[#09090B]'
                          : 'border-white/[0.08] text-[#8B8D98] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <HairlineRule className="mb-8" />

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {visibleCerts.map((cert, idx) => (
                  <motion.div
                    layout={!prefersReducedMotion}
                    key={`${cert.title}-${cert.date}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.36,
                      delay: idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="theme-sync p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-[#111215]/85 backdrop-blur-sm flex flex-col justify-between gap-3 hover:border-[var(--accent)]/35"
                  >
                    <div>
                      <div className="theme-sync font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        {cert.category} · {cert.date}
                      </div>
                      <h4 className="mt-1.5 font-display font-semibold text-base sm:text-lg text-[#F4F4F5]">
                        {cert.title}
                      </h4>
                      <div className="mt-1 text-sm text-[#8B8D98]">{cert.issuer}</div>
                    </div>
                    <div className="pt-2.5 border-t border-white/[0.08] font-mono-label text-[11px] text-[#8B8D98] break-all">
                      {cert.credentialId ? `ID: ${cert.credentialId}` : 'VERIFIED CREDENTIAL'}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
