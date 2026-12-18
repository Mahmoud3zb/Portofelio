import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/language-context';
import { EDITORIAL_EASE } from '../lib/motion';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './Icons';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

const iconMap = {
  whatsapp: WhatsAppIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
};

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EDITORIAL_EASE },
  },
};

export function Hero() {
  const { content, isRtl } = useLanguage();
  const { hero, profile, contact, meta } = content;
  const DirectionArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border py-20 sm:py-28 lg:py-36"
    >
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>
      <div
        className="pointer-events-none absolute -top-24 start-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-9"
          >
            <motion.div
              variants={heroItem}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/50 bg-surface px-3.5 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tracking-wide text-ink">
                {profile.availabilityLabel}
              </span>
            </motion.div>

            <motion.p
              variants={heroItem}
              className="font-mono text-sm font-medium uppercase tracking-[0.16em] text-accent-text"
            >
              {hero.eyebrow}
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={heroItem}
              className={`mt-3 text-5xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl ${
                isRtl ? '' : 'italic'
              }`}
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <span>{hero.primaryCta.label}</span>
                <DirectionArrow className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={meta.cvFilePath}
                download={meta.cvFileName}
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-surface-elevated"
              >
                <Download className="h-4 w-4 text-accent-text" aria-hidden="true" />
                <span>{hero.cvCtaLabel}</span>
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-ink"
              >
                {hero.secondaryCta.label}
              </a>
            </motion.div>

            <motion.div variants={heroItem} className="mt-6 flex items-center gap-2.5">
              {contact.links.map((link) => {
                const Icon = iconMap[link.id];
                const isExternal = link.href.startsWith('http');

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={link.label}
                    title={link.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EDITORIAL_EASE }}
            aria-hidden="true"
            className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end lg:justify-center lg:pt-16"
          >
            <span
              className={`select-none text-4xl text-accent/85 ${
                isRtl ? 'font-signature-en' : 'font-signature-ar'
              }`}
            >
              {hero.signatureAccent}
            </span>
            <span className="mt-3 h-px w-20 bg-accent/50" />
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: EDITORIAL_EASE }}
          className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3"
        >
          {hero.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className="rounded-lg border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong"
            >
              <dt className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
                {idx === 0 ? (
                  <MapPin className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                ) : null}
                <span>{fact.label}</span>
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
