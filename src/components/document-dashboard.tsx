"use client";

import { useEffect, useRef, useState } from "react";
import { dashboardMessages, documentIds, type AvailableDocument, type DocumentId } from "@/lib/documents";
import type { Locale } from "@/lib/i18n";

export default function DocumentDashboard({
  locale,
  onSessionEnded,
}: {
  locale: Locale;
  onSessionEnded: () => void;
}) {
  const [selected, setSelected] = useState<DocumentId | null>(null);
  const [documents, setDocuments] = useState<AvailableDocument[] | null>(null);
  const [error, setError] = useState<"session" | "unavailable" | null>(null);
  const detailHeading = useRef<HTMLHeadingElement>(null);
  const copy = dashboardMessages[locale];
  const selectedDocument = documents?.find((document) => document.id === selected);

  useEffect(() => {
    const controller = new AbortController();
    async function loadDocuments() {
      try {
        const response = await fetch("/api/documents", { cache: "no-store", signal: controller.signal });
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          setError("session");
          onSessionEnded();
          return;
        }
        if (!response.ok) throw new Error("Document listing failed");
        const result: { documents: AvailableDocument[] } = await response.json();
        setDocuments(result.documents);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Could not load documents:", error);
          setError("unavailable");
        }
      }
    }
    void loadDocuments();
    return () => controller.abort();
  }, [onSessionEnded]);

  useEffect(() => {
    if (selected) detailHeading.current?.focus();
  }, [selected]);

  return (
    <div className="document-dashboard">
      <p className="dashboard-badge">{copy.dashboardLabel}</p>
      <div className="document-grid">
        {documentIds.map((id, index) => (
          <button
            key={id}
            type="button"
            className="document-card"
            aria-pressed={selected === id}
            aria-controls="document-detail"
            onClick={() => setSelected(id)}
          >
            <span className="document-card-top">
              <span className="document-number" aria-hidden="true">0{index + 1}</span>
              <svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true">
                <path d="M5 2h12l6 6v22H5V2Z M17 2v7h6 M9 15h10 M9 20h10 M9 25h6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="document-card-title">{copy.documents[id].title}</span>
            <span className="document-card-description">{copy.documents[id].description}</span>
            <span className="document-card-bottom"><span>PDF</span><span aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>

      <section id="document-detail" className="document-detail" aria-labelledby={selected ? "document-detail-title" : undefined}>
        {selected && (
          <h2 id="document-detail-title" ref={detailHeading} tabIndex={-1}>{copy.documents[selected].title}</h2>
        )}
        {error ? (
          <p role="alert">{error === "session" ? copy.sessionEnded : copy.loadError}</p>
        ) : !documents ? (
          <p role="status">{copy.loading}</p>
        ) : selected && !selectedDocument ? (
          <p>{copy.unavailable}</p>
        ) : selectedDocument ? (
          <>
            <p>{copy.documentLanguage}: {new Intl.DisplayNames([locale], { type: "language" }).of(selectedDocument.language) ?? selectedDocument.language}</p>
            <div className="document-actions">
              <a className="download-button" href={`/api/documents/${selectedDocument.id}?view=inline`} target="_blank" rel="noopener noreferrer">{copy.previewPdf}</a>
              <a className="download-button" href={`/api/documents/${selectedDocument.id}`} download>{copy.download}</a>
            </div>
          </>
        ) : null}
      </section>

      <section className="document-collection" aria-labelledby="collection-title">
        <div>
          <p className="eyebrow">05</p>
          <h2 id="collection-title">{copy.collection}</h2>
          <p>{copy.collectionDescription}</p>
        </div>
        <div className="collection-actions">
          {documents?.length === documentIds.length ? (
            <>
              <a className="download-button" href="/api/documents/combined" download>{copy.combinedPdf}</a>
              <a className="download-button" href="/api/documents/zip" download>{copy.zip}</a>
            </>
          ) : (
            <p>{!documents ? (error === "session" ? copy.sessionEnded : error ? copy.loadError : copy.loading) : copy.bundleUnavailable}</p>
          )}
        </div>
      </section>
      <p className="document-language-notice">{copy.languageNotice}</p>
    </div>
  );
}
