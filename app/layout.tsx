import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_TC } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

import Menu from "../components/Menu"
import MobileMenu from "../components/MobileMenu";
import { ViewTransition } from "react";

import { db } from "@/lib/db";
import { getPageMetadata } from "@/lib/seo";
import { GoogleAnalytics } from "@next/third-parties/google";

const timesNewRoman = localFont({
  src: [
    { path: "./fonts/TimesNewRomanMTStd.woff2", weight: "400", style: "normal" },
    { path: "./fonts/TimesNewRomanMTStd-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/TimesNewRomanMTStd-BoldIt.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-times-new-roman",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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

  // 從資料庫撈取第一筆 Profile 資料（個人網站通常只有一筆資料）
  const profile = (await db.profile.findMany()).map((person) => ({
    ...person,
    imgSrc: localAvatars.get(person.imgSrc) ?? person.imgSrc,
  }));

  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="zh-Hant"
      className={`${timesNewRoman.variable} ${notoSansTC.variable} ${geistMono.variable} site-backdrop min-h-dvh lg:overflow-hidden antialiased bg-center bg-cover bg-no-repeat`}
    >
      <body className="flex min-h-dvh flex-col overflow-x-hidden font-serif lg:overflow-hidden">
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

          {/* footer(手機、平板) */}
          {/* <MobileFooter /> */}
          </div>

      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
