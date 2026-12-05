export const projectListPaths = {
  design: "/designProjects",
  programming: "/programmingProjects",
  hci: "/hciProjects",
} as const;

export function projectDetailPath(
  section: keyof typeof projectListPaths,
  id: string,
) {
  return `${projectListPaths[section]}/${encodeURIComponent(id)}`;
}
