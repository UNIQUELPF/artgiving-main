'use client';

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  type ArtworkCategory,
  listArtworks,
  listArtworkCategories,
  listArtworkArtists,
  getArtworkCategoryLabels,
} from "../lib/artworks";
import { useTranslations } from "../i18n/use-translations";
import { useLocale } from "../i18n/locale-context";

const frameStyles = {
  available:
    "border-emerald-500/40 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.08]",
  reserved:
    "border-amber-500/40 bg-amber-500/[0.05] dark:bg-amber-500/[0.1]",
} as const;

const reservedBadgeClass =
  "rounded-full bg-amber-500/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-amber-700 dark:bg-amber-400/15 dark:text-amber-200";

type CategoryFilter = "all" | ArtworkCategory;
type ArtistFilter = "all" | string;

const ITEMS_PER_PAGE = 6;

export function ArtworkGallery() {
  const locale = useLocale();
  const galleryTexts = useTranslations((messages) => messages.home.gallery);
  const artworks = useMemo(() => listArtworks(locale), [locale]);
  const categories = useMemo(() => listArtworkCategories(locale), [locale]);
  const artists = useMemo(() => listArtworkArtists(locale), [locale]);
  const categoryLabels = useMemo(
    () => getArtworkCategoryLabels(locale),
    [locale],
  );

  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("all");
  const [activeArtist, setActiveArtist] = useState<ArtistFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [artistInput, setArtistInput] = useState("");
  const [showArtistDropdown, setShowArtistDropdown] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, activeArtist]);

  const filteredArtworks = useMemo(() => {
    return artworks.filter((artwork) => {
      const matchCategory =
        activeCategory === "all" || artwork.category === activeCategory;
      const matchArtist =
        activeArtist === "all" || artwork.artistSlug === activeArtist;
      return matchCategory && matchArtist;
    });
  }, [activeArtist, activeCategory, artworks]);

  const categoryFilters: { id: CategoryFilter; label: string }[] = useMemo(
    () => [
      { id: "all", label: galleryTexts.filters.all },
      ...categories.map((category) => ({
        id: category.id,
        label: category.label,
      })),
    ],
    [categories, galleryTexts.filters.all],
  );

  const artistFilters: { id: ArtistFilter; label: string }[] = useMemo(
    () => [
      { id: "all", label: galleryTexts.filters.artists },
      ...artists.map((artist) => ({
        id: artist.id,
        label: artist.label,
      })),
    ],
    [artists, galleryTexts.filters.artists],
  );

  const filteredArtistOptions = useMemo(() => {
    const keyword = artistInput.trim().toLowerCase();
    return artistFilters
      .filter((option) => option.id !== "all")
      .filter((option) =>
        keyword ? option.label.toLowerCase().includes(keyword) : true,
      );
  }, [artistFilters, artistInput]);

  useEffect(() => {
    const current = artistFilters.find((option) => option.id === activeArtist);
    setArtistInput(current && current.id !== "all" ? current.label : "");
  }, [activeArtist, artistFilters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArtworks.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedArtworks = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredArtworks.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredArtworks, safePage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const paginationText = galleryTexts.pagination.pageOf
    .replace("{current}", String(safePage))
    .replace("{total}", String(totalPages));

  return (
    <section
      id="gallery"
      className="mx-auto w-full max-w-6xl space-y-10 px-6 py-24 sm:px-8 lg:px-12"
    >
      <div className="space-y-4 text-center md:text-left">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/60 dark:text-foreground/70">
          {galleryTexts.heading}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {galleryTexts.title}
        </h2>
        <p className="text-base text-foreground/70 sm:text-lg">
          {galleryTexts.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
        {categoryFilters.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActiveCategory(category.id)}
            className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition ${
              activeCategory === category.id
                ? "border-foreground bg-foreground text-background"
                : "border-foreground/20 text-foreground hover:border-foreground/40"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
        <div className="relative flex w-full max-w-xs flex-col gap-2">
          <label
            htmlFor="artist-filter"
            className="text-xs font-medium uppercase tracking-[0.3em] text-foreground/60"
          >
            {galleryTexts.filters.artistLabel}
          </label>
          <div className="relative">
            <input
              id="artist-filter"
              name="artist"
              placeholder={galleryTexts.filters.artistPlaceholder}
              value={artistInput}
              onChange={(event) => {
                const value = event.target.value;
                setArtistInput(value);
                if (value.trim() === "") {
                  setActiveArtist("all");
                }
              }}
              onFocus={() => setShowArtistDropdown(true)}
              onBlur={() => {
                setTimeout(() => setShowArtistDropdown(false), 120);
              }}
              className="w-full rounded-full border border-foreground/20 bg-background px-4 py-2 pr-10 text-sm text-foreground transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
            />
            {showArtistDropdown && filteredArtistOptions.length > 0 && (
              <div className="absolute z-20 mt-2 w-full rounded-2xl border border-foreground/20 bg-background/95 shadow-lg">
                <ul className="max-h-56 overflow-y-auto py-2 text-sm text-foreground/80">
                  {filteredArtistOptions.map((option) => (
                    <li key={option.id as string}>
                      <button
                        type="button"
                        onMouseDown={() => {
                          setActiveArtist(option.id);
                          setArtistInput(option.label);
                          setShowArtistDropdown(false);
                        }}
                        className="flex w-full px-4 py-2 text-left transition hover:bg-foreground/10"
                      >
                        {option.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {activeArtist !== "all" && artistInput && (
            <button
              type="button"
              onClick={() => {
                setActiveArtist("all");
                setArtistInput("");
              }}
              className="inline-flex w-max items-center gap-2 rounded-full border border-foreground/20 bg-background/90 px-3 py-1 text-xs font-medium text-foreground/70 transition hover:border-foreground/40 hover:text-foreground"
            >
              <span>{artistInput}</span>
              <span aria-hidden>✕</span>
            </button>
          )}
        </div>
      </div>

      {paginatedArtworks.length === 0 ? (
        <div className="rounded-3xl border border-foreground/10 bg-background/70 p-12 text-center text-sm text-foreground/60">
          {galleryTexts.emptyState}
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {paginatedArtworks.map((artwork, index) => {
            const frame = frameStyles[artwork.status];
            const isReserved = artwork.status === "reserved";
            const priority = index < 2;

            return (
              <article
                key={artwork.id}
                className={`group rounded-3xl border p-4 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_25px_60px_-40px_rgba(23,23,23,0.65)] ${frame}`}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <Link
                    href={`/artworks/${artwork.slug}`}
                    className="relative block aspect-[4/3]"
                  >
                    <Image
                      src={artwork.heroImage}
                      alt={`${artwork.title} - ${artwork.artist}`}
                      fill
                      sizes="(min-width: 1280px) 32vw, (min-width: 768px) 45vw, 90vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.02]"
                      priority={priority}
                    />
                  </Link>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <Link
                      href={`/artworks/${artwork.slug}`}
                      className="text-lg font-semibold text-foreground transition hover:text-foreground/80"
                    >
                      {artwork.title}
                    </Link>
                    <p className="mt-1 text-sm text-foreground/60">
                      {artwork.artist}
                    </p>
                    <p className="mt-2 inline-flex items-center rounded-full border border-foreground/15 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-foreground/60">
                      {categoryLabels[artwork.category]}
                    </p>
                  </div>
                  {isReserved ? (
                    <span className={reservedBadgeClass}>
                      {galleryTexts.artworkStatus.reservedBadge}
                    </span>
                  ) : (
                    <Link
                      href={`/apply/${artwork.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition hover:bg-foreground/90"
                    >
                      {galleryTexts.artworkStatus.apply}
                      <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  {artwork.description}
                </p>
              </article>
            );
          })}
        </div>
      )}

      {filteredArtworks.length > ITEMS_PER_PAGE && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          <button
            type="button"
            onClick={() => handlePageChange(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
            className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition ${
              safePage === 1
                ? "cursor-not-allowed border-foreground/10 text-foreground/30"
                : "border-foreground/20 text-foreground hover:border-foreground/40"
            }`}
          >
            {galleryTexts.pagination.previous}
          </button>
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium transition ${
                safePage === page
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/20 text-foreground hover:border-foreground/40"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
            disabled={safePage === totalPages}
            className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition ${
              safePage === totalPages
                ? "cursor-not-allowed border-foreground/10 text-foreground/30"
                : "border-foreground/20 text-foreground hover:border-foreground/40"
            }`}
          >
            {galleryTexts.pagination.next}
          </button>
          <span className="min-w-[150px] text-center text-xs text-foreground/50">
            {paginationText}
          </span>
        </div>
      )}
    </section>
  );
}
