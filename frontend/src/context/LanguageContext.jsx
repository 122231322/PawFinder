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

const BREED_KA = {
  'golden retriever mix': 'ოქროსფერი რეტრივერის მეტისი',
  'golden retriever': 'ოქროსფერი რეტრივერი',
  'european shorthair': 'ევროპული მოკლებეწვიანი',
  'labrador retriever': 'ლაბრადორ რეტრივერი',
  labrador: 'ლაბრადორი',
  'ginger tabby': 'წითური ზოლებიანი',
  beagle: 'ბიგლი',
  'siamese mix': 'სიამის მეტისი',
  siamese: 'სიამის',
  'holland lop': 'ჰოლანდიური ჩამოყრილყურა',
  'shepherd mix': 'ნაგაზის მეტისი',
  'german shepherd': 'გერმანული ნაგაზი',
  'mixed breed': 'მეტისი',
  mix: 'მეტისი',
  tabby: 'ზოლებიანი',
  husky: 'ჰასკი',
  'siberian husky': 'ციმბირული ჰასკი',
  poodle: 'პუდელი',
  'french bulldog': 'ფრანგული ბულდოგი',
  bulldog: 'ბულდოგი',
  pug: 'მოპსი',
  chihuahua: 'ჩიხუახუა',
  dachshund: 'ტაქსა',
  corgi: 'კორგი',
  pomeranian: 'პომერანული შპიცი',
  persian: 'სპარსული',
  'british shorthair': 'ბრიტანული მოკლებეწვიანი',
  'scottish fold': 'შოტლანდიური ფოლდი',
  'maine coon': 'მეინ-კუნი',
  'domestic shorthair': 'შინაური მოკლებეწვიანი',
  'domestic longhair': 'შინაური გრძელბეწვიანი',
};

const TRAIT_KA = {
  friendly: 'მეგობრული',
  playful: 'მხიარული',
  gentle: 'ნაზი',
  curious: 'ცნობისმოყვარე',
  affectionate: 'მოსიყვარულე',
  calm: 'მშვიდი',
  loyal: 'ერთგული',
  energetic: 'ენერგიული',
  smart: 'ჭკვიანი',
  brave: 'მამაცი',
  social: 'კომუნიკაბელური',
  sweet: 'თბილი',
  talkative: 'მოსაუბრე',
  clever: 'გონიერი',
  quiet: 'წყნარი',
  eager: 'მონდომებული',
  loving: 'მოსიყვარულე',
  active: 'აქტიური',
  shy: 'მორცხვი',
  independent: 'დამოუკიდებელი',
  protective: 'დამცველი',
  intelligent: 'გონიერი',
  confident: 'თავდაჯერებული',
  patient: 'მომთმენი',
  cheerful: 'ხალისიანი',
  cuddly: 'ჩახუტების მოყვარული',
  obedient: 'დამჯერი',
};

const DESCRIPTION_KA = {
  'luna is a warm-hearted golden mix who loves morning walks in the park and curling up beside her favorite people. she gets along wonderfully with children and other dogs.':
    'ლუნა თბილი გულის ოქროსფერი მეტისია, რომელსაც უყვარს პარკში დილის სეირნობა და საყვარელ ადამიანებთან მოკალათება. ის შესანიშნავად ეწყობა ბავშვებსა და სხვა ძაღლებს.',
  'milo is a bright-eyed tabby who enjoys sunny windowsills, feather toys, and quiet afternoons. he purrs the moment you scratch behind his ears.':
    'მაილო ცნობისმოყვარე ზოლებიანი კატაა, რომელსაც მზიანი ფანჯრის რაფები, ბუმბულის სათამაშოები და მშვიდი შუადღეები უყვარს. ყურს უკან მოფერებისთანავე კრუტუნს იწყებს.',
  'bella is an intelligent and devoted companion who already knows basic commands. she thrives in an active home where she can explore outdoors and play fetch.':
    'ბელა ჭკვიანი და ერთგული მეგობარია, რომელმაც უკვე იცის ძირითადი ბრძანებები. ის თავს საუკეთესოდ გრძნობს აქტიურ ოჯახში, სადაც ბუნებაში სეირნობა და ბურთის თამაში შეუძლია.',
  'simba is a cheerful young kitten full of energy and curiosity. he loves chasing toy mice and greeting visitors at the door.':
    'სიმბა მხიარული, ენერგიითა და ცნობისმოყვარეობით სავსე პატარა კნუტია. მას უყვარს სათამაშო თაგვებზე დევნა და სტუმრების კართან დახვედრა.',
  'charlie is a sweet senior beagle with a gentle soul. he enjoys leisurely strolls, cozy blankets, and peaceful company.':
    'ჩარლი თბილი, ხანდაზმული ბიგლია ნაზი სულით. მას უყვარს ნელი სეირნობა, რბილი პლედები და მშვიდი გარემო.',
  'cleo is an expressive, affectionate cat who loves chatting with her humans and lounging on soft cushions.':
    'კლეო ემოციური და მოსიყვარულე კატაა, რომელსაც ადამიანებთან „საუბარი“ და რბილ ბალიშებზე წოლა უყვარს.',
  'coco is a soft, floppy-eared rabbit who loves fresh leafy greens and hopping around a safe indoor playpen.':
    'კოკო ფაფუკი, გრძელყურა კურდღელია, რომელსაც ქორფა მწვანილი და უსაფრთხო ოთახში ხტუნვა უყვარს.',
  'rocky is a bright, eager-to-learn puppy looking for a patient family to grow up with. he adores belly rubs and outdoor adventures.':
    'როკი ჭკვიანი, სწავლის მოყვარული ლეკვია, რომელიც მომთმენ ოჯახს ეძებს გასაზრდელად. მას ძალიან უყვარს მუცელზე მოფერება და გარე თავგადასავლები.',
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
  localizeBreed: () => '',
  localizeTrait: (val) => val,
  localizeDescription: (val) => val,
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

  const localizeBreed = (value) => {
    if (!value || language !== 'ka') return '';
    const key = String(value).trim().toLowerCase().replace(/\s+/g, ' ');
    if (BREED_KA[key]) return BREED_KA[key];
    if (key.endsWith(' mix')) {
      const base = key.slice(0, -4).trim();
      const baseKa = BREED_KA[base];
      return baseKa ? `${baseKa} (მეტისი)` : 'მეტისი';
    }
    return '';
  };

  const localizeTrait = (value) => {
    if (!value || language !== 'ka') return value;
    const key = String(value).trim().toLowerCase();
    return TRAIT_KA[key] || value;
  };

  const localizeDescription = (value, pet) => {
    if (!value || language !== 'ka') return value;
    if (pet?.descriptionKa) return pet.descriptionKa;
    if (pet?.description_ka) return pet.description_ka;
    const key = String(value).trim().toLowerCase().replace(/\s+/g, ' ');
    return DESCRIPTION_KA[key] || value;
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
        localizeBreed,
        localizeTrait,
        localizeDescription,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
