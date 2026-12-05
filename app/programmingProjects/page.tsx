export const revalidate = 3600;

import { getProjects } from "@/lib/project-markdown";
import { getPageMetadata } from "@/lib/seo";
import ProgrammingProjectList from "./_components/ProgrammingProjectList";

import FadeIn from "@/components/fadeIn";

export const metadata = getPageMetadata("programmingProjects", "/programmingProjects");

export default async function Programming_Project() {
  const projects = await getProjects("programming");

  return (
    <div className="custom-scrollbar w-full h-full p-4 md:p-8 lg:rounded-xl bg-surface-panel overflow-y-auto overflow-x-hidden flex flex-col gap-10">

      <div className="flex flex-col gap-3 lg:gap-6 text-secondary w-full">
        {/* Programming Projects */}
        <FadeIn>
          <div className="flex justify-between">
            <h1 className="title">Programming Projects</h1>
          </div>
        </FadeIn>
        <hr className="border-primary/20" />

        {/* all cards */}
        <FadeIn>
          <ProgrammingProjectList projects={projects} />
        </FadeIn>
      </div>

    </div>
  );
}
