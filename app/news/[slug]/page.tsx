import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

import { PageShell } from "../../_components/page-shell";
import { getNewsBySlug, listNews } from "../../lib/news";
import { getRequestedLocale } from "../../i18n/get-locale";
import { getMessages } from "../../i18n/messages";

function formatDate(iso: string, locale: string, withTime = false) {
  const formatter = new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...(withTime
      ? {
          hour: "2-digit",
          minute: "2-digit",
        }
      : {}),
  });
  return formatter.format(new Date(iso));
}

type NewsDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return listNews().map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata(
  { params }: NewsDetailPageProps,
): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const item = getNewsBySlug(slug, locale);
  if (!item) {
    return {
      title: messages.news.detail.metadata.notFoundTitle,
    };
  }

  return {
    title: `${item.title}${messages.news.detail.metadata.titleSuffix}`,
    description: item.summary,
    openGraph: {
      title: item.title,
      description: item.summary,
      images: item.coverImage
        ? [
            {
              url: item.coverImage,
              alt: item.title,
            },
          ]
        : undefined,
    },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const copy = messages.news.detail;
  const item = getNewsBySlug(slug, locale);

  if (!item) {
    notFound();
  }

  const markdownComponents: Components = {
    h2({ children }) {
      return (
        <h2 className="text-2xl font-semibold text-foreground">{children}</h2>
      );
    },
    h3({ children }) {
      return (
        <h3 className="text-xl font-semibold text-foreground">{children}</h3>
      );
    },
    p({ children }) {
      return (
        <p className="text-base leading-relaxed text-foreground/80">{children}</p>
      );
    },
    ul({ children }) {
      return (
        <ul className="list-disc space-y-2 pl-6 text-base text-foreground/80">
          {children}
        </ul>
      );
    },
    li({ children }) {
      return <li>{children}</li>;
    },
    img({ src, alt }) {
      if (!src || typeof src !== "string") {
        return null;
      }
      return (
        <figure className="my-10 space-y-4">
          <div className="overflow-hidden rounded-3xl border border-foreground/10 bg-background/80 shadow-[0_30px_70px_-55px_rgba(23,23,23,0.65)]">
            <Image
              src={src}
              alt={alt ?? ""}
              width={1200}
              height={720}
              className="h-auto w-full object-cover"
              loading="lazy"
            />
          </div>
          {alt ? (
            <figcaption className="text-sm text-foreground/60">{alt}</figcaption>
          ) : null}
        </figure>
      );
    },
  };

  return (
    <PageShell>
      <main className="mx-auto w-full max-w-4xl px-6 pt-14 pb-16 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-3 py-1.5 transition hover:border-foreground/40 hover:text-foreground"
          >
            {copy.backToList}
          </Link>
          <span>{formatDate(item.publishedAt, locale, true)}</span>
        </div>

        <article className="space-y-10 rounded-3xl border border-foreground/10 bg-background/85 p-10 shadow-[0_35px_80px_-55px_rgba(23,23,23,0.65)] backdrop-blur">
          <div className="space-y-4 text-center md:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/60">
              {copy.badge}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {item.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/60">
              <span>
                {copy.authorLabel}
                {item.author}
              </span>
              <span>
                {copy.publishedLabel}
                {formatDate(item.publishedAt, locale, true)}
              </span>
            </div>
            {item.tags.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-foreground/50">
                  {copy.tagsLabel}
                </span>
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-foreground/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-foreground/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="prose prose-neutral max-w-none text-foreground/80 prose-headings:text-foreground prose-strong:text-foreground prose-a:text-foreground/80 hover:prose-a:text-foreground">
            <ReactMarkdown components={markdownComponents}>{item.content}</ReactMarkdown>
          </div>
        </article>
      </main>
    </PageShell>
  );
}
