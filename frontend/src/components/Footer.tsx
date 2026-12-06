import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/language-context';

export function Footer() {
  const { content } = useLanguage();
  const { footer, profile } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-1">
          <p className="text-sm font-medium text-ink">
            © {year} {footer.copyrightName}. {footer.rightsText}
          </p>
          <p className="font-mono text-xs text-muted">
            {profile.title} · {profile.location}
          </p>
        </div>

        <a
          href="#hero"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 font-mono text-xs font-medium text-muted transition-colors hover:border-accent hover:text-ink"
        >
          <span>{footer.backToTopLabel}</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
