import type { Metadata } from "next";

import { ArtworkGallery } from "../_components/artwork-gallery";
import { PageShell } from "../_components/page-shell";
import { getRequestedLocale } from "../i18n/get-locale";
import { getMessages } from "../i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const meta = messages.artworks.metadata;
  return {
    title: meta.listTitle,
    description: meta.listDescription,
  };
}

export default function ArtworksPage() {
  return (
    <PageShell>
      <main>
        <ArtworkGallery />
      </main>
    </PageShell>
  );
}
