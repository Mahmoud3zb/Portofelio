import { useLanguage } from '../context/language-context';
import { StaggerContainer, StaggerItem } from './Motion';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  const { content } = useLanguage();
  const { skills } = content;

  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          headingId="skills-heading"
          index={skills.index}
          eyebrow={skills.eyebrow}
          title={skills.title}
          description={skills.description}
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group) => (
            <StaggerItem key={group.id}>
              <div className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/60">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-accent-hover" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-ink">{group.category}</h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      dir="ltr"
                      className="whitespace-nowrap rounded-md border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
