'use client';

import dynamic from "next/dynamic";

const PromotionVideo = dynamic(() => import("./promotion-video"), {
  ssr: false,
  loading: () => null,
});

export function PromotionVideoWrapper() {
  return <PromotionVideo />;
}
