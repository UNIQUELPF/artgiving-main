import Link from "next/link";
import type { Metadata } from "next";

import { PageShell } from "../_components/page-shell";
import { listNews } from "../lib/news";
import { getRequestedLocale } from "../i18n/get-locale";
import { getMessages } from "../i18n/messages";

function formatDate(iso: string, locale: string) {
  const formatter = new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return formatter.format(new Date(iso));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const meta = messages.news.metadata;
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function NewsIndexPage() {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const copy = messages.news.list;
  const newsItems = listNews(locale);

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
          <p className="text-base text-foreground/70 sm:text-lg">{copy.description}</p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_25px_60px_-40px_rgba(23,23,23,0.55)] backdrop-blur transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_35px_70px_-45px_rgba(23,23,23,0.65)]"
            >
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.36em] text-foreground/50">
                  {formatDate(item.publishedAt, locale)}
                </p>
                <h2 className="text-2xl font-semibold text-foreground">{item.title}</h2>
                <p className="text-sm text-foreground/70">{item.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-foreground/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-foreground/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm text-foreground/60">
                <span>
                  {copy.authorPrefix}
                  {item.author}
                </span>
                <Link
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition hover:text-foreground/70"
                >
                  {copy.readMore}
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
