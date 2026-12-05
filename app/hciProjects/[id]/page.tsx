import ProjectArticlePage, { getProjectPageMetadata, getProjectPageParams, type ProjectRouteProps } from "@/components/ProjectArticlePage";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectPageParams("hci");
}

export function generateMetadata({ params }: ProjectRouteProps) {
  return getProjectPageMetadata("hci", params);
}

export default function HciProjectPage({ params }: ProjectRouteProps) {
  return <ProjectArticlePage section="hci" params={params} />;
}
