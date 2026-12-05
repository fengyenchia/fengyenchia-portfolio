import Markdown, { type Components } from "react-markdown";

function readImageWidth(hint: string): string | undefined {
  const match = /^\{width=(\d+(?:\.\d+)?)(%|px)\}$/.exec(hint.trim());
  if (!match) return;

  const [, amount, unit] = match;
  const value = Number(amount);
  if (!Number.isFinite(value) || value <= 0 || (unit === "%" && value > 100)) return;
  return `${amount}${unit}`;
}

function MarkdownImage({ src, alt, title, displayWidth }: {
  src?: string | Blob;
  alt?: string;
  title?: string;
  displayWidth?: string;
}) {
  if (typeof src !== "string" || !src) return null;
  // Markdown images can have arbitrary dimensions; preserve their aspect ratio without cropping.
  /* eslint-disable @next/next/no-img-element */
  return (
    <img
      src={src}
      alt={alt ?? ""}
      title={title}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="block h-auto max-w-full rounded-nested"
      style={displayWidth ? { width: displayWidth } : undefined}
    />
  );
  /* eslint-enable @next/next/no-img-element */
}

const components: Components = {
  h1: ({ children }) => <h2 className="section-title">{children}</h2>,
  h2: ({ children }) => <h2 className="section-title">{children}</h2>,
  h3: ({ children }) => <h3 className="font-semibold text-secondary">{children}</h3>,
  p: ({ node, children }) => {
    const content = node?.children.filter((child) => child.type !== "text" || child.value.trim()) ?? [];
    const [image, hint] = content;
    if (image?.type !== "element" || image.tagName !== "img" || content.length > 2) return <p>{children}</p>;

    const width = hint?.type === "text" ? readImageWidth(hint.value) : undefined;
    if (hint && !width) return <p>{children}</p>;

    const { src, alt, title } = image.properties;
    if (typeof src !== "string" || !src) return null;

    const renderedImage = width ? (
      <MarkdownImage
        src={src}
        alt={typeof alt === "string" ? alt : undefined}
        title={typeof title === "string" ? title : undefined}
        displayWidth={width}
      />
    ) : children;
    const caption = typeof title === "string" ? title.trim() : "";

    return caption ? (
      <figure className="space-y-2">
        {renderedImage}
        <figcaption className="media-caption">{caption}</figcaption>
      </figure>
    ) : <p>{renderedImage}</p>;
  },
  ul: ({ children }) => <ul className="list-disc space-y-1 pl-6">{children}</ul>,
  ol: ({ children, start }) => <ol start={start} className="list-decimal space-y-1 pl-6">{children}</ol>,
  blockquote: ({ children }) => <blockquote className="border-s-2 border-primary/25 ps-4">{children}</blockquote>,
  hr: () => <hr className="border-primary/20" />,
  pre: ({ children }) => <pre className="overflow-x-auto rounded-inner bg-ink/5 p-3 text-sm">{children}</pre>,
  a: ({ href, children }) => {
    const opensInNewTab = /^(?:https?:)?\/\//i.test(href ?? "");

    return (
      <a
        href={href}
        target={opensInNewTab ? "_blank" : undefined}
        rel={opensInNewTab ? "noreferrer noopener" : undefined}
        className="font-medium text-secondary underline decoration-secondary/50 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      >
        {children}
      </a>
    );
  },
  img: MarkdownImage,
};

export default function ProjectMarkdown({ source }: { source: string }) {
  return (
    <div className="w-full min-w-0 space-y-4 wrap-anywhere text-base/relaxed text-primary">
      <Markdown components={components} skipHtml>{source}</Markdown>
    </div>
  );
}
