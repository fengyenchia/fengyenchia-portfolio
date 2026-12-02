"use client";

import "../app/globals.css";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAnimate } from "motion/react-mini";
import MobileFooter from "./MobileFooter";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { sendGAEvent } from "@next/third-parties/google";

interface Profile {
  id: string;
  name: string;
  description: string;
  imgSrc: string;
  motto: string;
}

const navItems = [
  { href: "/", label: "Home", itemName: "home" },
  { href: "/about", label: "About", itemName: "about" },
  { href: "/designProjects", label: "Design Projects", itemName: "designProjects" },
  { href: "/programmingProjects", label: "Programming Projects", itemName: "programmingProjects" },
  { href: "/exhibitionWorks", label: "Exhibition Works", itemName: "exhibitionWorks" },
  { href: "/3dWorks", label: "3D Works", itemName: "3dWorks" },
];

export default function MobileMenu({ profile }: { profile: Profile[] }) {
  const [open, setOpen] = useState(false);
  const [dialogRef, animate] = useAnimate<HTMLDialogElement>();
  const exitAnimation = useRef<ReturnType<typeof animate> | null>(null);
  const pathname = usePathname();
  const person = profile[0];

  function openMenu(event: MouseEvent<HTMLButtonElement>) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    exitAnimation.current = null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dialog.style.transform = reduceMotion ? "none" : "translateX(100%)";
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
    setOpen(true);

    if (!reduceMotion) {
      animate(dialog, { transform: ["translateX(100%)", "translateX(0%)"] }, {
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      });
    }
  }

  function closeMenu() {
    const dialog = dialogRef.current;
    if (!dialog?.open || exitAnimation.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }

    const start = getComputedStyle(dialog).transform;
    const exit = animate(dialog, { transform: [start, "translateX(100%)"] }, {
      duration: 0.2,
      ease: "easeIn",
    });
    exitAnimation.current = exit;
    void exit.then(() => {
      if (exitAnimation.current === exit) dialog.close();
    });
  }

  useEffect(() => {
    if (!exitAnimation.current) dialogRef.current?.close();
  }, [dialogRef, pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close();
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [dialogRef]);

  return (
    <>
      <header className="sticky top-0 flex w-full items-center gap-3 py-4 pl-6 shadow-lg backdrop-blur-sm lg:hidden">
        <div className="absolute right-0 top-1/2 z-100 -translate-y-1/2 pr-4">
          <button type="button" aria-label="開啟選單" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-navigation" onClick={openMenu} className="inline-flex items-center justify-center rounded-inner border border-white/40 bg-white/10 p-2 text-white transition-all hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {open ? <IconX aria-hidden="true" /> : <IconMenu2 aria-hidden="true" />}
          </button>
        </div>
        <div className="group relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-x-red-200 border-y-red-100 bg-white shadow-lg shadow-red-200 ring-2 ring-red-100">
          <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-700 group-hover:opacity-0"><Image src={person.imgSrc} alt={`${person.name} 的頭像`} priority width={80} height={80} className="object-cover" /></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-700 group-hover:opacity-100"><Image src="/avatar4.webp" alt={`${person.name} 的互動頭像`} priority width={80} height={80} className="object-cover" /></div>
        </div>
        <div className="ml-3 flex flex-col text-white"><p className="font-medium">{person.name}</p><p className="profile-description text-white/80">{person.description}</p></div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-label="手機選單"
        onClose={(event) => {
          if (event.currentTarget.open) return;
          exitAnimation.current = null;
          setOpen(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right) closeMenu();
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[320px] max-w-[80vw] overflow-clip border-0 bg-white/10 p-0 shadow-2xl backdrop-blur-2xl backdrop:bg-black/5 backdrop:backdrop-blur-sm"
      >
          <div className="relative h-full w-full">
            <button type="button" aria-label="關閉選單" onClick={closeMenu} className="absolute right-0 top-4 z-10 mr-4 inline-flex items-center justify-center rounded-inner border border-white/40 bg-white/10 p-2 text-white transition hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><IconX aria-hidden="true" /></button>
            <div className="custom-scrollbar absolute flex h-full w-full flex-col overflow-y-auto px-4 pb-4 pt-24">
              <div className="flex min-h-full flex-col">
                <nav aria-label="主要導覽" className="nav-label flex flex-col gap-4 text-center font-mono text-white">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        transitionTypes={["page-navigation"]}
                        aria-current={isActive ? "page" : undefined}
                        onNavigate={closeMenu}
                        onClick={() => sendGAEvent("event", "menu_click", { item_name: item.itemName, menu_type: "mobile_burger" })}
                        className={`w-full rounded-inner border py-2 text-shadow-md text-shadow-secondary/20 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isActive ? "border-white/70 bg-white/35 shadow-xs shadow-red-100" : "border-white/50 bg-red-50/30 hover:bg-white/20"}`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-auto"><MobileFooter /></div>
              </div>
            </div>
          </div>
      </dialog>
    </>
  );
}
