'use client';

import { useMemo } from "react";
import Link from "next/link";

import type { DonationProject } from "../lib/donations";
import { CeremonyCarousel } from "./ceremony-carousel";
import { useLocale } from "../i18n/locale-context";
import { useTranslations } from "../i18n/use-translations";

type DonationProjectCardProps = {
  project: DonationProject;
};

export function DonationProjectCard({ project }: DonationProjectCardProps) {
  const locale = useLocale();
  const copy = useTranslations((messages) => messages.donations.project);
  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US", {
        style: "currency",
        currency: "CNY",
        maximumFractionDigits: 0,
      }),
    [locale],
  );

  const { raised, goal, lastUpdated } = project.progress;
  const progressPercent = Math.min(100, Math.round((raised / goal) * 100));

  const carouselImages =
    project.media.images?.map((src, index) => ({
      src,
      alt: copy.imageAlt.replace("{name}", project.name).replace("{index}", String(index + 1)),
    })) ?? [];

  const hasCarousel = carouselImages.length > 0;
  const raisedLabel = copy.progressSummary
    .replace("{raised}", currencyFormatter.format(raised))
    .replace("{goal}", currencyFormatter.format(goal));

  return (
    <article className="space-y-8 rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_35px_90px_-60px_rgba(23,23,23,0.7)] backdrop-blur">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-foreground">
            {project.name}
          </h2>
          <span className="rounded-full border border-foreground/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-foreground/60">
            {copy.updatedLabel.replace("{date}", lastUpdated)}
          </span>
        </div>
        <p className="text-base text-foreground/75">{project.summary}</p>
        <div className="rounded-2xl border border-foreground/10 bg-background/70 p-4 text-sm text-foreground/70">
          <p className="font-semibold text-foreground">{copy.fundUsageLabel}</p>
          <p className="mt-1 leading-relaxed">{project.fundUsage}</p>
        </div>
        <div>
          <div className="flex items-center justify-between text-sm text-foreground/60">
            <span>{raisedLabel}</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="mt-2 h-3 rounded-full bg-foreground/10">
            <div
              className="h-full rounded-full bg-foreground"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <p className="text-sm leading-relaxed text-foreground/70">
          {project.description}
        </p>
      </header>

      {(hasCarousel || project.media.videoUrl) && (
        <div className="space-y-6">
          {hasCarousel ? <CeremonyCarousel images={carouselImages} /> : null}
          {project.media.videoUrl ? (
            <div className="space-y-2 rounded-3xl border border-foreground/10 bg-background/70 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground/60">
                {copy.videoLabel}
              </p>
              <video
                controls
                preload="metadata"
                className="h-auto w-full rounded-2xl border border-foreground/10 bg-black"
                src={project.media.videoUrl}
              />
            </div>
          ) : null}
        </div>
      )}

      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground/60">
          {copy.latestDonationsHeading}
        </h3>
        <ul className="space-y-3">
          {project.recentDonations.map((donation, index) => (
            <li
              key={`${project.id}-donation-${index}`}
              className="rounded-2xl border border-foreground/10 bg-background/70 px-4 py-3 text-sm text-foreground/70"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-foreground">
                  {donation.donorName}
                </span>
                <span className="text-xs text-foreground/50">
                  {donation.donatedAt.split("T")[0]}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <span>{currencyFormatter.format(donation.amount)}</span>
                {donation.message ? (
                  <span className="text-xs text-foreground/60">
                    {copy.donationMessage.replace("{message}", donation.message)}
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex justify-end">
        <Link
          href={`/donations/checkout?project=${project.slug}`}
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90"
        >
          {copy.cta}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
