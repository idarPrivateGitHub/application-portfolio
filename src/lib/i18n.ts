export const languages = [
  { code: "de", name: "Deutsch", english: "German" },
  { code: "en", name: "English", english: "English" },
  { code: "it", name: "Italiano", english: "Italian" },
  { code: "ru", name: "Русский", english: "Russian" },
  { code: "sr", name: "Srpski", english: "Serbian" },
] as const;

export type Locale = (typeof languages)[number]["code"];

type Copy = {
  brand: string;
  christmasMode: string;
  eyebrow: string;
  welcome: string;
  introduction: string;
  begin: string;
  languageTitle: string;
  languageDescription: string;
  back: string;
  accessTitle: string;
  accessDescription: string;
  previewNotice: string;
  changeLanguage: string;
  steps: readonly [string, string, string];
  footer: string;
};

export const messages: Record<Locale, Copy> = {
  en: {
    brand: "Application portfolio",
    christmasMode: "Christmas mode",
    eyebrow: "A different kind of introduction",
    welcome: "Good things begin\nwith a conversation.",
    introduction: "Welcome to my application portfolio. Get to know the person behind the experience, one step at a time.",
    begin: "Let's begin",
    languageTitle: "Make yourself at home.",
    languageDescription: "Choose the language you feel most comfortable with.",
    back: "Back",
    accessTitle: "A personal introduction.",
    accessDescription: "This space will bring together my CV, diploma, transcript of records, and work references.",
    previewNotice: "Preview in progress. Invitation access and document downloads are not available yet. No personal documents are published.",
    changeLanguage: "Change language",
    steps: ["Welcome", "Language", "Invitation"],
    footer: "Thoughtfully presented. One step at a time.",
  },
  de: {
    brand: "Bewerbungsportfolio",
    christmasMode: "Weihnachtsmodus",
    eyebrow: "Eine etwas andere Vorstellung",
    welcome: "Gute Dinge beginnen\nmit einem Gespräch.",
    introduction: "Willkommen in meinem Bewerbungsportfolio. Lernen Sie die Person hinter den Erfahrungen kennen, Schritt für Schritt.",
    begin: "Los geht's",
    languageTitle: "Fühlen Sie sich wie zu Hause.",
    languageDescription: "Wählen Sie die Sprache, in der Sie sich am wohlsten fühlen.",
    back: "Zurück",
    accessTitle: "Eine persönliche Vorstellung.",
    accessDescription: "Hier werden mein Lebenslauf, mein Abschlusszeugnis, meine Notenübersicht und meine Arbeitszeugnisse zusammenkommen.",
    previewNotice: "Vorschau in Arbeit. Einladungszugang und Dokumentdownloads sind noch nicht verfügbar. Es sind keine persönlichen Dokumente veröffentlicht.",
    changeLanguage: "Sprache ändern",
    steps: ["Willkommen", "Sprache", "Einladung"],
    footer: "Mit Sorgfalt gestaltet. Schritt für Schritt.",
  },
  it: {
    brand: "Portfolio di candidatura",
    christmasMode: "Modalità natalizia",
    eyebrow: "Un modo diverso di presentarsi",
    welcome: "Le cose belle iniziano\ncon una conversazione.",
    introduction: "Benvenuti nel mio portfolio di candidatura. Scoprite la persona dietro le esperienze, un passo alla volta.",
    begin: "Iniziamo",
    languageTitle: "Sentitevi a casa.",
    languageDescription: "Scegliete la lingua con cui vi sentite più a vostro agio.",
    back: "Indietro",
    accessTitle: "Una presentazione personale.",
    accessDescription: "Questo spazio raccoglierà il mio CV, il diploma, il certificato degli esami e le referenze lavorative.",
    previewNotice: "Anteprima in preparazione. L'accesso su invito e il download dei documenti non sono ancora disponibili. Nessun documento personale è pubblicato.",
    changeLanguage: "Cambia lingua",
    steps: ["Benvenuti", "Lingua", "Invito"],
    footer: "Presentato con cura. Un passo alla volta.",
  },
  ru: {
    brand: "Портфолио кандидата",
    christmasMode: "Рождественский режим",
    eyebrow: "Знакомство в новом формате",
    welcome: "Всё хорошее начинается\nс разговора.",
    introduction: "Добро пожаловать в моё портфолио. Познакомьтесь с человеком, который стоит за этим опытом, шаг за шагом.",
    begin: "Начнём",
    languageTitle: "Чувствуйте себя как дома.",
    languageDescription: "Выберите язык, на котором вам удобнее общаться.",
    back: "Назад",
    accessTitle: "Личное знакомство.",
    accessDescription: "Здесь будут собраны моё резюме, диплом, выписка с оценками и рекомендации с мест работы.",
    previewNotice: "Предварительная версия в разработке. Доступ по приглашению и скачивание документов пока недоступны. Личные документы не опубликованы.",
    changeLanguage: "Изменить язык",
    steps: ["Приветствие", "Язык", "Приглашение"],
    footer: "Продумано до мелочей. Шаг за шагом.",
  },
  sr: {
    brand: "Portfolio za prijavu",
    christmasMode: "Božićni režim",
    eyebrow: "Drugačiji način predstavljanja",
    welcome: "Dobre stvari počinju\nrazgovorom.",
    introduction: "Dobro došli u moj portfolio za prijavu. Upoznajte osobu iza iskustva, korak po korak.",
    begin: "Počnimo",
    languageTitle: "Osećajte se kao kod kuće.",
    languageDescription: "Izaberite jezik koji vam najviše odgovara.",
    back: "Nazad",
    accessTitle: "Lično predstavljanje.",
    accessDescription: "Ovde će biti objedinjeni moj CV, diploma, prepis ocena i preporuke sa prethodnih radnih mesta.",
    previewNotice: "Pregled je u pripremi. Pristup putem pozivnice i preuzimanje dokumenata još nisu dostupni. Lični dokumenti nisu objavljeni.",
    changeLanguage: "Promeni jezik",
    steps: ["Dobrodošlica", "Jezik", "Pozivnica"],
    footer: "Pažljivo predstavljeno. Korak po korak.",
  },
};
