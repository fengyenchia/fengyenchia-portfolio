import Image from "next/image";
import Link from "next/link";
import ProjectTimeBadge from "@/components/ProjectTimeBadge";
import type { Project } from "@/lib/project-markdown";
import { projectDetailPath } from "@/lib/project-paths";

export default function HciProjectCard({ project, eagerImage = false }: { project: Project; eagerImage?: boolean }) {
  const { id, title, cover, summary, time, members, cardLinks } = project;
  const membersId = members.length ? `project-${id}-members` : undefined;

  return (
    <article className="flex h-full flex-col gap-4 rounded-inner bg-surface-card p-4 shadow-lg shadow-primary/8 transition-colors hover:bg-white/25 md:p-6">
      <Link
        href={projectDetailPath("hci", id)}
        prefetch={false}
        transitionTypes={["page-navigation"]}
        aria-label={`查看介紹：${title}`}
        aria-describedby={membersId}
        className="group flex w-full flex-col gap-4 rounded-inner focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
      >
        {cover && (
          <div className="relative aspect-2/1 w-full overflow-hidden rounded-nested md:aspect-3/1">
            <Image
              src={cover}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, calc((100vw - 23rem) / 2)"
              loading={eagerImage ? "eager" : "lazy"}
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-col items-start gap-1 md:flex-row md:gap-4">
            <h2 className="subtitle min-w-0 wrap-break-word decoration-secondary/50 underline-offset-4 group-hover:underline group-focus-visible:underline md:flex-1">{title}</h2>
            <ProjectTimeBadge value={time} />
          </div>
          {membersId && <p id={membersId} className="wrap-anywhere text-sm text-primary italic">{members.join(", ")}</p>}
        </div>
        {summary && <p className="project-description line-clamp-3 text-primary">{summary}</p>}
      </Link>
      {cardLinks.length > 0 && (
        <div className="mt-auto flex flex-col gap-3">
          {cardLinks.map(({ href, label }, index) => (
            <a
              key={`${href}-${index}`}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="project-action inline-flex w-full items-center justify-center rounded-inner bg-white/30 px-4 py-3 text-secondary transition-colors hover:bg-white/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
