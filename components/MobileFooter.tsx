"use client";
import { sendGAEvent } from "@next/third-parties/google";
import { socialLinks } from "./navigation";

export default function MobileFooter() {
  return (
    <div className="lg:hidden flex items-center justify-around gap-3 py-4">
      {Object.entries(socialLinks).map(([platform, { href, label, Icon, opensInNewTab, mobileUrlSuffix }]) => (
        <a
          key={platform}
          href={href + mobileUrlSuffix}
          target={opensInNewTab ? "_blank" : undefined}
          rel={opensInNewTab ? "noreferrer noopener" : undefined}
          className="inline-flex h-10 w-10 items-center justify-center transition hover:text-ink hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          onClick={() => sendGAEvent("event", "social_click", { platform, menu_type: "mobile_burger" })}
          aria-label={label}
        >
          <Icon size={24} stroke={1.8} />
        </a>
      ))}
    </div>
  );
}
