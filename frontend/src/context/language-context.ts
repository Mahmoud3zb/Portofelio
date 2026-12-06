import { createContext, useContext } from 'react';
import type { Locale, PortfolioContent } from '../data/content';

export interface LanguageContextValue {
  locale: Locale;
  isRtl: boolean;
  content: PortfolioContent;
  toggleLocale: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

