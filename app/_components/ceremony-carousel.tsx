'use client';

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { useTranslations } from "../i18n/use-translations";

export type CeremonyImage = {
  src: string;
  alt: string;
  caption?: string;
};

type CeremonyCarouselProps = {
  images: CeremonyImage[];
};

const transitionVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
    scale: 0.96,
  }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
    scale: 0.98,
  }),
};

export function CeremonyCarousel({ images }: CeremonyCarouselProps) {
  const [state, setState] = useState<{ index: number; direction: number }>({
    index: 0,
    direction: 0,
  });
  const copy = useTranslations((messages) => messages.components.ceremonyCarousel);

  if (!images.length) {
    return null;
  }

  const active = images[state.index];

  const move = (delta: number) => {
    setState((prev) => {
      const nextIndex =
        (prev.index + delta + images.length) % images.length;
      return { index: nextIndex, direction: delta };
    });
  };

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-background/85 shadow-[0_30px_80px_-55px_rgba(23,23,23,0.65)]">
        <div className="relative aspect-[16/9]">
          <AnimatePresence initial={false} custom={state.direction}>
            <motion.div
              key={active.src}
              custom={state.direction}
              variants={transitionVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-cover"
                loading={state.index === 0 ? "eager" : "lazy"}
              />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>
        <div className="flex items-center justify-between px-6 py-4 text-sm text-foreground/70">
          <span>{active.caption ?? active.alt}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 text-xs font-semibold text-foreground transition hover:border-foreground/40 hover:bg-foreground/[0.05]"
              aria-label={copy.previous}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 text-xs font-semibold text-foreground transition hover:border-foreground/40 hover:bg-foreground/[0.05]"
              aria-label={copy.next}
            >
              →
            </button>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() =>
              setState({ index, direction: index > state.index ? 1 : -1 })
            }
            className={`h-2.5 w-8 rounded-full transition ${
              index === state.index
                ? "bg-foreground"
                : "bg-foreground/20 hover:bg-foreground/40"
            }`}
            aria-label={copy.indicator.replace("{alt}", image.alt)}
          />
        ))}
      </div>
    </div>
  );
}
