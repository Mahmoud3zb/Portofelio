import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Languages, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/language-context';
import { EDITORIAL_EASE } from '../lib/motion';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { content, isRtl, toggleLocale } = useLanguage();
  const { meta, nav } = content;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [nav]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        {meta.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a
          href="#hero"
          className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold tracking-tight text-ink"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent bg-accent-subtle font-display text-sm font-bold italic text-ink transition-colors group-hover:border-accent-hover group-hover:bg-accent group-hover:text-accent-ink">
            {meta.brandMonogram}
          </span>
          <span
            className={`tracking-tight ${
              isRtl ? 'font-signature-ar text-xl font-bold' : 'font-signature-en text-xl font-semibold'
            }`}
          >
            {meta.brandName}
          </span>
        </a>

        <nav aria-label={meta.primaryNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'font-medium text-ink'
                        : 'text-muted hover:bg-surface-elevated/70 hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="active-nav-indicator"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-accent-hover"
                        aria-hidden="true"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={meta.languageToggleLabel}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-surface-elevated"
          >
            <Languages className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            <span>{meta.switchToLabel}</span>
          </button>

          <a
            href={meta.cvFilePath}
            download={meta.cvFileName}
            className="hidden h-9 items-center gap-1.5 rounded-md border border-accent bg-accent px-3 text-xs font-semibold text-accent-ink transition-colors hover:border-accent-hover hover:bg-accent-hover sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{meta.cvDownloadLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? meta.mobileMenuCloseLabel : meta.mobileMenuOpenLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-elevated lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <motion.div
        style={{ scaleX }}
        className={`h-[2px] w-full bg-accent ${isRtl ? 'origin-right' : 'origin-left'}`}
        aria-hidden="true"
      />

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label={meta.primaryNavLabel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-border bg-surface lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {nav.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-s-2 border-accent-hover bg-surface-elevated text-ink'
                          : 'text-muted hover:bg-surface-elevated hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}

              <li className="mt-2 border-t border-border pt-3 sm:hidden">
                <a
                  href={meta.cvFilePath}
                  download={meta.cvFileName}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{meta.cvDownloadLabel}</span>
                </a>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
