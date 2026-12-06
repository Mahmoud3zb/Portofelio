import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { EDITORIAL_EASE } from '../lib/motion';

const iconMap = {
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
  const { hero, profile, contact } = portfolioContent;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border py-20 sm:py-28 lg:py-36"
    >
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div
            variants={heroItem}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/60 bg-surface px-3.5 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-accent-hover" aria-hidden="true" />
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
            className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-surface-elevated"
            >
              {hero.secondaryCta.label}
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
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
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: EDITORIAL_EASE }}
          className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3"
        >
          {hero.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-lg border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong"
            >
              <dt className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
                {fact.label === 'Location' ? (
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
