import ReactBitsTechText from "./react-bits/TechText";
import styles from "./TechText.module.css";

export default function TechText({ text }: { text: string }) {
  return (
    <div className={`${styles.title} font-mono`}>
      <h1 className="hero-title">{text}</h1>
      <div className={styles.visual} aria-hidden="true">
        <ReactBitsTechText
          text={text}
          fontSize={60}
          fontWeight={600}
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
