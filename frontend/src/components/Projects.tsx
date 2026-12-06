import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Expand, Layers, X } from 'lucide-react';
import { useLanguage } from '../context/language-context';
import type { ProjectItem } from '../data/content';
import { EDITORIAL_EASE } from '../lib/motion';
import { StaggerContainer, StaggerItem } from './Motion';
import { SectionHeader } from './SectionHeader';

function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  featuredLabel: string;
  liveLabel: string;
  previewLabel: string;
  placeholderLabel: string;
  onPreview: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  featured = false,
  featuredLabel,
  liveLabel,
  previewLabel,
  placeholderLabel,
  onPreview,
}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;
  const host = getDisplayHost(project.liveUrl);

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/70 ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <div
        className={`flex flex-col border-b border-border bg-surface-elevated ${
          featured ? 'lg:col-span-7 lg:border-b-0 lg:border-e' : ''
        }`}
      >
        <div className="flex items-center justify-between border-b border-border bg-bg/70 px-3.5 py-2" dir="ltr">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-border-strong" />
            <span className="h-2 w-2 rounded-full bg-border-strong" />
            <span className="h-2 w-2 rounded-full bg-border-strong" />
          </div>
          <span className="truncate font-mono text-[11px] text-muted">{host}</span>
          <span className="w-8" aria-hidden="true" />
        </div>

        <div
          className={`relative w-full overflow-hidden bg-surface-elevated ${
            featured ? 'aspect-[16/10] lg:h-full lg:min-h-[300px]' : 'aspect-[16/10]'
          }`}
        >
          {showImage ? (
            <>
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                onError={() => setImageFailed(true)}
                className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                  project.imagePosition === 'center' ? 'object-center' : 'object-top'
                }`}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => onPreview(project)}
                aria-label={`${previewLabel} — ${project.title}`}
                className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-bg/85 px-3 py-1.5 font-mono text-[11px] font-medium text-ink backdrop-blur-sm transition-colors hover:border-accent hover:bg-bg"
              >
                <Expand className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                <span>{previewLabel}</span>
              </button>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface-elevated px-6 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent/40 bg-accent-subtle text-accent-text">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
                  {placeholderLabel}
                </p>
                <p className="text-sm font-medium text-muted">{project.title}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col justify-between p-6 ${
          featured ? 'lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {featured ? (
                  <span className="inline-flex items-center rounded-md border border-accent/50 bg-accent-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-text">
                    {featuredLabel}
                  </span>
                ) : null}
                <span className="font-mono text-xs text-muted">{project.year}</span>
              </div>
              <h3 className={`font-semibold text-ink ${featured ? 'text-2xl' : 'text-xl'}`}>
                {project.title}
              </h3>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${liveLabel} — ${project.title}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-accent bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:border-accent-hover hover:bg-accent-hover"
            >
              <span>{liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <div className="mt-6 space-y-4 border-t border-border pt-5">
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <li
                key={item}
                dir="ltr"
                className="whitespace-nowrap rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
              >
                {item}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onPreview(project)}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-text transition-colors hover:text-ink"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{previewLabel}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { content } = useLanguage();
  const { projects } = content;
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const previewProject =
    projects.items.find((item) => item.id === selectedProjectId) ?? null;

  useEffect(() => {
    if (!previewProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          headingId="projects-heading"
          index={projects.index}
          eyebrow={projects.eyebrow}
          title={projects.title}
          description={projects.description}
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2" staggerDelay={0.08}>
          {projects.items.map((project, idx) => (
            <StaggerItem
              key={project.id}
              className={idx === 0 ? 'md:col-span-2' : undefined}
            >
              <ProjectCard
                project={project}
                featured={idx === 0}
                featuredLabel={projects.featuredLabel}
                liveLabel={projects.liveButtonLabel}
                previewLabel={projects.previewButtonLabel}
                placeholderLabel={projects.placeholderLabel}
                onPreview={(item) => setSelectedProjectId(item.id)}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <AnimatePresence>
        {previewProject ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-preview-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 id="project-preview-title" className="truncate text-lg font-semibold text-ink sm:text-xl">
                      {previewProject.title}
                    </h3>
                    <span className="shrink-0 rounded-md border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
                      {previewProject.year}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-xs text-muted" dir="ltr">
                    {getDisplayHost(previewProject.liveUrl)}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={previewProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                  >
                    <span>{projects.liveButtonLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(null)}
                    aria-label={projects.closePreviewLabel}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface-elevated text-muted transition-colors hover:border-border-strong hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-5 lg:col-span-5">
                    <div className="rounded-lg border border-border bg-bg/60 p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
                        {projects.caseStudyRoleLabel}
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-ink">
                        {previewProject.role}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {projects.caseStudyHighlightsLabel}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {previewProject.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-hover"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {projects.caseStudyStackLabel}
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {previewProject.tech.map((item) => (
                          <li
                            key={item}
                            dir="ltr"
                            className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    {previewProject.image ? (
                      <div className="overflow-hidden rounded-lg border border-border bg-bg">
                        <img
                          src={previewProject.image}
                          alt={previewProject.imageAlt}
                          className="w-full object-contain"
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
