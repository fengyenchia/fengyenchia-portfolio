export default function ProjectTimeBadge({ value }: { value?: string | null }) {
  const label = value?.trim();
  if (!label) return null;

  return <span className="project-tag ml-auto max-w-full wrap-anywhere">{label}</span>;
}
