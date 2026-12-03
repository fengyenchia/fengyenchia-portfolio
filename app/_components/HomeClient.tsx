"use client";

import TextType from "@/app/_components/TextType";
import HomeTitle from "./home-title/HomeTitle";

const name = "Yen-Chia, Feng";

export default function HomeClient({ motto }: { motto: string }) {
  return (
    <div className="flex flex-col justify-center items-center gap-8 md:gap-12 w-full h-full text-center text-primary">
        <div className="flex w-full flex-col items-center gap-5">
            <HomeTitle text={name} />
            <p className="hero-local-name text-base font-medium tracking-widest text-primary/60 md:text-lg">_馮妍嘉的個人作品集_</p>
        </div>
        <div className="hero-motto pb-2">
            <TextType 
                text={[motto]}
                typingSpeed={80}
                pauseDuration={1500}
                showCursor
                cursorCharacter="_"
                deletingSpeed={50}
                cursorBlinkDuration={0.5}
            />
        </div>
    </div>
  );
}
