"use client";

import { useEffect, useState } from "react";
import "./TextType.css";

interface TextTypeProps {
  text: string;
  typingSpeed: number;
  pauseDuration: number;
  deletingSpeed: number;
}

export default function TextType({ text, typingSpeed, pauseDuration, deletingSpeed }: TextTypeProps) {
  const [frame, setFrame] = useState({ length: 0, deleting: false });
  const length = Math.min(frame.length, text.length);
  const { deleting } = frame;

  useEffect(() => {
    if (!text) return;

    const complete = length === text.length;
    const delay = deleting ? deletingSpeed : complete ? pauseDuration : typingSpeed;
    const timer = setTimeout(() => {
      if (deleting) {
        setFrame({ length: length - 1, deleting: length > 1 });
      } else if (complete) {
        setFrame({ length, deleting: true });
      } else {
        setFrame({ length: length + 1, deleting: false });
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, length, deleting, typingSpeed, pauseDuration, deletingSpeed]);

  return (
    <div className="text-type">
      <span>{text.slice(0, length)}</span>
      <span className="text-type__cursor">_</span>
    </div>
  );
}
