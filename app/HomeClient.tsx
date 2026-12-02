"use client";

import { useEffect, useState } from "react";
import TextType from "@/app/_components/TextType";
import styles from "./_components/HomeTitle.module.css";

interface Profile {
  id: string;
  name: string;
  description: string;
  imgSrc: string;
  motto: string;
}

const surname = "Feng";

export default function HomeClient({ profile }: { profile: Profile[] }) {
  const [playRefraction, setPlayRefraction] = useState(false);

  useEffect(() => {
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setPlayRefraction(true));
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  return (
    <div className="flex flex-col justify-center items-center gap-8 md:gap-12 w-full h-full text-center text-gray-500">
        <h1 className="text-4xl font-black leading-tight md:text-5xl">
            Yen-Chia,{" "}
            <span className={styles.refracted} data-play-refraction={playRefraction ? "" : undefined}>
                <span className={styles.echo} aria-hidden="true" data-text={surname} />
                <span className={styles.echo} aria-hidden="true" data-text={surname} />
                {surname}
            </span>
        </h1>
        <div className="pb-2 md:text-lg">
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
