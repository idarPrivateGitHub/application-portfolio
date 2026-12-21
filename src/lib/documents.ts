import type { Locale } from "@/lib/i18n";

export const documentIds = ["cv", "diploma", "transcript", "references"] as const;
export type DocumentId = (typeof documentIds)[number];
export type AvailableDocument = { id: DocumentId; language: string };

type DocumentCopy = {
  title: string;
  description: string;
};

type DashboardCopy = {
  title: string;
  description: string;
  step: string;
  dashboardLabel: string;
  unavailable: string;
  loading: string;
  loadError: string;
  sessionEnded: string;
  documentLanguage: string;
  previewPdf: string;
  bundleUnavailable: string;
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
    step: "Documents",
    dashboardLabel: "Document dashboard",
    unavailable: "This document is not available yet.",
    loading: "Checking documents…",
    loadError: "Documents are temporarily unavailable. Please try again later.",
    sessionEnded: "Your session has expired or been revoked. Refresh the page to request a new invitation.",
    documentLanguage: "Document language",
    previewPdf: "View PDF (opens a new tab)",
    bundleUnavailable: "Complete downloads become available when all four documents are uploaded.",
    download: "Download PDF",
    collection: "The complete application.",
    collectionDescription: "All four document categories, together in one convenient collection.",
    combinedPdf: "Combined PDF",
    zip: "All files as ZIP",
    languageNotice: "The selected language changes the interface only; documents remain in their original languages.",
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
    step: "Dokumente",
    dashboardLabel: "Dokumentenübersicht",
    unavailable: "Dieses Dokument ist noch nicht verfügbar.",
    loading: "Dokumente werden geprüft …",
    loadError: "Die Dokumente sind vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut.",
    sessionEnded: "Ihre Sitzung ist abgelaufen oder wurde widerrufen. Aktualisieren Sie die Seite, um eine neue Einladung anzufordern.",
    documentLanguage: "Dokumentsprache",
    previewPdf: "PDF ansehen (öffnet einen neuen Tab)",
    bundleUnavailable: "Die vollständigen Downloads sind verfügbar, sobald alle vier Dokumente hochgeladen wurden.",
    download: "PDF herunterladen",
    collection: "Die vollständige Bewerbung.",
    collectionDescription: "Alle vier Dokumentkategorien in einer praktischen Sammlung.",
    combinedPdf: "Zusammengefasstes PDF",
    zip: "Alle Dateien als ZIP",
    languageNotice: "Die gewählte Sprache ändert nur die Oberfläche; die Dokumente bleiben in ihren Originalsprachen.",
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
    step: "Documenti",
    dashboardLabel: "Documenti",
    unavailable: "Questo documento non è ancora disponibile.",
    loading: "Verifica dei documenti…",
    loadError: "I documenti sono temporaneamente non disponibili. Riprova più tardi.",
    sessionEnded: "La sessione è scaduta o è stata revocata. Aggiorna la pagina per richiedere un nuovo invito.",
    documentLanguage: "Lingua del documento",
    previewPdf: "Visualizza PDF (apre una nuova scheda)",
    bundleUnavailable: "I download completi saranno disponibili quando tutti e quattro i documenti saranno caricati.",
    download: "Scarica PDF",
    collection: "La candidatura completa.",
    collectionDescription: "Tutte e quattro le categorie di documenti in un'unica raccolta.",
    combinedPdf: "PDF unico",
    zip: "Tutti i file in ZIP",
    languageNotice: "La lingua selezionata modifica solo l'interfaccia; i documenti rimangono nelle loro lingue originali.",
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
    step: "Документы",
    dashboardLabel: "Раздел документов",
    unavailable: "Этот документ пока недоступен.",
    loading: "Проверка документов…",
    loadError: "Документы временно недоступны. Попробуйте позже.",
    sessionEnded: "Срок действия сеанса истёк или он был отозван. Обновите страницу, чтобы запросить новое приглашение.",
    documentLanguage: "Язык документа",
    previewPdf: "Открыть PDF (в новой вкладке)",
    bundleUnavailable: "Полный пакет будет доступен после загрузки всех четырёх документов.",
    download: "Скачать PDF",
    collection: "Полный пакет документов.",
    collectionDescription: "Все четыре категории документов в одной удобной подборке.",
    combinedPdf: "Объединённый PDF",
    zip: "Все файлы в ZIP",
    languageNotice: "Выбранный язык меняет только интерфейс; документы остаются на языке оригинала.",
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
    step: "Dokumenti",
    dashboardLabel: "Dokumenti",
    unavailable: "Ovaj dokument još nije dostupan.",
    loading: "Provera dokumenata…",
    loadError: "Dokumenti su privremeno nedostupni. Pokušajte ponovo kasnije.",
    sessionEnded: "Sesija je istekla ili je opozvana. Osvežite stranicu da biste zatražili novu pozivnicu.",
    documentLanguage: "Jezik dokumenta",
    previewPdf: "Pogledajte PDF (otvara novi tab)",
    bundleUnavailable: "Kompletna preuzimanja biće dostupna kada se otpreme sva četiri dokumenta.",
    download: "Preuzmi PDF",
    collection: "Kompletna prijava.",
    collectionDescription: "Sve četiri kategorije dokumenata u jednoj praktičnoj zbirci.",
    combinedPdf: "Objedinjeni PDF",
    zip: "Sve datoteke kao ZIP",
    languageNotice: "Izabrani jezik menja samo interfejs; dokumenti ostaju na izvornim jezicima.",
    documents: {
      cv: { title: "CV", description: "Sažet pregled mog iskustva, veština i profesionalnog puta." },
      diploma: { title: "Diploma", description: "Moja kvalifikacija i osnova mog obrazovanja." },
      transcript: { title: "Prepis ocena", description: "Pregled završenih kurseva i akademskih rezultata." },
      references: { title: "Preporuke sa posla", description: "Izveštaji i preporuke iz mog profesionalnog iskustva." },
    },
  },
};
