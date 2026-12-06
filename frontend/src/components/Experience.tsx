import { Briefcase } from 'lucide-react';
import { useLanguage } from '../context/language-context';
import { Reveal } from './Motion';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const { content } = useLanguage();
  const { experience } = content;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          headingId="experience-heading"
          index={experience.index}
          eyebrow={experience.eyebrow}
          title={experience.title}
        />

        <div className="space-y-6">
          {experience.items.map((item) => (
            <Reveal key={item.id}>
              <article className="rounded-xl border border-border border-s-2 border-s-accent bg-surface p-6 transition-colors hover:border-border-strong hover:border-s-accent-hover sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 text-accent-text">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono text-xs font-medium uppercase tracking-wider">
                        {item.organization} · {item.workMode}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-ink sm:text-2xl">
                      {item.role}
                    </h3>
                  </div>

                  <span className="inline-flex w-fit items-center rounded-md border border-border bg-surface-elevated px-3 py-1 font-mono text-xs font-medium text-ink">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
                  {item.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-hover"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
