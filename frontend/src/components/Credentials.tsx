import { Award, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/language-context';
import { StaggerContainer, StaggerItem } from './Motion';
import { SectionHeader } from './SectionHeader';

export function Credentials() {
  const { content } = useLanguage();
  const { credentials } = content;

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          headingId="credentials-heading"
          index={credentials.index}
          eyebrow={credentials.eyebrow}
          title={credentials.title}
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:p-8">
              <div className="mb-6 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-accent-text" aria-hidden="true" />
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  {credentials.certificationsHeading}
                </h3>
              </div>

              <div className="space-y-5">
                {credentials.certifications.map((cert) => (
                  <article key={cert.id} className="space-y-2">
                    <h4 className="text-lg font-semibold text-ink">{cert.title}</h4>
                    <p className="text-sm font-medium text-muted">{cert.issuer}</p>
                    <p className="inline-flex rounded-md border border-border bg-surface-elevated px-3 py-1 font-mono text-xs text-ink">
                      {cert.date}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:p-8">
              <div className="mb-6 flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-accent-text" aria-hidden="true" />
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  {credentials.educationHeading}
                </h3>
              </div>

              <div className="space-y-5">
                {credentials.education.map((edu) => (
                  <article key={edu.id} className="space-y-2">
                    <h4 className="text-lg font-semibold text-ink">{edu.faculty}</h4>
                    <p className="text-sm font-medium text-muted">{edu.university}</p>
                    <p className="inline-flex rounded-md border border-border bg-surface-elevated px-3 py-1 font-mono text-xs text-ink">
                      {edu.period}
                    </p>
                    <div className="border-t border-border pt-3">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {credentials.languagesLabel}
                      </p>
                      <p className="mt-1 text-sm text-ink">{edu.languages}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
