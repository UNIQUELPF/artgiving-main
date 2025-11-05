import type { Metadata } from "next";

import { DonationCheckoutForm } from "../../_components/donation-checkout-form";
import { PageShell } from "../../_components/page-shell";
import { getRequestedLocale } from "../../i18n/get-locale";
import { getMessages } from "../../i18n/messages";

type DonationCheckoutPageProps = {
  searchParams: Promise<{
    project?: string;
  }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const meta = messages.donations.checkout.metadata;
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function DonationCheckoutPage({
  searchParams,
}: DonationCheckoutPageProps) {
  const params = await searchParams;
  const projectSlug = params.project;

  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const copy = messages.donations.checkout;

  return (
    <PageShell>
      <main className="mx-auto w-full max-w-6xl space-y-10 px-6 pt-14 pb-16 sm:px-8 lg:px-12">
        <header className="space-y-4 text-center md:text-left">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/60">
            {copy.badge}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {copy.heading}
          </h1>
          <p className="text-base text-foreground/70 sm:text-lg">
            {copy.description}
          </p>
        </header>

        <DonationCheckoutForm projectSlug={projectSlug} />
      </main>
    </PageShell>
  );
}
