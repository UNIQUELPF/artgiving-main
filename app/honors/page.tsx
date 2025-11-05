import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { PageShell } from "../_components/page-shell";
import { CeremonyCarousel } from "../_components/ceremony-carousel";
import { listHonorEvents } from "../lib/honors";
import { getRequestedLocale } from "../i18n/get-locale";
import { getMessages } from "../i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const meta = messages.honors.metadata;
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function HonorsPage() {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const copy = messages.honors.page;
  const events = listHonorEvents(locale);

  return (
    <PageShell>
      <main className="mx-auto w-full max-w-6xl px-6 pt-14 pb-16 sm:px-8 lg:px-12">
        <div className="-mt-6 mb-6 flex justify-end">
          <Link
            href="/certificates"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/80 px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-foreground shadow-sm transition hover:border-foreground/40 hover:bg-background"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
              <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {copy.certificateCta}
          </Link>
        </div>

        <div className="mt-6 space-y-4 text-center md:text-left">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/60">
            {copy.badge}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {copy.heading}
          </h1>
          <p className="text-base text-foreground/70 sm:text-lg">{copy.description}</p>
        </div>

        <div className="mt-14 space-y-16">
          {events.map((event) => (
            <section
              key={event.id}
              className="space-y-10 rounded-3xl border border-foreground/10 bg-background/80 p-10 shadow-[0_35px_90px_-60px_rgba(23,23,23,0.7)] backdrop-blur"
            >
              <header className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-2xl font-semibold text-foreground">{event.title}</h2>
                  <span className="rounded-full border border-foreground/15 px-4 py-1 text-xs font-medium uppercase tracking-[0.28em] text-foreground/60">
                    {event.location}
                  </span>
                </div>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-foreground/50">
                  {event.dateRange}
                </p>
                <p className="text-base text-foreground/75">{event.summary}</p>
                <ul className="list-outside list-disc space-y-2 pl-5 text-sm text-foreground/70">
                  {event.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </header>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-foreground">{copy.awardsHeading}</h3>
                <div className="space-y-8">
                  {event.awards.map((award) => (
                    <article
                      key={`${event.id}-${award.artworkTitle}`}
                      className="grid gap-6 rounded-3xl border border-foreground/10 bg-background/85 p-6 md:grid-cols-[minmax(0,0.65fr)_minmax(0,0.35fr)]"
                    >
                      <div className="space-y-4">
                        <div className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.04]">
                          <Image
                            src={award.artworkImage}
                            alt={`${award.artworkTitle} - ${award.artistName}`}
                            width={720}
                            height={480}
                            className="h-auto w-full object-cover"
                          />
                        </div>
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-medium uppercase tracking-[0.28em] text-foreground/50">
                              {award.category}
                            </p>
                            <span className="text-sm text-foreground/60">
                              {copy.awardeeLabel}
                              {award.artistName}
                            </span>
                          </div>
                          <h4 className="text-lg font-semibold text-foreground">{award.artworkTitle}</h4>
                          <p className="text-sm leading-relaxed text-foreground/70">
                            {award.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center justify-between gap-6 md:items-end">
                        <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-foreground/10 bg-background shadow-[0_20px_50px_-30px_rgba(23,23,23,0.6)]">
                          <Image
                            src={award.trophyImage}
                            alt={copy.trophyImageAlt.replace("{category}", award.category)}
                            fill
                            sizes="160px"
                            className="object-contain p-4"
                          />
                        </div>
                        <p className="text-xs text-foreground/50 md:text-right">{copy.trophyCaption}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">{copy.ceremonyHeading}</h3>
                <p className="text-sm text-foreground/60">{copy.ceremonyDescription}</p>
                <CeremonyCarousel images={event.ceremonyImages} />
              </div>
            </section>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
