import ProjectArticlePage, { getProjectPageMetadata, getProjectPageParams, type ProjectRouteProps } from "@/components/ProjectArticlePage";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectPageParams("design");
}

export function generateMetadata({ params }: ProjectRouteProps) {
  return getProjectPageMetadata("design", params);
}

export default function DesignProjectPage({ params }: ProjectRouteProps) {
  return <ProjectArticlePage section="design" params={params} />;
}
