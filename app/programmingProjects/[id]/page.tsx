import ProjectArticlePage, { getProjectPageMetadata, getProjectPageParams, type ProjectRouteProps } from "@/components/ProjectArticlePage";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectPageParams("programming");
}

export function generateMetadata({ params }: ProjectRouteProps) {
  return getProjectPageMetadata("programming", params);
}

export default function ProgrammingProjectPage({ params }: ProjectRouteProps) {
  return <ProjectArticlePage section="programming" params={params} />;
}
