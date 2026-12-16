import { useEffect, useState } from 'react';
import { DEFAULT_LANGUAGE, getContent, isSupported } from './content/index.js';

const STORAGE_KEY = 'ahc-landing-language';

const readInitialLanguage = () => {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isSupported(stored)) return stored;
  } catch {
    // Language preference is optional when storage is unavailable.
  }
  const browser = window.navigator.language?.slice(0, 2);
  return isSupported(browser) ? browser : DEFAULT_LANGUAGE;
};

export const useLandingLanguage = () => {
  const [language, setLanguage] = useState(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = getContent(language).documentTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Language preference is optional when storage is unavailable.
    }
  }, [language]);

  useEffect(
    () => () => {
      document.documentElement.lang = DEFAULT_LANGUAGE;
      document.title = getContent(DEFAULT_LANGUAGE).documentTitle;
    },
    [],
  );

  return [language, setLanguage];
};
