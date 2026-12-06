import { useEffect, useState, type ReactNode } from 'react';
import { contentByLocale, type Locale } from '../data/content';
import { LanguageContext } from './language-context';

const STORAGE_KEY = 'mahmoud-portfolio-locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === 'ar' || stored === 'en' ? stored : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const isRtl = locale === 'ar';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale, isRtl]);

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        isRtl,
        content: contentByLocale[locale],
        toggleLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
