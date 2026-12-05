import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { Fragment } from "react";
import ProjectMarkdown from "./ProjectMarkdown";

interface ProjectDetailProps {
  backHref: string;
  backLabel: string;
  title: string;
  description: string;
  markdown?: string;
  time?: string;
  members?: readonly string[];
  tags?: readonly string[];
}

export default function ProjectDetail({
  backHref,
  backLabel,
  title,
  description,
  markdown,
  time,
  members = [],
  tags = [],
}: ProjectDetailProps) {
  const displayedTime = time?.trim();

  return (
    <div className="custom-scrollbar h-full min-h-0 w-full overflow-y-auto overflow-x-hidden bg-surface-panel p-4 md:p-8 lg:rounded-outer">
      <article className="flex w-full min-w-0 flex-col gap-6 text-secondary md:gap-8">
        <header className="flex flex-col gap-2">
          <Link
            href={backHref}
            transitionTypes={["page-navigation"]}
            aria-label={`回到 ${backLabel}`}
            className="group inline-flex size-11 items-center self-start rounded-nested text-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <IconArrowLeft
              aria-hidden="true"
              className="size-6 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-x-1 motion-safe:group-focus-visible:-translate-x-1"
            />
          </Link>
          <div className="flex flex-col gap-x-6 gap-y-3 md:flex-row md:items-baseline">
            <div className="flex min-w-0 flex-col gap-2 md:flex-1">
              <h1 className="title wrap-anywhere">{title}</h1>
              {members.length > 0 && (
                <p className="wrap-anywhere text-sm text-primary">
                  <span className="sr-only">成員：</span>
                  <span className="italic">
                    {members.map((member, index) => (
                      <Fragment key={`${member}-${index}`}>
                        {index > 0 && ", "}
                        {member === "馮妍嘉" ? (
                          <Link
                            href="/about"
                            transitionTypes={["page-navigation"]}
                            className="text-secondary underline decoration-secondary/50 underline-offset-4 hover:decoration-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                          >
                            {member}
                          </Link>
                        ) : member}
                      </Fragment>
                    ))}
                  </span>
                </p>
              )}
            </div>
            {(displayedTime || tags.length > 0) && (
              <div className="flex min-w-0 flex-col items-start gap-2 md:max-w-[40%] md:items-end md:text-right">
                {displayedTime && <p className="max-w-full wrap-anywhere text-sm text-primary">{displayedTime}</p>}
                {tags.length > 0 && (
                  <p className="max-w-full wrap-anywhere text-sm text-primary">
                    <span className="sr-only">作品標籤：</span>
                    {tags.join(", ")}
                  </p>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="flex w-full min-w-0 flex-col gap-4">
          {markdown ? (
            <ProjectMarkdown source={markdown} />
          ) : description.trim() && (
            <section className="flex flex-col gap-2">
              <h2 className="section-title">作品介紹</h2>
              <p className="whitespace-pre-line wrap-anywhere text-base/relaxed text-primary">{description}</p>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}
