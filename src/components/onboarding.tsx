"use client";

import { useEffect, useRef, useState } from "react";
import { languages, messages, type Locale } from "@/lib/i18n";

type Step = "welcome" | "language" | "invitation";
const steps: Step[] = ["welcome", "language", "invitation"];

export default function Onboarding() {
  const [step, setStep] = useState<Step>("welcome");
  const [locale, setLocale] = useState<Locale>("en");
  const heading = useRef<HTMLHeadingElement>(null);
  const copy = messages[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (step !== "welcome") heading.current?.focus();
  }, [step]);

  return (
    <div className="portfolio-shell">
      <header className="portfolio-header">
        <span className="brand"><span className="brand-mark" aria-hidden="true">ap.</span>{copy.brand}</span>
        <span className="header-note" aria-hidden="true">{locale.toUpperCase()}</span>
      </header>

      <main className="onboarding-main">
        <div className="ambient-orbit" aria-hidden="true" />
        <section className={`onboarding-panel ${step === "language" ? "language-panel" : ""}`} aria-labelledby="screen-title">
          <div key={step} className="screen-content">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 id="screen-title" ref={heading} tabIndex={-1}>
              {step === "welcome" ? copy.welcome : step === "language" ? copy.languageTitle : copy.accessTitle}
            </h1>
            <p className="introduction">
              {step === "welcome" ? copy.introduction : step === "language" ? copy.languageDescription : copy.accessDescription}
            </p>

            {step === "welcome" && (
              <button className="primary-button" onClick={() => setStep("language")}>
                {copy.begin}<span aria-hidden="true">↗</span>
              </button>
            )}

            {step === "language" && (
              <>
                <div className="language-list">
                  {languages.map((language) => (
                    <button
                      className="language-button"
                      key={language.code}
                      lang={language.code}
                      onClick={() => {
                        setLocale(language.code);
                        setStep("invitation");
                      }}
                    >
                      <span className="language-code" aria-hidden="true">{language.code.toUpperCase()}</span>
                      <span className="language-name">{language.name}</span>
                      <span className="language-translation" lang="en">{language.english}</span>
                      <span className="language-arrow" aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
                <button className="text-button" onClick={() => setStep("welcome")}>← {copy.back}</button>
              </>
            )}

            {step === "invitation" && (
              <>
                <p className="preview-notice">{copy.previewNotice}</p>
                <button className="text-button" onClick={() => setStep("language")}>← {copy.changeLanguage}</button>
              </>
            )}
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <ol className="step-indicator" aria-label={copy.brand}>
          {steps.map((item, index) => (
            <li key={item} aria-current={step === item ? "step" : undefined} className={step === item ? "current-step" : ""}>
              <span className="step-dot" aria-hidden="true" />{copy.steps[index]}
            </li>
          ))}
        </ol>
        <p>{copy.footer}</p>
      </footer>
    </div>
  );
}
