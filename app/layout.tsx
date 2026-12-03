import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import Menu from "../components/Menu"
import MobileMenu from "../components/MobileMenu";
import { ViewTransition } from "react";

import { getProfile } from "@/lib/profile";
import { getPageMetadata } from "@/lib/seo";
import { GoogleAnalytics } from "@next/third-parties/google";

const timesNewRoman = localFont({
  src: [
    { path: "../public/fonts/TimesNewRomanMTStd.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/TimesNewRomanMTStd-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/TimesNewRomanMTStd-BoldIt.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-times-new-roman",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const localAvatars = new Map([
  ["/avatar.png", "/avatar.webp"],
  ["/avatar2.png", "/avatar2.webp"],
  ["/avatar3.png", "/avatar3.webp"],
  ["/avatar4.jpg", "/avatar4.webp"],
]);

export const revalidate = 3600;

export const metadata: Metadata = {
  ...getPageMetadata("home"),
  metadataBase: new URL("https://www.fengyenchia.com"),
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const { name, description, imgSrc } = await getProfile();
  const profile = { name, description, imgSrc: localAvatars.get(imgSrc) ?? imgSrc };

  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="zh-Hant"
      className={`${timesNewRoman.variable} site-backdrop min-h-dvh lg:overflow-hidden antialiased bg-center bg-cover bg-no-repeat`}
    >
      <body className="flex min-h-dvh flex-col overflow-x-hidden font-content lg:overflow-hidden">
        {/* view transitions 動畫 */}
          <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
          
          {/* 左邊 */}
          <MobileMenu profile={profile} />
          <Menu profile={profile} />

          {/* 右邊 */}
          <div className="flex flex-1 min-h-0 justify-center lg:py-8 px-0 lg:pr-8 w-full">
            <main className="flex w-full min-h-0 justify-center lg:p-4 lg:rounded-2xl shadow-lg overflow-y-auto">
              <ViewTransition
                name="page-content"
                update={{ default: "none", "page-navigation": "page-navigation" }}
              >
                {children}
              </ViewTransition>
            </main>
          </div>

          </div>

      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
