import { Trophy } from 'lucide-react';
import { useLanguage } from '../context/language-context';
import { Reveal } from './Motion';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const { content } = useLanguage();
  const { achievements } = content;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          headingId="achievements-heading"
          index={achievements.index}
          eyebrow={achievements.eyebrow}
          title={achievements.title}
        />

        <div className="space-y-6">
          {achievements.items.map((item) => (
            <Reveal key={item.id}>
              <article className="accent-glow-subtle rounded-xl border border-accent/60 bg-surface p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/60 bg-accent-subtle text-accent-text">
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md bg-accent px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-ink">
                          {item.placement}
                        </span>
                        <span className="font-mono text-xs text-muted">{item.date}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{item.organizers}</p>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center rounded-md border border-accent/50 bg-surface-elevated px-3.5 py-1.5 font-mono text-xs font-medium text-ink">
                    {item.prize}
                  </span>
                </div>

                <p className="mt-5 border-t border-border pt-5 text-base leading-relaxed text-ink">
                  {item.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
