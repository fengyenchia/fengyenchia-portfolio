import Image from "next/image";
import Link from "next/link";
import ProjectTimeBadge from "@/components/ProjectTimeBadge";
import type { Project } from "@/lib/project-markdown";
import { projectDetailPath } from "@/lib/project-paths";

export default function ProgrammingCard({ project }: { project: Project }) {
  const { id, title, cover, summary, time, members, cardLinks } = project;
  const membersId = members.length ? `project-${id}-members` : undefined;

  return (
    <article className="project-card group flex w-full flex-col gap-4 rounded-inner bg-surface-card p-4 shadow-lg shadow-primary/8 md:p-6">
      <Link
        href={projectDetailPath("programming", id)}
        prefetch={false}
        transitionTypes={["page-navigation"]}
        aria-label={`查看介紹：${title}`}
        aria-describedby={membersId}
        className="group/project-link flex w-full flex-col gap-5 rounded-inner"
      >
        {cover && (
          <div className="relative aspect-2/1 w-full overflow-hidden rounded-nested bg-black/60 md:aspect-3/1">
            <Image src={cover} alt={title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" loading="lazy" className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]" />
          </div>
        )}
        <div className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-col items-start gap-1 md:flex-row md:gap-4">
              <h2 className="subtitle min-w-0 wrap-break-word decoration-secondary/50 md:flex-1">{title}</h2>
              <ProjectTimeBadge value={time} />
            </div>
            {membersId && <p id={membersId} className="wrap-anywhere text-sm text-primary italic">{members.join(", ")}</p>}
          </div>
          {summary && <p className="project-description text-primary">{summary}</p>}
        </div>
      </Link>
      {cardLinks.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row">
          {cardLinks.map(({ href, label }, index) => (
            <a
              key={`${href}-${index}`}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className={`project-action inline-flex w-full items-center justify-center rounded-inner px-4 py-3 text-secondary transition-colors hover:text-primary ${index === 0 ? "bg-white/30 hover:bg-white/50" : "bg-primary/12 hover:bg-primary/20"}`}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
