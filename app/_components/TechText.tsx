"use client";

import { useEffect, useRef } from "react";
import styles from "./TechText.module.css";

const introDelay = 300;
const stagger = 20;
const duration = 660;

type Glyph = {
  element: HTMLElement;
  text: string;
  x: number;
  baseline: number;
  centerX: number;
  centerY: number;
  hover: number;
};

function pulse(elapsed: number) {
  if (elapsed <= 0 || elapsed >= duration) return 0;
  return Math.min(elapsed / 160, 1, (duration - elapsed) / 200);
}

// A homepage-sized adaptation of React Bits' dashed-glyph Tech Text effect.
export default function TechText({ text }: { text: string }) {
  const titleRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!title || !canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(title.querySelectorAll<HTMLElement>("[data-tech-glyph]"));
    let glyphs: Glyph[] = [];
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let timer = 0;
    let start = -Infinity;
    let width = 0;
    let height = 0;
    let reach = 0;
    let disposed = false;

    function wake() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(draw);
    }

    function measure() {
      if (!title || !canvas || !context || motion.matches) return;
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const font = getComputedStyle(title);
      width = bounds.width;
      height = bounds.height;
      reach = parseFloat(font.fontSize) * 1.5;
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.font = `${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
      context.textBaseline = "alphabetic";
      context.strokeStyle = getComputedStyle(canvas).color;
      context.lineWidth = 1.65;
      context.lineJoin = "round";
      context.setLineDash([3, 2]);
      glyphs = elements.map(element => {
        const box = element.getBoundingClientRect();
        const baseline = element.parentElement?.lastElementChild?.getBoundingClientRect().top ?? box.bottom;
        return {
          element,
          text: element.textContent ?? "",
          x: box.left - bounds.left,
          baseline: baseline - bounds.top,
          centerX: box.left + box.width / 2 - bounds.left,
          centerY: box.top + box.height / 2 - bounds.top,
          hover: 0,
        };
      });
      wake();
    }

    function draw(now: number) {
      frame = 0;
      if (!context || motion.matches) return;
      context.clearRect(0, 0, width, height);
      context.lineDashOffset = -(now / 30) % 5;
      let moving = now - start < duration + Math.max(0, glyphs.length - 1) * stagger;
      for (const [index, glyph] of glyphs.entries()) {
        const distance = pointer
          ? Math.hypot(pointer.x - glyph.centerX, (pointer.y - glyph.centerY) * 1.5)
          : Infinity;
        const hover = Math.min(1, Math.max(0, 1.45 - 1.45 * distance / reach));
        glyph.hover += (hover - glyph.hover) * 0.28;
        if (Math.abs(hover - glyph.hover) > 0.012) moving = true;
        else glyph.hover = hover;

        const strength = Math.max(glyph.hover, pulse(now - start - index * stagger));
        glyph.element.style.opacity = strength > 0.01 ? String(1 - strength * 0.96) : "";
        if (strength > 0.01) {
          context.globalAlpha = strength;
          context.strokeText(glyph.text, glyph.x, glyph.baseline);
        }
      }
      if (moving) wake();
    }

    function move(event: PointerEvent) {
      if (!canvas || motion.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      wake();
    }

    function leave() {
      pointer = null;
      wake();
    }

    function reset() {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      frame = 0;
      start = -Infinity;
      pointer = null;
      for (const element of elements) element.style.removeProperty("opacity");
      context?.clearRect(0, 0, width, height);
    }

    function updateMotion() {
      if (motion.matches) reset();
      else measure();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(title);
    title.addEventListener("pointermove", move);
    title.addEventListener("pointerleave", leave);
    motion.addEventListener("change", updateMotion);

    const font = getComputedStyle(title);
    const targetFont = `${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
    if (!motion.matches) void document.fonts.load(targetFont, text).catch(() => {}).then(() => {
      if (disposed || motion.matches) return;
      measure();
      timer = window.setTimeout(() => {
        start = performance.now();
        wake();
      }, introDelay);
    });

    return () => {
      disposed = true;
      observer.disconnect();
      title.removeEventListener("pointermove", move);
      title.removeEventListener("pointerleave", leave);
      motion.removeEventListener("change", updateMotion);
      reset();
    };
  }, [text]);

  return (
    <span ref={titleRef} className={styles.title}>
      {text.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className={styles.word}>
            {Array.from(word).map((character, characterIndex) => (
              <span key={characterIndex} data-tech-glyph>{character}</span>
            ))}
            <span className={styles.baseline} aria-hidden="true" />
          </span>
        </span>
      ))}
      <canvas ref={canvasRef} className={`${styles.canvas} text-secondary`} aria-hidden="true" />
    </span>
  );
}
