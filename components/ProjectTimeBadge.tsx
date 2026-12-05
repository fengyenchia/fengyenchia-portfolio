export default function ProjectTimeBadge({ value }: { value?: string | null }) {
  const label = value?.trim();
  if (!label) return null;

  return (
    <span className="project-tag max-w-full shrink-0 wrap-anywhere text-left md:max-w-2/3 md:text-center">
      {label}
    </span>
  );
}
