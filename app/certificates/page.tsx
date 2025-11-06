import type { Metadata } from "next";

import { PageShell } from "../_components/page-shell";
import { CertificateSearch } from "../_components/certificate-search";
import { getRequestedLocale } from "../i18n/get-locale";
import { getMessages } from "../i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const meta = messages.certificates.metadata;
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function CertificatesPage() {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const copy = messages.certificates.page;

  return (
    <PageShell>
      <main className="container-responsive space-y-10 pt-14 pb-16">
        <header className="space-y-4 text-center md:text-left">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/60">
            {copy.badge}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {copy.heading}
          </h1>
          {copy.description && (
            <p className="text-base text-foreground/70 sm:text-lg">{copy.description}</p>
          )}
        </header>

        <CertificateSearch />
      </main>
    </PageShell>
  );
}
