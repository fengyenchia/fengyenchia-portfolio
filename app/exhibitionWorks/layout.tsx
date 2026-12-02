import type { ReactNode } from "react";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("exhibitionWorks", "/exhibitionWorks");

export default function ExhibitionWorksLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
