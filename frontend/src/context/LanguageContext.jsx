import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'adnan_atelier_lang';

const LanguageContext = createContext(null);

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') {
      return saved;
    }
  } catch {
  }
  return 'ar';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
    }
  }, [lang, isRtl]);

  const setLang = (next) => {
    setLangState(next);
  };

  const t = (text) => text[lang];

  const rtlTextClass = isRtl ? 'leading-[2.1]' : 'leading-relaxed';

  return (
    <LanguageContext.Provider value={{ lang, setLang, isRtl, t, rtlTextClass }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
