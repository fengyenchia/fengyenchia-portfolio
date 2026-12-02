"use client";

import Image from "next/image";
import { IconPlayerPlayFilled } from "@tabler/icons-react";

interface ExhibitionVideoProps {
  src: string;
  poster: string;
  title: string;
  label: string;
  isActive: boolean;
  onActivate: () => void;
}

function focusPlayer(player: HTMLVideoElement | null) {
  player?.focus({ preventScroll: true });
}

export default function ExhibitionVideo({
  src,
  poster,
  title,
  label,
  isActive,
  onActivate,
}: ExhibitionVideoProps) {
  if (isActive) {
    return (
      <video
        ref={focusPlayer}
        src={src}
        poster={poster}
        title={title}
        aria-label={label}
        tabIndex={0}
        controls
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
      >
        你的瀏覽器無法播放這段影片。
      </video>
    );
  }

  return (
    <button
      type="button"
      aria-label={`播放 ${label}`}
      onClick={onActivate}
      className="group/play absolute inset-0 grid cursor-pointer place-items-center"
    >
      <Image src={poster} alt="" fill unoptimized className="object-cover" />
      <span
        aria-hidden="true"
        className="relative grid size-11 place-items-center rounded-full bg-black/65 text-white transition-colors group-hover/play:bg-black/85 group-focus-visible/play:outline-2 group-focus-visible/play:outline-offset-2 group-focus-visible/play:outline-white motion-reduce:transition-none"
      >
        <IconPlayerPlayFilled size={19} />
      </span>
      <span
        aria-hidden="true"
        className="media-caption absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-2 pt-4 pb-3 text-white opacity-0 transition-opacity group-hover/play:opacity-100 group-focus-visible/play:opacity-100 motion-reduce:transition-none"
      >
        {title}
      </span>
    </button>
  );
}
