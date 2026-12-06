import { Reveal } from './Motion';

interface SectionHeaderProps {
  headingId: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  headingId,
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-widest text-accent-text">
          {index}
        </span>
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
          {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
