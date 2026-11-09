"use client";

import { useEffect, useRef, useState } from "react";
import { dashboardMessages, documentIds, type DocumentId } from "@/lib/documents";
import type { Locale } from "@/lib/i18n";

export default function DocumentDashboard({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<DocumentId | null>(null);
  const detailHeading = useRef<HTMLHeadingElement>(null);
  const copy = dashboardMessages[locale];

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
        <p id="document-unavailable">{copy.unavailable}</p>
        {selected && (
          <button type="button" className="download-button" disabled aria-describedby="document-unavailable">{copy.download}</button>
        )}
      </section>

      <section className="document-collection" aria-labelledby="collection-title">
        <div>
          <p className="eyebrow">05</p>
          <h2 id="collection-title">{copy.collection}</h2>
          <p>{copy.collectionDescription}</p>
        </div>
        <div className="collection-actions">
          <button type="button" className="download-button" disabled aria-describedby="document-unavailable">{copy.combinedPdf}</button>
          <button type="button" className="download-button" disabled aria-describedby="document-unavailable">{copy.zip}</button>
        </div>
      </section>
      <p className="document-language-notice">{copy.languageNotice}</p>
    </div>
  );
}
