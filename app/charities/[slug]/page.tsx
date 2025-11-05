import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getCharityBySlug,
  listCharitySlugs,
} from "../../lib/charities";
import { PageShell } from "../../_components/page-shell";
import { getRequestedLocale } from "../../i18n/get-locale";
import { getMessages } from "../../i18n/messages";

type CharityPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return listCharitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: CharityPageProps,
): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const charity = getCharityBySlug(slug, locale);

  if (!charity) {
    return {
      title: messages.charities.detail.metadata.notFoundTitle,
    };
  }

  return {
    title: messages.charities.detail.metadata.title.replace("{name}", charity.name),
    description: charity.summary,
    openGraph: {
      title: charity.name,
      description: charity.summary,
      images: [
        {
          url: charity.logo,
          alt: charity.name,
        },
      ],
    },
  };
}

export default async function CharityDetailPage({ params }: CharityPageProps) {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const charity = getCharityBySlug(slug, locale);

  if (!charity) {
    notFound();
  }

  const copy = messages.charities.detail;
  const foundedText = copy.foundedRegionLabel
    .replace("{year}", charity.foundedYear)
    .replace("{region}", charity.region);

  return (
    <PageShell>
      <main className="mx-auto w-full max-w-5xl px-6 pt-14 pb-16 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 text-sm text-foreground/60">
          <Link
            href="/charities"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-3 py-1.5 text-xs uppercase tracking-[0.3em] transition hover:border-foreground/40 hover:text-foreground"
          >
            {copy.backToList}
          </Link>
          <span className="rounded-full border border-foreground/15 px-3 py-1 text-xs uppercase tracking-[0.28em]">
            {foundedText}
          </span>
        </div>

        <section className="grid gap-12 rounded-3xl border border-foreground/10 bg-background/80 p-10 shadow-[0_35px_80px_-55px_rgba(23,23,23,0.65)] backdrop-blur lg:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)]">
          <div className="space-y-6 text-center lg:text-left">
            <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-3xl border border-foreground/15 bg-foreground/[0.04] shadow-lg lg:mx-0">
              <Image
                src={charity.logo}
                alt={charity.name}
                fill
                sizes="128px"
                className="object-contain p-5"
                priority
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                {charity.name}
              </h1>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-foreground/60">
                {charity.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              {charity.summary}
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground/60 lg:justify-start">
              {charity.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-foreground/15 px-3 py-1"
                >
                  {area}
                </span>
              ))}
            </div>
            <div className="space-y-2 text-sm text-foreground/60">
              {charity.contactEmail ? (
                <p>
                  {copy.contactEmailLabel}
                  <a
                    href={`mailto:${charity.contactEmail}`}
                    className="underline underline-offset-4 transition hover:text-foreground"
                  >
                    {charity.contactEmail}
                  </a>
                </p>
              ) : null}
              {charity.website ? (
                <p>
                  {copy.websiteLabel}
                  <a
                    href={charity.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition hover:text-foreground"
                  >
                    {charity.website}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{copy.missionHeading}</h2>
              <ul className="space-y-3 text-base leading-relaxed text-foreground/80">
                {charity.mission.map((line) => (
                  <li
                    key={line}
                    className="rounded-2xl border border-foreground/10 bg-background/70 px-4 py-3"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{copy.programHeading}</h2>
              <div className="space-y-4">
                {charity.programs.map((program) => (
                  <article
                    key={program.title}
                    className="space-y-3 rounded-2xl border border-foreground/10 bg-background/70 p-5"
                  >
                    <h3 className="text-lg font-semibold text-foreground">
                      {program.title}
                    </h3>
                    <p className="text-sm text-foreground/70">
                      {program.description}
                    </p>
                    <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/50">
                      {copy.impactLabel.replace("{impact}", program.impact)}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>

        <section className="mt-16 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/artists"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 transition hover:text-foreground"
          >
            {copy.discoverArtists}
            <span aria-hidden>→</span>
          </Link>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 transition hover:text-foreground"
          >
            {copy.readNews}
            <span aria-hidden>→</span>
          </Link>
        </section>
      </main>
    </PageShell>
  );
}
