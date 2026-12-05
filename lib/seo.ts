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

export function getProjectMetadata({ title, description, path, image }: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const pageTitle = `${title}｜馮妍嘉 Yen-Chia, Feng`;
  const summary = description.replace(/\s+/g, " ").trim();

  return {
    title: pageTitle,
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      title: pageTitle,
      description: summary,
      images: image || "/og-image.png",
      url: path,
    },
  };
}
