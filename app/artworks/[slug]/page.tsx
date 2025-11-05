import Image from "next/image";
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

type ArtworkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return listArtworkSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata(
  { params }: ArtworkPageProps,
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
    title: `${artwork.title} - ${artwork.artist}`,
    description: artwork.description,
    openGraph: {
      title: `${artwork.title} - ${artwork.artist}`,
      description: artwork.meaning,
      images: [
        {
          url: artwork.heroImage,
          alt: `${artwork.title} by ${artwork.artist}`,
        },
      ],
    },
  };
}

export default async function ArtworkDetailPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const artwork = getArtworkBySlug(slug, locale);

  if (!artwork) {
    notFound();
  }

  const detailTexts = messages.artworks.detail;
  const statusLabel =
    artwork.status === "reserved"
      ? detailTexts.statusReserved
      : detailTexts.statusAvailable;
  const statusColor =
    artwork.status === "reserved"
      ? "bg-amber-500/20 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200"
      : "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300";
  const categoryLabels = getArtworkCategoryLabels(locale);

  return (
    <PageShell>
      <main>
        <div className="mx-auto w-full max-w-5xl px-6 pt-14 pb-16 sm:px-8 lg:px-12">
          <div className="mb-8 flex items-center gap-4 text-sm text-foreground/60">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-3 py-1.5 transition hover:border-foreground/40 hover:text-foreground"
            >
              {detailTexts.backHome}
            </Link>
            <Link
              href="/artworks"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/10 px-3 py-1.5 transition hover:border-foreground/30 hover:text-foreground"
            >
              {detailTexts.backGallery}
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,0.4fr)]">
            <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-background/70 shadow-[0_30px_70px_-45px_rgba(23,23,23,0.75)]">
              <div className="relative aspect-[4/3]">
                <Image
                  src={artwork.heroImage}
                  alt={`${artwork.title} - ${artwork.artist}`}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  priority
                />
                <span
                  className={`absolute left-6 top-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] ${statusColor}`}
                >
                  {statusLabel}
                </span>
              </div>
            </div>

            <aside className="flex flex-col gap-6 rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_30px_70px_-45px_rgba(23,23,23,0.55)] backdrop-blur">
              <div className="space-y-3">
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {artwork.title}
                </h1>
                <p className="text-lg text-foreground/80">{artwork.artist}</p>
                <p className="text-sm text-foreground/60">
                  {detailTexts.createdYearLabel} {artwork.year}
                </p>
              </div>

              <dl className="grid gap-4 text-sm text-foreground/70">
                <div>
                  <dt className="uppercase tracking-[0.22em] text-foreground/60">
                    {detailTexts.mediumLabel}
                  </dt>
                  <dd className="mt-1 text-foreground">{artwork.medium}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.22em] text-foreground/60">
                    {detailTexts.categoryLabel}
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {categoryLabels[artwork.category]}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.22em] text-foreground/60">
                    {detailTexts.dimensionsLabel}
                  </dt>
                  <dd className="mt-1 text-foreground">{artwork.dimensions}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.22em] text-foreground/60">
                    {detailTexts.philanthropyLabel}
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {artwork.status === "reserved"
                      ? detailTexts.philanthropyReserved
                      : detailTexts.philanthropyAvailable}
                  </dd>
                </div>
              </dl>

              <div className="space-y-4 rounded-2xl bg-foreground/[0.04] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.26em] text-foreground/60">
                  {detailTexts.summaryHeading}
                </p>
                <p className="text-base leading-relaxed text-foreground/80">
                  {artwork.description}
                </p>
              </div>

              <Link
                href={`/apply/${artwork.slug}`}
                className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                  artwork.status === "reserved"
                    ? "cursor-not-allowed bg-foreground/10 text-foreground/40"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
                aria-disabled={artwork.status === "reserved"}
              >
                {artwork.status === "reserved"
                  ? detailTexts.reservedCta
                  : detailTexts.applyCta}
              </Link>
            </aside>
          </div>

          <div className="mt-16 grid gap-12 rounded-3xl border border-foreground/10 bg-background/80 p-10 shadow-[0_35px_80px_-50px_rgba(23,23,23,0.65)] backdrop-blur md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                {detailTexts.backgroundHeading}
              </h2>
              <p className="text-base leading-relaxed text-foreground/80">
                {artwork.background}
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                {detailTexts.meaningHeading}
              </h2>
              <p className="text-base leading-relaxed text-foreground/80">
                {artwork.meaning}
              </p>
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
