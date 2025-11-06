import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { translations, Translation } from '../lib/translations';

type LanguageContextType = {
  language: string;
  setLanguage: (language: string) => void;
  t: Translation;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: 'ru',
  setLanguage: () => {},
  t: translations.ru,
});

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState('ru');

  const t = translations[language as keyof typeof translations] || translations.ru;

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
