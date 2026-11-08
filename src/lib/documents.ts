import type { Locale } from "@/lib/i18n";

export const documentIds = ["cv", "diploma", "transcript", "references"] as const;
export type DocumentId = (typeof documentIds)[number];

type DocumentCopy = {
  title: string;
  description: string;
};

type DashboardCopy = {
  title: string;
  description: string;
  openDashboard: string;
  step: string;
  preview: string;
  unavailable: string;
  download: string;
  collection: string;
  collectionDescription: string;
  combinedPdf: string;
  zip: string;
  languageNotice: string;
  documents: Record<DocumentId, DocumentCopy>;
};

export const dashboardMessages: Record<Locale, DashboardCopy> = {
  en: {
    title: "The story, on paper.",
    description: "Explore my experience, education, and professional references.",
    openDashboard: "Explore dashboard preview",
    step: "Documents",
    preview: "Dashboard preview",
    unavailable: "No file has been uploaded. Viewing and downloading will become available after private invitation access is implemented.",
    download: "Download PDF",
    collection: "The complete application.",
    collectionDescription: "All four document categories, together in one convenient collection.",
    combinedPdf: "Combined PDF",
    zip: "All files as ZIP",
    languageNotice: "The selected language changes the interface only. Each document's original language will be shown when files are available.",
    documents: {
      cv: { title: "CV", description: "A concise overview of my experience, skills, and professional journey." },
      diploma: { title: "Diploma", description: "My qualification and the foundation of my education." },
      transcript: { title: "Transcript of records", description: "An overview of completed courses and academic results." },
      references: { title: "Work references", description: "Employment reports and references from my professional experience." },
    },
  },
  de: {
    title: "Meine Geschichte, auf Papier.",
    description: "Entdecken Sie meine Erfahrung, Ausbildung und beruflichen Referenzen.",
    openDashboard: "Dokumentenübersicht ansehen",
    step: "Dokumente",
    preview: "Vorschau der Dokumentenübersicht",
    unavailable: "Es wurde noch keine Datei hochgeladen. Ansicht und Download werden nach der Umsetzung des privaten Einladungszugangs verfügbar.",
    download: "PDF herunterladen",
    collection: "Die vollständige Bewerbung.",
    collectionDescription: "Alle vier Dokumentkategorien in einer praktischen Sammlung.",
    combinedPdf: "Zusammengefasstes PDF",
    zip: "Alle Dateien als ZIP",
    languageNotice: "Die gewählte Sprache ändert nur die Oberfläche. Die Originalsprache jedes Dokuments wird angezeigt, sobald Dateien verfügbar sind.",
    documents: {
      cv: { title: "Lebenslauf", description: "Ein kompakter Überblick über meine Erfahrung, Fähigkeiten und meinen beruflichen Weg." },
      diploma: { title: "Abschlusszeugnis", description: "Meine Qualifikation und die Grundlage meiner Ausbildung." },
      transcript: { title: "Notenübersicht", description: "Ein Überblick über abgeschlossene Kurse und Studienleistungen." },
      references: { title: "Arbeitszeugnisse", description: "Berichte und Referenzen aus meiner beruflichen Tätigkeit." },
    },
  },
  it: {
    title: "La mia storia, su carta.",
    description: "Scoprite le mie esperienze, la formazione e le referenze professionali.",
    openDashboard: "Esplora l'anteprima dei documenti",
    step: "Documenti",
    preview: "Anteprima dei documenti",
    unavailable: "Nessun file è stato caricato. La visualizzazione e il download saranno disponibili dopo l'implementazione dell'accesso privato su invito.",
    download: "Scarica PDF",
    collection: "La candidatura completa.",
    collectionDescription: "Tutte e quattro le categorie di documenti in un'unica raccolta.",
    combinedPdf: "PDF unico",
    zip: "Tutti i file in ZIP",
    languageNotice: "La lingua selezionata modifica solo l'interfaccia. La lingua originale di ogni documento sarà indicata quando i file saranno disponibili.",
    documents: {
      cv: { title: "CV", description: "Una sintesi delle mie esperienze, competenze e del mio percorso professionale." },
      diploma: { title: "Diploma", description: "La mia qualifica e le basi della mia formazione." },
      transcript: { title: "Certificato degli esami", description: "Una panoramica dei corsi completati e dei risultati accademici." },
      references: { title: "Referenze lavorative", description: "Relazioni e referenze delle mie esperienze professionali." },
    },
  },
  ru: {
    title: "Моя история на бумаге.",
    description: "Узнайте о моём опыте, образовании и профессиональных рекомендациях.",
    openDashboard: "Посмотреть раздел документов",
    step: "Документы",
    preview: "Предварительный просмотр раздела",
    unavailable: "Файлы ещё не загружены. Просмотр и скачивание станут доступны после реализации закрытого доступа по приглашению.",
    download: "Скачать PDF",
    collection: "Полный пакет документов.",
    collectionDescription: "Все четыре категории документов в одной удобной подборке.",
    combinedPdf: "Объединённый PDF",
    zip: "Все файлы в ZIP",
    languageNotice: "Выбранный язык меняет только интерфейс. Язык оригинала каждого документа будет указан, когда файлы станут доступны.",
    documents: {
      cv: { title: "Резюме", description: "Краткий обзор моего опыта, навыков и профессионального пути." },
      diploma: { title: "Диплом", description: "Моя квалификация и основа моего образования." },
      transcript: { title: "Выписка с оценками", description: "Обзор пройденных курсов и академических результатов." },
      references: { title: "Рекомендации с работы", description: "Отчёты и рекомендации по результатам моей профессиональной деятельности." },
    },
  },
  sr: {
    title: "Moja priča, na papiru.",
    description: "Istražite moje iskustvo, obrazovanje i profesionalne preporuke.",
    openDashboard: "Pogledajte pregled dokumenata",
    step: "Dokumenti",
    preview: "Pregled kontrolne table",
    unavailable: "Nijedna datoteka još nije otpremljena. Pregled i preuzimanje biće dostupni nakon uvođenja privatnog pristupa putem pozivnice.",
    download: "Preuzmi PDF",
    collection: "Kompletna prijava.",
    collectionDescription: "Sve četiri kategorije dokumenata u jednoj praktičnoj zbirci.",
    combinedPdf: "Objedinjeni PDF",
    zip: "Sve datoteke kao ZIP",
    languageNotice: "Izabrani jezik menja samo interfejs. Izvorni jezik svakog dokumenta biće prikazan kada datoteke budu dostupne.",
    documents: {
      cv: { title: "CV", description: "Sažet pregled mog iskustva, veština i profesionalnog puta." },
      diploma: { title: "Diploma", description: "Moja kvalifikacija i osnova mog obrazovanja." },
      transcript: { title: "Prepis ocena", description: "Pregled završenih kurseva i akademskih rezultata." },
      references: { title: "Preporuke sa posla", description: "Izveštaji i preporuke iz mog profesionalnog iskustva." },
    },
  },
};
