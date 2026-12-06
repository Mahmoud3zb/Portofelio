import { useLanguage } from '../context/language-context';
import { Reveal } from './Motion';
import { SectionHeader } from './SectionHeader';

export function About() {
  const { content } = useLanguage();
  const { about } = content;

  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          headingId="about-heading"
          index={about.index}
          eyebrow={about.eyebrow}
          title={about.title}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink sm:text-end">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
