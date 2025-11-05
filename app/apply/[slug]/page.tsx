import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  getArtworkBySlug,
  getArtworkCategoryLabels,
  listArtworkSlugs,
} from "../../lib/artworks";
import { PageShell } from "../../_components/page-shell";
import { getRequestedLocale } from "../../i18n/get-locale";
import { getMessages } from "../../i18n/messages";

type ApplyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return listArtworkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: ApplyPageProps,
): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const artwork = getArtworkBySlug(slug, locale);

  if (!artwork) {
    return {
      title: messages.artworks.metadata.notFoundTitle,
    };
  }

  return {
    title: messages.artworks.apply.metadataTitle.replace("{title}", artwork.title),
    description: messages.artworks.apply.metadataDescription,
  };
}

export default async function ArtworkApplyPage({ params }: ApplyPageProps) {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const artwork = getArtworkBySlug(slug, locale);

  if (!artwork) {
    notFound();
  }

  const applyTexts = messages.artworks.apply;
  const categoryLabels = getArtworkCategoryLabels(locale);
  const summaryLine = applyTexts.summaryLine
    .replace("{artist}", artwork.artist)
    .replace("{year}", artwork.year)
    .replace("{medium}", artwork.medium)
    .replace("{category}", categoryLabels[artwork.category]);

  const isReserved = artwork.status === "reserved";

  return (
    <PageShell>
      <main>
        <div className="mx-auto w-full max-w-3xl px-6 pt-14 pb-16 sm:px-8 lg:px-12">
          <div className="mb-8 flex items-center gap-4 text-sm text-foreground/60">
            <Link
              href={`/artworks/${artwork.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-3 py-1.5 transition hover:border-foreground/40 hover:text-foreground"
            >
              {applyTexts.backToArtwork}
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/10 px-3 py-1.5 transition hover:border-foreground/30 hover:text-foreground"
            >
              {applyTexts.backHome}
            </Link>
          </div>

          <div className="space-y-6 rounded-3xl border border-foreground/10 bg-background/85 p-10 shadow-[0_35px_80px_-50px_rgba(23,23,23,0.6)] backdrop-blur">
            <div className="space-y-2 text-center md:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-foreground/60">
                {applyTexts.sectionLabel}
              </p>
              <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
                {applyTexts.title.replace("{title}", artwork.title)}
              </h1>
              <p className="text-base text-foreground/70">{summaryLine}</p>
            </div>

            {isReserved ? (
              <div className="space-y-4 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 text-amber-900 dark:text-amber-100">
                <p className="text-lg font-semibold">{applyTexts.reservedTitle}</p>
                <p className="text-sm leading-relaxed">
                  {applyTexts.reservedDescription.replace("{title}", artwork.title)}
                </p>
                <Link
                  href="/artworks"
                  className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                >
                  {applyTexts.reservedLink}
                </Link>
              </div>
            ) : (
              <form className="space-y-6">
                <p className="text-sm text-foreground/70">{applyTexts.formIntro}</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="text-sm font-medium text-foreground/80">
                    {applyTexts.nameLabel}
                    <input
                      type="text"
                      name="name"
                      placeholder={applyTexts.namePlaceholder}
                      className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
                      required
                    />
                  </label>
                  <label className="text-sm font-medium text-foreground/80">
                    {applyTexts.contactLabel}
                    <input
                      type="text"
                      name="contact"
                      placeholder={applyTexts.contactPlaceholder}
                      className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
                      required
                    />
                  </label>
                </div>
                <label className="block text-sm font-medium text-foreground/80">
                  {applyTexts.messageLabel}
                  <textarea
                    name="message"
                    placeholder={applyTexts.messagePlaceholder}
                    rows={4}
                    className="mt-2 w-full resize-none rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90 md:w-auto"
                >
                  {applyTexts.submitCta}
                </button>
                <p className="text-xs text-foreground/50">{applyTexts.formNote}</p>
              </form>
            )}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
