import type { Metadata } from "next";
import pageSeo from "./seo.json";

export function getPageMetadata(page: keyof typeof pageSeo, canonical?: string): Metadata {
  const { title, description, shareTitle } = pageSeo[page];

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: shareTitle,
      description,
      images: "/og-image.png",
      url: canonical,
    },
  };
}
