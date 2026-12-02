"use client";

import TextType from "@/app/_components/TextType";
import TechText from "./_components/TechText";

interface Profile {
  id: string;
  name: string;
  description: string;
  imgSrc: string;
  motto: string;
}

const name = "Yen-Chia, Feng";

export default function HomeClient({ profile }: { profile: Profile[] }) {
  return (
    <div className="flex flex-col justify-center items-center gap-8 md:gap-12 w-full h-full text-center text-gray-500">
        <h1 className="hero-title" aria-label={name}>
            <TechText text={name} />
        </h1>
        <div className="hero-motto pb-2">
            <TextType 
                text={[profile[0].motto]}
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
