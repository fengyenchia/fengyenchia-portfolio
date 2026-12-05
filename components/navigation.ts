import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import { projectListPaths } from "@/lib/project-paths";

export interface NavigationProfile {
  name: string;
  description: string;
  imgSrc: string;
}

export const navItems = [
  { href: "/", label: "Home", itemName: "home" },
  { href: "/about", label: "About", itemName: "about" },
  { href: projectListPaths.design, label: "Design Projects", itemName: "designProjects" },
  { href: projectListPaths.programming, label: "Programming Projects", itemName: "programmingProjects" },
  { href: projectListPaths.hci, label: "HCI Projects", itemName: "hciProjects" },
  { href: "/exhibitionWorks", label: "Exhibition Works", itemName: "exhibitionWorks" },
  { href: "/3dWorks", label: "3D Works", itemName: "3dWorks" },
];

export function getNavigationCurrent(pathname: string | null, href: string): "page" | "location" | undefined {
  if (pathname === href) return "page";
  if (href !== "/" && pathname?.startsWith(`${href}/`)) return "location";
}

export const socialLinks = {
  instagram: {
    href: "https://www.instagram.com/yenchia._.0504",
    label: "Instagram",
    Icon: IconBrandInstagram,
    opensInNewTab: true,
    mobileUrlSuffix: "/",
  },
  email: {
    href: "mailto:yanjia20050504@gmail.com",
    label: "Email",
    Icon: IconMail,
    opensInNewTab: false,
    mobileUrlSuffix: "",
  },
  linkedin: {
    href: "https://www.linkedin.com/in/fengyenchia",
    label: "LinkedIn",
    Icon: IconBrandLinkedin,
    opensInNewTab: true,
    mobileUrlSuffix: "/",
  },
  github: {
    href: "https://github.com/fengyenchia",
    label: "GitHub",
    Icon: IconBrandGithub,
    opensInNewTab: true,
    mobileUrlSuffix: "",
  },
} as const;
