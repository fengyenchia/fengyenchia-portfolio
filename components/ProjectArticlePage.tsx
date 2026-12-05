import { notFound } from "next/navigation";
import { cache } from "react";
import ProjectDetail from "@/components/ProjectDetail";
import { findProject, getProjects, type ProjectSection } from "@/lib/project-markdown";
import { projectDetailPath, projectListPaths } from "@/lib/project-paths";
import { getProjectMetadata } from "@/lib/seo";

export type ProjectRouteProps = { params: Promise<{ id: string }> };

const backLabels: Record<ProjectSection, string> = {
  design: "Design Projects",
  programming: "Programming Projects",
  hci: "HCI Projects",
};

const getProject = cache(async (section: ProjectSection, id: string) => {
  const project = await findProject(section, id);
  if (!project) notFound();
  return project;
});

export async function getProjectPageParams(section: ProjectSection): Promise<{ id: string }[]> {
  return (await getProjects(section)).map(({ id }) => ({ id }));
}

export async function getProjectPageMetadata(section: ProjectSection, params: ProjectRouteProps["params"]) {
  const { id } = await params;
  const project = await getProject(section, id);
  return getProjectMetadata({
    title: project.title,
    description: project.summary,
    path: projectDetailPath(project.canonicalSection, project.id),
    image: project.cover || undefined,
  });
}

export default async function ProjectArticlePage({ section, params }: ProjectRouteProps & { section: ProjectSection }) {
  const { id } = await params;
  const project = await getProject(section, id);
  return (
    <ProjectDetail
      backHref={projectListPaths[section]}
      backLabel={backLabels[section]}
      title={project.title}
      description={project.summary}
      markdown={project.markdown}
      time={project.time}
      members={project.members}
      tags={project.tags}
    />
  );
}
