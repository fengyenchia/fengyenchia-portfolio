import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/project-markdown";
import { projectDetailPath, projectListPaths } from "@/lib/project-paths";

const baseUrl = "https://www.fengyenchia.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [designProjects, programmingProjects, hciProjects] = await Promise.all([
    getProjects("design"),
    getProjects("programming"),
    getProjects("hci"),
  ]);

  const detailPaths = [
    ...(hciProjects.length > 0 ? [projectListPaths.hci] : []),
    ...[...designProjects, ...programmingProjects, ...hciProjects]
      .filter(({ section, canonicalSection }) => section === canonicalSection)
      .map(({ id, section }) => projectDetailPath(section, id)),
  ];

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/3dWorks`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/designProjects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/exhibitionWorks`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/programmingProjects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...detailPaths.map((path) => ({ url: `${baseUrl}${path}` })),
  ];
}
