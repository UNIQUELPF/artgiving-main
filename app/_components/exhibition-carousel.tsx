'use client';

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { useLocale } from "../i18n/locale-context";
import { localized, resolveLocalizedValue, type ResolvedLocaleValue } from "../i18n/localize";
import { useTranslations } from "../i18n/use-translations";

const FALLBACK_EXHIBITIONS = [
  {
    title: localized("2024 上海青年艺术巡展", "2024 Shanghai Emerging Art Tour"),
    description: localized(
      "跨越新天地与苏州河畔，展出 32 位中国青年艺术家的绘画与装置作品。",
      "Spanning Xintiandi and the Suzhou Creek riverfront, the show presents paintings and installations from 32 emerging Chinese artists.",
    ),
    image: "/assets/exhibitions/exhibition-1.png",
    date: localized("2024.08.12 - 2024.09.02", "Aug 12 – Sep 2, 2024"),
    location: localized("上海当代艺术博物馆", "Power Station of Art, Shanghai"),
  },
  {
    title: localized("北京国际公益艺术周", "Beijing International Philanthropy Art Week"),
    description: localized(
      "以“艺术让世界更柔软”为主题，联合公益基金会进行慈善义卖与讲座。",
      "Under the theme “Art Softens the World,” the program pairs charity auctions with talks curated alongside leading foundations.",
    ),
    image: "/assets/exhibitions/exhibition-2.png",
    date: localized("2024.11.18 - 2024.11.24", "Nov 18 – Nov 24, 2024"),
    location: localized("北京 798 艺术区", "798 Art District, Beijing"),
  },
  {
    title: localized("巴黎文化交流艺术展", "Paris Cross-Cultural Art Exchange"),
    description: localized(
      "携手欧洲机构展示中国青年艺术家的跨媒介创作，并举办公益工作坊。",
      "In partnership with European institutions, the exhibition celebrates cross-media practices by young Chinese artists and hosts philanthropy workshops.",
    ),
    image: "/assets/exhibitions/exhibition-3.jpg",
    date: localized("2025.03.05 - 2025.03.21", "Mar 5 – Mar 21, 2025"),
    location: localized("巴黎 凯布朗利博物馆", "Musée du quai Branly – Jacques Chirac, Paris"),
  },
] as const;

type Exhibition = ResolvedLocaleValue<(typeof FALLBACK_EXHIBITIONS)[number]>;

type ExhibitionCarouselProps = {
  exhibitions?: ReadonlyArray<Exhibition>;
  intervalMs?: number;
};

const transitionVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 56 : -56,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -32 : 32,
    opacity: 0,
  }),
};

export function ExhibitionCarousel({
  exhibitions: exhibitionsProp,
  intervalMs = 6000,
}: ExhibitionCarouselProps) {
  const locale = useLocale();
  const texts = useTranslations((messages) => messages.home.exhibitions);
  const exhibitions = useMemo<readonly Exhibition[]>(() => {
    if (exhibitionsProp?.length) {
      return exhibitionsProp;
    }
    return resolveLocalizedValue(FALLBACK_EXHIBITIONS, locale) as ReadonlyArray<Exhibition>;
  }, [exhibitionsProp, locale]);

  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex(([current]) => [
        (current + 1) % exhibitions.length,
        1,
      ]);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [exhibitions.length, intervalMs]);

  const moveTo = (nextIndex: number) => {
    setIndex(([current]) => {
      const direction = nextIndex > current ? 1 : -1;
      return [nextIndex, direction];
    });
  };

  const goPrev = () => {
    setIndex(([current]) => [
      current === 0 ? exhibitions.length - 1 : current - 1,
      -1,
    ]);
  };

  const goNext = () => {
    setIndex(([current]) => [
      (current + 1) % exhibitions.length,
      1,
    ]);
  };

  const activeExhibition = exhibitions[index];

  return (
    <section className="container-responsive space-y-8 py-14">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:gap-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/60 dark:text-foreground/70">
            {texts.heading}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {texts.title}
          </h2>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 text-sm font-medium text-foreground transition hover:border-foreground/40 hover:bg-foreground/[0.04]"
            aria-label={texts.previous}
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 text-sm font-medium text-foreground transition hover:border-foreground/40 hover:bg-foreground/[0.04]"
            aria-label={texts.next}
          >
            →
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-background/70 shadow-[0_25px_50px_-35px_rgba(23,23,23,0.55)] backdrop-blur">
        <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] md:p-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-foreground/[0.08]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={activeExhibition.image}
                className="absolute inset-0"
                custom={direction}
                variants={transitionVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={activeExhibition.image}
                  alt={activeExhibition.title}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-foreground/60 dark:text-foreground/70">
                {activeExhibition.date}
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">
                {activeExhibition.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                {activeExhibition.description}
              </p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">
                  {texts.locationLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {activeExhibition.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {exhibitions.map((item, itemIndex) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => moveTo(itemIndex)}
                    className={`h-2 w-6 rounded-full transition ${itemIndex === index
                      ? "bg-foreground"
                      : "bg-foreground/20 hover:bg-foreground/40"
                      }`}
                    aria-label={`查看 ${item.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
