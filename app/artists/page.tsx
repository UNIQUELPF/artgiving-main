import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { PageShell } from "../_components/page-shell";
import { listArtists } from "../lib/artists";
import { getRequestedLocale } from "../i18n/get-locale";
import { getMessages } from "../i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const meta = messages.artists.list.metadata;
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function ArtistsIndexPage() {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const copy = messages.artists.list;
  const artists = listArtists(locale);

  return (
    <PageShell>
      <main className="mx-auto w-full max-w-6xl px-6 pt-14 pb-16 sm:px-8 lg:px-12">
        <div className="space-y-4 text-center md:text-left">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/60">
            {copy.badge}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {copy.heading}
          </h1>
          <p className="text-base text-foreground/70 sm:text-lg">
            {copy.description}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {artists.map((artist) => (
            <article
              key={artist.id}
              className="group flex flex-col gap-6 rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_25px_60px_-40px_rgba(23,23,23,0.55)] backdrop-blur transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_35px_70px_-45px_rgba(23,23,23,0.65)]"
            >
              <Link
                href={`/artists/${artist.slug}`}
                className="relative mx-auto block h-48 w-48 overflow-hidden rounded-full border border-foreground/10 shadow-lg transition duration-500 group-hover:scale-[1.02]"
              >
                <Image
                  src={artist.avatar}
                  alt={artist.name}
                  fill
                  sizes="192px"
                  className="object-cover"
                  priority
                />
              </Link>
              <div className="space-y-3 text-center md:text-left">
                <Link
                  href={`/artists/${artist.slug}`}
                  className="text-xl font-semibold text-foreground transition hover:text-foreground/70"
                >
                  {artist.name}
                </Link>
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-foreground/60">
                  {artist.title}
                </p>
                <p className="text-sm text-foreground/70">{artist.summary}</p>
                <div className="flex flex-wrap justify-center gap-2 md:justify-start">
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
              <div className="flex justify-center md:justify-start">
                <Link
                  href={`/artists/${artist.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-background transition hover:bg-foreground/90"
                >
                  {copy.viewProfile}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
