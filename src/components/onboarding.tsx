"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { languages, messages, type Locale } from "@/lib/i18n";
import { dashboardMessages } from "@/lib/documents";
import DocumentDashboard from "@/components/document-dashboard";

type Step = "welcome" | "language" | "invitation" | "documents";
const steps: Step[] = ["welcome", "language", "invitation", "documents"];

export default function Onboarding({
  initiallyAuthorized,
  hasSessionCookie = false,
  accessUnavailable = false,
}: {
  initiallyAuthorized: boolean;
  hasSessionCookie?: boolean;
  accessUnavailable?: boolean;
}) {
  const [authorized, setAuthorized] = useState(initiallyAuthorized);
  const [step, setStep] = useState<Step>(
    initiallyAuthorized ? "documents" : hasSessionCookie ? "invitation" : "welcome",
  );
  const [locale, setLocale] = useState<Locale>("en");
  const [christmasMode, setChristmasMode] = useState(false);
  const [invitationCode, setInvitationCode] = useState("");
  const [accessError, setAccessError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(
    hasSessionCookie && !initiallyAuthorized && !accessUnavailable,
  );
  const heading = useRef<HTMLHeadingElement>(null);
  const copy = messages[locale];
  const dashboardCopy = dashboardMessages[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (step !== "welcome") heading.current?.focus();
  }, [step]);

  async function redeemInvitation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setAccessError("");

    try {
      const response = await fetch("/api/access/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: invitationCode.trim() }),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        setAccessError(
          result.error === "too_many_attempts"
            ? copy.tooManyAttempts
            : result.error === "access_unavailable"
              ? copy.accessUnavailable
              : copy.invalidInvitation,
        );
        return;
      }

      setInvitationCode("");
      setSessionExpired(false);
      setAuthorized(true);
      setStep("documents");
    } catch {
      setAccessError(copy.accessUnavailable);
    } finally {
      setSubmitting(false);
    }
  }

  async function signOut() {
    setSubmitting(true);
    setAccessError("");

    try {
      const response = await fetch("/api/access/logout", { method: "POST" });
      if (!response.ok) {
        setAccessError(copy.accessUnavailable);
        return;
      }
      setAuthorized(false);
      setStep("invitation");
    } catch {
      setAccessError(copy.accessUnavailable);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="portfolio-shell" data-theme={christmasMode ? "christmas" : "classic"}>
      <header className="portfolio-header">
        <span className="brand"><span className="brand-mark" aria-hidden="true">ap.</span>{copy.brand}</span>
        <div className="header-controls">
          <button
            type="button"
            className="theme-toggle"
            aria-label={copy.christmasMode}
            aria-pressed={christmasMode}
            title={copy.christmasMode}
            onClick={() => setChristmasMode((enabled) => !enabled)}
          >
            <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
              <path d="m16 3 1.2 2.4 2.7.4-2 1.9.5 2.7L16 9.1l-2.4 1.3.5-2.7-2-1.9 2.7-.4Z" className="tree-star" />
              <path d="m16 10 6 7h-3l6 7H7l6-7h-3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M16 24v5m-3 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="14" cy="19" r="1" fill="currentColor" />
              <circle cx="18" cy="22" r="1" fill="currentColor" />
            </svg>
          </button>
          <span className="header-note" aria-hidden="true">{locale.toUpperCase()}</span>
        </div>
      </header>

      <main className="onboarding-main">
        <div className="ambient-orbit" aria-hidden="true" />
        <section className={`onboarding-panel ${step === "language" ? "language-panel" : ""} ${step === "documents" ? "dashboard-panel" : ""}`} aria-labelledby="screen-title">
          <div key={step} className="screen-content">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 id="screen-title" ref={heading} tabIndex={-1}>
              {step === "welcome" ? copy.welcome : step === "language" ? copy.languageTitle : step === "documents" ? dashboardCopy.title : copy.accessTitle}
            </h1>
            <p className="introduction">
              {step === "welcome" ? copy.introduction : step === "language" ? copy.languageDescription : step === "documents" ? dashboardCopy.description : copy.accessDescription}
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
                        setStep(authorized ? "documents" : "invitation");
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
                <form className="invitation-form" onSubmit={redeemInvitation}>
                  <label htmlFor="invitation-code">{copy.invitationLabel}</label>
                  {sessionExpired && <p className="access-error" role="status">{copy.sessionExpired}</p>}
                  {accessUnavailable && <p className="access-error" role="alert">{copy.accessUnavailable}</p>}
                  <input
                    id="invitation-code"
                    name="code"
                    type="text"
                    autoComplete="one-time-code"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={43}
                    required
                    value={invitationCode}
                    onChange={(event) => setInvitationCode(event.target.value)}
                    placeholder={copy.invitationPlaceholder}
                    aria-describedby={accessError ? "invitation-error" : undefined}
                    disabled={submitting || accessUnavailable}
                  />
                  {accessError && <p id="invitation-error" className="access-error" role="alert">{accessError}</p>}
                  <button type="submit" className="primary-button" disabled={submitting || accessUnavailable}>
                    {submitting ? copy.invitationSubmitting : copy.invitationSubmit}<span aria-hidden="true">↗</span>
                  </button>
                </form>
                <button className="text-button" onClick={() => setStep("language")}>← {copy.changeLanguage}</button>
              </>
            )}
            {step === "documents" && (
              <>
                <DocumentDashboard locale={locale} />
                {accessError && <p className="access-error" role="alert">{accessError}</p>}
                <div className="dashboard-navigation">
                  <button type="button" className="text-button" onClick={() => setStep("invitation")}>← {copy.back}</button>
                  <button type="button" className="text-button" onClick={() => setStep("language")}>{copy.changeLanguage}</button>
                  {authorized && (
                    <button type="button" className="text-button" onClick={signOut} disabled={submitting}>
                      {submitting ? copy.signingOut : copy.signOut}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <ol className="step-indicator" aria-label={copy.brand}>
          {steps.map((item, index) => (
            <li key={item} aria-current={step === item ? "step" : undefined} className={step === item ? "current-step" : ""}>
              <span className="step-dot" aria-hidden="true" />{item === "documents" ? dashboardCopy.step : copy.steps[index]}
            </li>
          ))}
        </ol>
        <p>{copy.footer}</p>
      </footer>
    </div>
  );
}
