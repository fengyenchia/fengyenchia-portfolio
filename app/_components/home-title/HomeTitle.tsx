import type { CSSProperties } from "react";
import ReactBitsTechText from "../react-bits/TechText";
import styles from "./HomeTitle.module.css";

const desktopSizeRem = 3.75;
const fontWeight = 600;
const titleStyle = {
  "--hero-title-desktop-size": `${desktopSizeRem}rem`,
  "--hero-title-weight": fontWeight,
} as CSSProperties;

export default function HomeTitle({ text }: { text: string }) {
  return (
    <div className={`${styles.title} font-mono`} style={titleStyle}>
      <h1 className="hero-title">{text}</h1>
      <div className={styles.visual} aria-hidden="true">
        <ReactBitsTechText
          text={text}
          fontSize={desktopSizeRem * 16}
          fontWeight={fontWeight}
          reveal="letter"
          sweep
          speed={0.6}
          draggable={false}
          clickKick={false}
        />
      </div>
    </div>
  );
}
