'use client';

import { useRef, useState } from "react";

import { useTranslations } from "../i18n/use-translations";

export function PromotionVideo() {
  const [muted, setMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaTexts = useTranslations((messages) => messages.home.media);

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
        if (!next) {
          videoRef.current.play().catch(() => {
            /* ignore */
          });
        }
      }
      return next;
    });
  };

  const togglePlay = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (videoRef.current) {
        if (next) {
          videoRef.current.play().catch(() => {
            /* ignore */
          });
        } else {
          videoRef.current.pause();
        }
      }
      return next;
    });
  };

  return (
    <div className="relative mx-auto mb-10 w-full max-w-6xl overflow-hidden rounded-3xl border border-foreground/10 bg-background/80 shadow-[0_35px_90px_-60px_rgba(23,23,23,0.7)] backdrop-blur touch-pan-y">
      <video
        ref={videoRef}
        src="/promotion.mp4"
        autoPlay
        playsInline
        controls={false}
        muted={muted}
        loop
        className="h-auto w-full"
        onLoadedData={() => setIsLoading(false)}
        onClick={togglePlay}
      />
      {isLoading && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-foreground/30 border-t-foreground" />
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
      <button
        type="button"
        onClick={toggleMute}
      className="pointer-events-auto absolute bottom-6 right-6 inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/80 px-4 py-2 text-xs font-semibold text-foreground shadow-sm transition hover:border-foreground/40 hover:bg-background/90"
    >
      <span aria-hidden>{muted ? "🔇" : "🔊"}</span>
      {muted ? mediaTexts.unmute : mediaTexts.mute}
    </button>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full bg-background/70 text-2xl text-foreground shadow-lg transition ${
            isPlaying ? "opacity-0" : "opacity-100"
          }`}
        >
          ▶
        </div>
      </div>
    </div>
  );
}
