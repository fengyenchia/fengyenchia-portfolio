import type { Metadata } from "next";
import { getProjects } from "@/lib/project-markdown";
import { projectListPaths } from "@/lib/project-paths";
import { getPageMetadata } from "@/lib/seo";
import HciProjectCard from "./_components/HciProjectCard";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const projects = await getProjects("hci");
  return {
    ...getPageMetadata("hciProjects", projectListPaths.hci),
    ...(projects.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function HciProjectsPage() {
  const projects = await getProjects("hci");

  return (
    <div className="custom-scrollbar flex h-full w-full flex-col gap-4 overflow-x-hidden overflow-y-auto bg-surface-panel p-4 text-secondary md:p-8 lg:gap-6 lg:rounded-xl">
      <h1 className="title">HCI Projects</h1>
      <hr className="border-primary/20" />

      {projects.length > 0 && (
        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, index) => (
            <HciProjectCard key={project.id} project={project} eagerImage={index === 0} />
          ))}
        </div>
      )}
    </div>
  );
}
