"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { IconPlayerPlayFilled, IconX } from "@tabler/icons-react";
import { useAnimate } from "motion/react-mini";
import FadeIn from "@/components/fadeIn";

interface VideoCardProps {
  videoUrl: string;
  year: string;
  title: string;
  aspect?: string;
  scaleClass?: string;
  poster?: string;
}

const portfolioStorage = "https://uxrfpzacouohafjxkwmu.supabase.co/storage/v1/object/public/Portfolio";

function getVideoPoster(videoUrl: string) {
  const path = videoUrl.startsWith(`${portfolioStorage}/`)
    ? videoUrl.slice(portfolioStorage.length)
    : videoUrl;
  const videoNumber = path.match(/^\/video\/([1-5])\.mp4(?:[?#]|$)/)?.[1];
  return videoNumber ? `/3d/posters/${videoNumber}.webp` : "/og-image.webp";
}

export default function Video({ videoUrl, year, title, aspect = "aspect-video", scaleClass = "scale-90", poster = getVideoPoster(videoUrl) }: VideoCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogRef, animate] = useAnimate<HTMLDialogElement>();
  const exitAnimation = useRef<ReturnType<typeof animate> | null>(null);

  function openVideo(event: MouseEvent<HTMLButtonElement>) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    exitAnimation.current = null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dialog.style.opacity = reduceMotion ? "1" : "0";
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
    setIsOpen(true);

    if (!reduceMotion) {
      animate(dialog, { opacity: [0, 1] }, { duration: 0.18, ease: "easeOut" });
    }
  }

  function closeVideo() {
    const dialog = dialogRef.current;
    if (!dialog?.open || exitAnimation.current) return;

    dialog.querySelector("video")?.pause();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }

    const opacity = Number(getComputedStyle(dialog).opacity);
    const exit = animate(dialog, { opacity: [opacity, 0] }, { duration: 0.14, ease: "easeIn" });
    exitAnimation.current = exit;
    void exit.then(() => {
      if (exitAnimation.current === exit) dialog.close();
    });
  }

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-label={`${title} 影片預覽`}
        onClose={(event) => {
          if (event.currentTarget.open) return;
          exitAnimation.current = null;
          setIsOpen(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeVideo();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeVideo();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-center justify-center border-0 bg-black/60 p-4 backdrop-blur-sm open:flex backdrop:bg-transparent"
      >
        <div className="relative max-h-full max-w-full">
          <button type="button" aria-label={`關閉 ${title} 影片`} onClick={closeVideo} className="absolute right-3 top-3 z-10 inline-flex items-center justify-center rounded-inner bg-black/45 p-2 text-white transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><IconX size={20} aria-hidden="true" /></button>
          {isOpen && (
            <video src={videoUrl} poster={poster} title={title} aria-label={title} autoPlay loop controls playsInline className={`max-h-[80vh] max-w-full rounded-inner ${scaleClass}`} />
          )}
        </div>
      </dialog>

      <FadeIn>
        <div className="flex w-full flex-col gap-3 md:flex-row">
          <div className="content-end md:w-[40%]"><p className="detail-text text-primary">{year}</p><p className="subtitle">{title}</p></div>
          <button type="button" aria-label={`開啟 ${title} 影片`} aria-haspopup="dialog" onClick={openVideo} className={`group relative w-full overflow-hidden rounded-inner text-left shadow-md shadow-blush-shadow/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${aspect}`}>
            <Image
              src={poster}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 72vw, 55vw"
              className="object-cover"
            />
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className="grid size-12 place-items-center rounded-full bg-black/50 text-white shadow-sm transition-colors group-hover:bg-black/70 group-focus-visible:bg-black/70 motion-reduce:transition-none">
                <IconPlayerPlayFilled size={20} />
              </span>
            </span>
          </button>
        </div>
      </FadeIn>
    </>
  );
}
