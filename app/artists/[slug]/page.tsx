import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getArtistBySlug,
  listArtistSlugs,
  listArtworksForArtist,
} from "../../lib/artists";
import { PageShell } from "../../_components/page-shell";
import { getRequestedLocale } from "../../i18n/get-locale";
import { getMessages } from "../../i18n/messages";

type ArtistPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return listArtistSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: ArtistPageProps,
): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const artist = getArtistBySlug(slug, locale);

  if (!artist) {
    return {
      title: messages.artists.detail.metadata.notFoundTitle,
    };
  }

  return {
    title: messages.artists.detail.metadata.title.replace("{name}", artist.name),
    description: artist.summary,
    openGraph: {
      title: artist.name,
      description: artist.summary,
      images: [
        {
          url: artist.avatar,
          alt: artist.name,
        },
      ],
    },
  };
}

export default async function ArtistDetailPage({ params }: ArtistPageProps) {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const artist = getArtistBySlug(slug, locale);

  if (!artist) {
    notFound();
  }

  const detail = messages.artists.detail;
  const artworks = listArtworksForArtist(artist.slug, locale);

  return (
    <PageShell>
      <main className="mx-auto w-full max-w-5xl px-6 pt-14 pb-16 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 text-sm text-foreground/60">
          <Link
            href="/artists"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-3 py-1.5 text-xs uppercase tracking-[0.3em] transition hover:border-foreground/40 hover:text-foreground"
          >
            {detail.backToList}
          </Link>
          <span className="rounded-full border border-foreground/15 px-3 py-1 text-xs uppercase tracking-[0.28em]">
            {artist.location}
          </span>
        </div>

        <section className="grid gap-12 rounded-3xl border border-foreground/10 bg-background/80 p-10 shadow-[0_35px_80px_-55px_rgba(23,23,23,0.65)] backdrop-blur lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)]">
          <div className="space-y-6 text-center lg:text-left">
            <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full border border-foreground/15 shadow-lg lg:mx-0">
              <Image
                src={artist.avatar}
                alt={artist.name}
                fill
                sizes="192px"
                className="object-cover"
                priority
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                {artist.name}
              </h1>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-foreground/60">
                {artist.title}
              </p>
              <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {artist.disciplines.map((discipline) => (
                  <span
                    key={discipline}
                    className="rounded-full border border-foreground/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-foreground/60"
                  >
                    {discipline}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              {artist.summary}
            </p>
            <div className="space-y-2 text-sm text-foreground/60">
              {artist.contactEmail ? (
                <p>
                  {detail.contactEmailLabel}
                  <a
                    href={`mailto:${artist.contactEmail}`}
                    className="underline underline-offset-4 transition hover:text-foreground"
                  >
                    {artist.contactEmail}
                  </a>
                </p>
              ) : null}
              {artist.website ? (
                <p>
                  {detail.websiteLabel}
                  <a
                    href={artist.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition hover:text-foreground"
                  >
                    {artist.website}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{detail.biographyHeading}</h2>
              <div className="space-y-4 text-base leading-relaxed text-foreground/80">
                {artist.biography.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{detail.highlightsHeading}</h2>
              <ul className="space-y-2 text-sm text-foreground/80">
                {artist.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-2xl border border-foreground/10 bg-background/70 px-4 py-3"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>

        <section className="mt-16 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-foreground">{detail.artworksHeading}</h2>
            <Link
              href="/artworks"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 transition hover:text-foreground"
            >
              {detail.backToGallery}
              <span aria-hidden>→</span>
            </Link>
          </div>
          {artworks.length === 0 ? (
            <p className="text-sm text-foreground/60">{detail.emptyArtworks}</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {artworks.map((artwork) => (
                <Link
                  key={artwork.id}
                  href={`/artworks/${artwork.slug}`}
                  className="group overflow-hidden rounded-3xl border border-foreground/10 bg-background/80 shadow-[0_25px_60px_-40px_rgba(23,23,23,0.55)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_35px_70px_-45px_rgba(23,23,23,0.65)]"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={artwork.heroImage}
                      alt={artwork.title}
                      fill
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-2 px-6 py-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-foreground/50">
                      {artwork.year} · {artwork.medium}
                    </p>
                    <p className="text-lg font-semibold text-foreground">
                      {artwork.title}
                    </p>
                    <p className="text-sm text-foreground/70">{artwork.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </PageShell>
  );
}
