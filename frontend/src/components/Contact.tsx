import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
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

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const { content, locale } = useLanguage();
  const { contact, profile } = content;
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail.includes('@') || !trimmedMessage) {
      setSubmitState('error');
      setStatusMessage(contact.form.validationMessage);
      return;
    }

    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL?.trim();

    if (!webhookUrl) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setSubmitState('success');
      setStatusMessage(contact.form.successFallbackMessage);
      return;
    }

    setSubmitState('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          locale,
          source: 'portfolio',
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Webhook request failed');
      }

      setSubmitState('success');
      setStatusMessage(contact.form.successWebhookMessage);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitState('error');
      setStatusMessage(contact.form.errorMessage);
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
            <div className="flex h-full flex-col justify-between gap-8 rounded-xl border border-border bg-surface p-6 sm:p-8">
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

                <StaggerContainer className="grid grid-cols-1 gap-2.5 pt-2">
                  {contact.links.map((link) => {
                    const Icon = linkIcons[link.id];
                    const isExternal = link.href.startsWith('http');

                    return (
                      <StaggerItem key={link.id}>
                        <a
                          href={link.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-bg/50 px-4 py-3 transition-colors hover:border-accent hover:bg-surface-elevated"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Icon
                              className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent-text"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                                {link.label}
                              </p>
                              <p dir="ltr" className="truncate text-sm font-medium text-ink">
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

              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{contact.whatsappCtaLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                  )}
                  <span>{copied ? contact.copiedEmailLabel : contact.copyEmailLabel}</span>
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-8"
            >
              <div>
                <h3 className="text-2xl font-semibold text-ink">{contact.form.heading}</h3>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-muted"
                    >
                      {contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={contact.form.namePlaceholder}
                      className="mt-2 w-full rounded-lg border border-border bg-bg/70 px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-muted"
                    >
                      {contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      dir="ltr"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={contact.form.emailPlaceholder}
                      className="mt-2 w-full rounded-lg border border-border bg-bg/70 px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    {contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={contact.form.messagePlaceholder}
                    className="mt-2 w-full resize-y rounded-lg border border-border bg-bg/70 px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitState === 'submitting' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {submitState === 'submitting'
                      ? contact.form.submittingLabel
                      : contact.form.submitLabel}
                  </span>
                </button>

                {statusMessage ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-xs font-medium ${
                      submitState === 'error' ? 'text-accent-text' : 'text-ink'
                    }`}
                  >
                    {statusMessage}
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
