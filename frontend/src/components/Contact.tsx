import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/language-context';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './Icons';
import { Reveal, StaggerContainer, StaggerItem } from './Motion';
import { SectionHeader } from './SectionHeader';

const linkIcons = {
  whatsapp: WhatsAppIcon,
  email: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

export function Contact() {
  const { content } = useLanguage();
  const { contact, profile } = content;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          headingId="contact-heading"
          index={contact.index}
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-8">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted">
                      {contact.locationLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">{profile.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted">
                      {contact.phoneLabel}
                    </p>
                    <a
                      href={profile.phoneHref}
                      dir="ltr"
                      className="mt-1 inline-block text-sm font-medium text-ink transition-colors hover:text-accent-text"
                    >
                      {profile.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover sm:flex-initial"
                >
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{contact.whatsappCtaLabel}</span>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-elevated px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent sm:flex-initial"
                >
                  <Mail className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span>{contact.emailCtaLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-bg/60 px-4 py-2.5 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-ink"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  )}
                  <span>{copied ? contact.copiedEmailLabel : contact.copyEmailLabel}</span>
                </button>
              </div>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-4 lg:col-span-7">
            {contact.links.map((link) => {
              const Icon = linkIcons[link.id];
              const isExternal = link.href.startsWith('http');

              return (
                <StaggerItem key={link.id}>
                  <a
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent hover:bg-surface-elevated"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition-colors group-hover:border-accent/60 group-hover:text-accent-text">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-muted">
                          {link.label}
                        </p>
                        <p dir="ltr" className="mt-0.5 break-all text-sm font-medium text-ink sm:text-base">
                          {link.displayValue}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent-text"
                      aria-hidden="true"
                    />
                  </a>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
