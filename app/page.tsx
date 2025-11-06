import Image from "next/image";
import Link from "next/link";

import { ExhibitionCarousel } from "./_components/exhibition-carousel";
import { PageShell } from "./_components/page-shell";
import { PromotionVideoWrapper } from "./_components/promotion-video-wrapper";
import { getRequestedLocale } from "./i18n/get-locale";
import { getMessages } from "./i18n/messages";

export const revalidate = 600;

export default async function Home() {
  const locale = await getRequestedLocale();
  const { home } = getMessages(locale);
  return (
    <PageShell>
      <main className="space-y-0">
        <PromotionVideoWrapper />
        <section className="container-responsive flex min-h-screen flex-col justify-center gap-12 py-20">
          <div className="space-y-6 text-balance text-center md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full bg-foreground/[0.08] px-4 py-2 text-xs font-medium uppercase tracking-[0.32em] text-foreground/80 dark:bg-foreground/10 dark:text-foreground/70">
              {home.heroBadge}
            </p>
            <div className="mx-auto w-full max-w-3xl">
              <Image
                src="/home/slogan.png"
                alt={home.heroImageAlt}
                width={1200}
                height={240}
                className="h-auto w-full rounded-3xl border border-foreground/10 shadow-sm"
                loading="lazy"
              />
            </div>
            <p className="text-lg leading-relaxed text-foreground/80 sm:text-xl">
              {home.heroDescription}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_10px_30px_-15px_rgba(23,23,23,0.35)] backdrop-blur">
              <h2 className="text-xl font-semibold text-foreground">{home.vision.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {home.vision.description}
              </p>
            </div>
            <div className="rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_10px_30px_-15px_rgba(23,23,23,0.35)] backdrop-blur">
              <h2 className="text-xl font-semibold text-foreground">{home.mission.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {home.mission.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 md:flex-row md:flex-wrap md:gap-4">
            <Link
              href="/artworks"
              className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90 md:w-auto"
            >
              {home.ctas.artworks}
            </Link>
            <Link
              href="/donations"
              className="inline-flex w-full items-center justify-center rounded-full border border-foreground/40 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-foreground/60 md:w-auto"
            >
              {home.ctas.donations}
            </Link>
            <Link
              href="/charities"
              className="inline-flex w-full items-center justify-center rounded-full border border-foreground/40 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-foreground/60 md:w-auto"
            >
              {home.ctas.charities}
            </Link>
          </div>
        </section>
        <ExhibitionCarousel />
      </main>
    </PageShell>
  );
}
