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
  invitationLabel: string;
  invitationPlaceholder: string;
  invitationSubmit: string;
  invitationSubmitting: string;
  invalidInvitation: string;
  accessUnavailable: string;
  tooManyAttempts: string;
  sessionExpired: string;
  accessActive: string;
  accessUncertain: string;
  signOut: string;
  signingOut: string;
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
    accessDescription: "Enter the one-time invitation code shared with you to continue to my application documents.",
    invitationLabel: "Invitation code",
    invitationPlaceholder: "Paste your invitation code",
    invitationSubmit: "Continue securely",
    invitationSubmitting: "Checking code…",
    invalidInvitation: "That code is invalid, expired, already used, or revoked. Please check it or request a new invitation.",
    accessUnavailable: "Private access is temporarily unavailable. Please try again later.",
    tooManyAttempts: "Too many attempts. Please wait 15 minutes before trying again.",
    sessionExpired: "Your session has expired or been revoked. Request a new invitation code to continue.",
    accessActive: "Private access active",
    accessUncertain: "Unable to verify access",
    signOut: "Sign out",
    signingOut: "Signing out…",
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
    accessDescription: "Geben Sie den einmaligen Einladungscode ein, den Sie erhalten haben, um meine Bewerbungsunterlagen aufzurufen.",
    invitationLabel: "Einladungscode",
    invitationPlaceholder: "Einladungscode einfügen",
    invitationSubmit: "Sicher fortfahren",
    invitationSubmitting: "Code wird geprüft …",
    invalidInvitation: "Der Code ist ungültig, abgelaufen, bereits verwendet oder widerrufen. Bitte prüfen Sie ihn oder bitten Sie um eine neue Einladung.",
    accessUnavailable: "Der private Zugang ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut.",
    tooManyAttempts: "Zu viele Versuche. Bitte warten Sie 15 Minuten, bevor Sie es erneut versuchen.",
    sessionExpired: "Ihre Sitzung ist abgelaufen oder wurde widerrufen. Bitte fordern Sie einen neuen Einladungscode an.",
    accessActive: "Privater Zugang aktiv",
    accessUncertain: "Zugang kann nicht überprüft werden",
    signOut: "Abmelden",
    signingOut: "Abmeldung …",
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
    accessDescription: "Inserite il codice monouso dell'invito ricevuto per accedere ai documenti della candidatura.",
    invitationLabel: "Codice d'invito",
    invitationPlaceholder: "Incollate il codice d'invito",
    invitationSubmit: "Continua in sicurezza",
    invitationSubmitting: "Verifica del codice…",
    invalidInvitation: "Il codice non è valido, è scaduto, è già stato usato o è stato revocato. Controllatelo o chiedete un nuovo invito.",
    accessUnavailable: "L'accesso privato non è temporaneamente disponibile. Riprova più tardi.",
    tooManyAttempts: "Troppi tentativi. Attendi 15 minuti prima di riprovare.",
    sessionExpired: "La sessione è scaduta o è stata revocata. Richiedi un nuovo codice d'invito per continuare.",
    accessActive: "Accesso privato attivo",
    accessUncertain: "Impossibile verificare l'accesso",
    signOut: "Esci",
    signingOut: "Disconnessione…",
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
    accessDescription: "Введите одноразовый код приглашения, который вам отправили, чтобы открыть документы моей заявки.",
    invitationLabel: "Код приглашения",
    invitationPlaceholder: "Вставьте код приглашения",
    invitationSubmit: "Продолжить безопасно",
    invitationSubmitting: "Проверка кода…",
    invalidInvitation: "Код недействителен, истёк, уже использован или отозван. Проверьте его или запросите новое приглашение.",
    accessUnavailable: "Закрытый доступ временно недоступен. Попробуйте позже.",
    tooManyAttempts: "Слишком много попыток. Подождите 15 минут и попробуйте снова.",
    sessionExpired: "Срок действия сеанса истёк или он был отозван. Запросите новый код приглашения.",
    accessActive: "Закрытый доступ активен",
    accessUncertain: "Не удалось проверить доступ",
    signOut: "Выйти",
    signingOut: "Выполняется выход…",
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
    accessDescription: "Unesite jednokratni kod pozivnice koji ste dobili da biste pristupili dokumentima moje prijave.",
    invitationLabel: "Kod pozivnice",
    invitationPlaceholder: "Nalepite kod pozivnice",
    invitationSubmit: "Nastavite bezbedno",
    invitationSubmitting: "Provera koda…",
    invalidInvitation: "Kod nije važeći, istekao je, već je iskorišćen ili je opozvan. Proverite ga ili zatražite novu pozivnicu.",
    accessUnavailable: "Privatni pristup trenutno nije dostupan. Pokušajte ponovo kasnije.",
    tooManyAttempts: "Previše pokušaja. Sačekajte 15 minuta pre ponovnog pokušaja.",
    sessionExpired: "Sesija je istekla ili je opozvana. Zatražite novi kod pozivnice da biste nastavili.",
    accessActive: "Privatni pristup je aktivan",
    accessUncertain: "Pristup nije moguće proveriti",
    signOut: "Odjavite se",
    signingOut: "Odjavljivanje…",
    changeLanguage: "Promeni jezik",
    steps: ["Dobrodošlica", "Jezik", "Pozivnica"],
    footer: "Pažljivo predstavljeno. Korak po korak.",
  },
};
