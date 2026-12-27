import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';

const LANGUAGE_STORAGE_KEY = 'pawfinder-language';

const SPECIES_KA = {
  dog: 'ძაღლი',
  dogs: 'ძაღლები',
  cat: 'კატა',
  cats: 'კატები',
  bird: 'ფრინველი',
  birds: 'ფრინველები',
  rabbit: 'კურდღელი',
  rabbits: 'კურდღლები',
  bunny: 'კურდღელი',
  bunnies: 'კურდღლები',
  turtle: 'კუ',
  turtles: 'კუები',
  other: 'სხვა',
};

const GENDER_KA = {
  male: 'მამრი',
  female: 'მდედრი',
  unknown: 'უცნობი',
};

const LOCATION_KA = {
  tbilisi: 'თბილისი',
  batumi: 'ბათუმი',
  kutaisi: 'ქუთაისი',
  rustavi: 'რუსთავი',
  gori: 'გორი',
  zugdidi: 'ზუგდიდი',
  telavi: 'თელავი',
  poti: 'ფოთი',
};

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key) => key,
  localizeSpecies: (val) => val,
  localizeGender: (val) => val,
  localizeLocation: (val) => val,
  localizeAge: (val) => val,
});

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return saved === 'ka' ? 'ka' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ka' : 'en'));
  };

  const t = (key, params) => {
    const dict = translations[language] || translations.en;
    let text = dict[key] ?? translations.en[key] ?? key;

    if (params && typeof text === 'string') {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        text = text.replaceAll(`{${paramKey}}`, String(paramValue));
      });
    }

    return text;
  };

  const localizeSpecies = (value) => {
    if (!value || language !== 'ka') return value;
    const key = String(value).trim().toLowerCase();
    return SPECIES_KA[key] || value;
  };

  const localizeGender = (value) => {
    if (!value) return language === 'ka' ? 'უცნობი' : 'Unknown';
    if (language !== 'ka') return value;
    const key = String(value).trim().toLowerCase();
    return GENDER_KA[key] || value;
  };

  const localizeLocation = (value) => {
    if (!value || language !== 'ka') return value;
    const key = String(value).trim().toLowerCase();
    return LOCATION_KA[key] || value;
  };

  const localizeAge = (value) => {
    if (!value || language !== 'ka') return value;
    return String(value)
      .replace(/\byears?\b/gi, 'წელი')
      .replace(/\bmonths?\b/gi, 'თვე')
      .replace(/\bweeks?\b/gi, 'კვირა')
      .replace(/\bdays?\b/gi, 'დღე')
      .replace(/\byoung\b/gi, 'ახალგაზრდა')
      .replace(/\badult\b/gi, 'ზრდასრული')
      .replace(/\bsenior\b/gi, 'ხანდაზმული');
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        localizeSpecies,
        localizeGender,
        localizeLocation,
        localizeAge,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
