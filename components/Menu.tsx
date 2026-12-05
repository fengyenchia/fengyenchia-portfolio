"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sendGAEvent } from "@next/third-parties/google";
import { getNavigationCurrent, navItems, socialLinks, type NavigationProfile } from "./navigation";
import NavigationCopyright from "./NavigationCopyright";

export default function Menu({ profile: person }: { profile: NavigationProfile }) {
  const pathname = usePathname();

  return (
    <aside className="hidden p-8 lg:block">
      <div className="custom-scrollbar flex h-full w-xs flex-col overflow-y-auto rounded-outer p-8 shadow-lg">
        <div className="flex w-full items-center justify-center">
          <div className="group relative h-20 w-20 overflow-hidden rounded-full border-4 border-x-red-200 border-y-red-100 bg-white shadow-lg shadow-red-200 ring-4 ring-red-100">
            <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-700 group-hover:opacity-0">
              <Image src={person.imgSrc} alt={`${person.name} 的頭像`} priority width={80} height={80} className="object-cover" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-700 group-hover:opacity-100">
              <Image src="/avatar4.webp" alt={`${person.name} 的互動頭像`} priority width={80} height={80} className="object-cover" />
            </div>
          </div>
        </div>

        <p className="profile-name mt-5 text-center font-medium text-white">{person.name}</p>
        <p className="profile-description pb-2 text-center text-white">{person.description}</p>

        <div className="flex w-full justify-evenly py-3 text-white">
          {Object.entries(socialLinks).map(([platform, { href, label, Icon, opensInNewTab }]) => (
            <a
              key={platform}
              href={href}
              target={opensInNewTab ? "_blank" : undefined}
              rel={opensInNewTab ? "noreferrer noopener" : undefined}
              aria-label={label}
              onClick={() => sendGAEvent("event", "social_click", { platform, menu_type: "desktop_sidebar" })}
              className="inline-flex h-10 w-10 items-center justify-center transition hover:scale-110 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Icon size={24} stroke={1.8} />
            </a>
          ))}
        </div>

        <nav aria-label="主要導覽" className="nav-label flex shrink-0 flex-col gap-2 pt-2 text-center font-mono text-white">
          {navItems.map((item) => {
            const current = getNavigationCurrent(pathname, item.href);
            return (
              <Link key={item.href} href={item.href} transitionTypes={["page-navigation"]} aria-current={current} onClick={() => sendGAEvent("event", "menu_click", { item_name: item.itemName, menu_type: "desktop_sidebar" })} className={`w-full rounded-inner border px-4 py-3 text-shadow-md text-shadow-secondary/20 transition duration-300 ${current ? "border-white/70 bg-white/30 shadow-xs shadow-red-100" : "border-white/50 bg-blush-surface/10 hover:bg-white/20"}`}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto shrink-0 pt-5"><NavigationCopyright /></div>
      </div>
    </aside>
  );
}
