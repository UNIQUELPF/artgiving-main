'use client';

import { useMemo, useState } from "react";

import {
  findCertificateByNumber,
  listCertificates,
  type Certificate,
} from "../lib/certificates";
import { useLocale } from "../i18n/locale-context";
import { useTranslations } from "../i18n/use-translations";
import type { Messages } from "../i18n/messages";

type SearchState =
  | { status: "idle" }
  | { status: "not-found"; query: string }
  | { status: "success"; certificate: Certificate };

type SearchCopy = Messages["certificates"]["search"];

type SearchResultProps = {
  state: SearchState;
  copy: SearchCopy;
};

export function CertificateSearch() {
  const locale = useLocale();
  const copy = useTranslations<SearchCopy>((messages) => messages.certificates.search);

  const [query, setQuery] = useState("");
  const [state, setState] = useState<SearchState>({ status: "idle" });

  const recentCertificates = useMemo(
    () => listCertificates(locale).slice(0, 3),
    [locale],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setState({ status: "idle" });
      return;
    }

    const certificate = findCertificateByNumber(trimmed, locale);
    if (!certificate) {
      setState({ status: "not-found", query: trimmed });
      return;
    }
    setState({ status: "success", certificate });
  };

  return (
    <div className="space-y-10">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_35px_90px_-60px_rgba(23,23,23,0.7)] backdrop-blur"
      >
        <div className="space-y-2">
          <label
            htmlFor="certificate-number"
            className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground/60"
          >
            {copy.label}
          </label>
          <p className="text-sm text-foreground/60">{copy.hint}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <input
            id="certificate-number"
            name="certificate-number"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.placeholder}
            className="flex-1 rounded-full border border-foreground/15 bg-background px-5 py-3 text-sm text-foreground transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90"
          >
            {copy.button}
          </button>
        </div>
      </form>

      <SearchResult state={state} copy={copy} />

      <section className="space-y-4 rounded-3xl border border-foreground/10 bg-background/70 p-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground/60">
          {copy.recentHeading}
        </h2>
        <ul className="grid gap-4 text-sm text-foreground/70 sm:grid-cols-3">
          {recentCertificates.map((certificate) => (
            <li
              key={certificate.certificateNumber}
              className="rounded-2xl border border-foreground/10 bg-background/80 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
                {certificate.certificateNumber}
              </p>
              <p className="mt-2 font-semibold text-foreground">
                {certificate.title}
              </p>
              <p className="mt-1 text-xs text-foreground/60">
                {copy.recentHolderLabel}
                {certificate.holderName}
              </p>
              <p className="text-xs text-foreground/60">
                {copy.recentIssuedLabel}
                {certificate.issuedAt}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function SearchResult({ state, copy }: SearchResultProps) {
  if (state.status === "idle") {
    return (
      <div className="rounded-3xl border border-dashed border-foreground/20 bg-background/60 p-8 text-sm text-foreground/60">
        {copy.idleMessage}
      </div>
    );
  }

  if (state.status === "not-found") {
    return (
      <div className="rounded-3xl border border-rose-400/40 bg-rose-400/15 p-8 text-sm text-rose-900 dark:text-rose-100">
        {copy.notFoundMessage.replace("{query}", state.query)}
      </div>
    );
  }

  const certificate = state.certificate;
  return (
    <div className="space-y-6 rounded-3xl border border-foreground/10 bg-background/80 p-10 shadow-[0_35px_90px_-60px_rgba(23,23,23,0.7)] backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-foreground/50">
            {copy.details.numberLabel}
          </p>
          <h2 className="text-2xl font-semibold text-foreground">
            {certificate.certificateNumber}
          </h2>
        </div>
        <span
          className="rounded-full border border-foreground/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-foreground/60"
          aria-label={`${copy.details.levelLabel}: ${certificate.level}`}
        >
          {certificate.level}
        </span>
      </div>
      <div className="space-y-4 text-sm text-foreground/70">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
            {copy.details.titleLabel}
          </p>
          <p className="mt-1 text-base text-foreground">{certificate.title}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
              {copy.details.holderLabel}
            </p>
            <p className="mt-1">{certificate.holderName}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
              {copy.details.issuedByLabel}
            </p>
            <p className="mt-1">{certificate.issuedBy}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
              {copy.details.issuedAtLabel}
            </p>
            <p className="mt-1">{certificate.issuedAt}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
              {copy.details.relatedEventLabel}
            </p>
            <p className="mt-1">{certificate.relatedEvent}</p>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
            {copy.details.descriptionLabel}
          </p>
          <p className="mt-1 leading-relaxed text-foreground/80">
            {certificate.description}
          </p>
        </div>
      </div>
    </div>
  );
}
