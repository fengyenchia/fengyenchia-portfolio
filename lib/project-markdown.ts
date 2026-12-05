import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { parseDocument } from "yaml";
import { projectListPaths } from "./project-paths";
import { readRequiredProjectSortDate } from "./project-time";

export type ProjectSection = keyof typeof projectListPaths;
type CardLink = { href: string; label: string };

export type Project = {
  id: string;
  section: ProjectSection;
  canonicalSection: ProjectSection;
  title: string;
  summary: string;
  cover: string;
  time: string;
  sortDate: string;
  members: string[];
  tags: string[];
  cardLinks: CardLink[];
  markdown: string;
};

type ListingOverride = { section: ProjectSection; cardLinks?: CardLink[] };
type CatalogEntry = { project: Project; filename: string; listings: ListingOverride[] };

const projectSections = Object.keys(projectListPaths) as ProjectSection[];
const safeProjectSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const defaultCardLabels = {
  design: ["查看專案"],
  programming: ["查看網站", "Github"],
  hci: ["GitHub"],
} satisfies Record<ProjectSection, string[]>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown, field: string): string {
  if (value == null) return "";
  if (typeof value !== "string") throw new Error(`${field} must be text.`);
  return value.trim();
}

function readTextList(value: unknown, field: string): string[] {
  if (value == null) return [];
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error(`${field} must be a list of text values.`);
  }
  return value.map((item: string) => item.trim()).filter(Boolean);
}

function readUrl(value: unknown, field: string): string {
  const href = readText(value, field);
  if (!href) return "";

  const unsafeWhitespace = /[\r\n\t]/.test(href);
  if (!unsafeWhitespace && href.startsWith("/") && !href.startsWith("//") && !href.includes("\\")) return href;

  if (!unsafeWhitespace && /^https?:\/\//i.test(href) && !href.includes("\\")) {
    try {
      const url = new URL(href);
      if (!url.username && !url.password) return href;
    } catch {
      // Report the field name below for invalid URLs.
    }
  }

  throw new Error(`${field} must be an HTTP(S) URL or a root-relative path.`);
}

function readCardLinks(value: unknown, section: ProjectSection, field: string): CardLink[] {
  if (value == null) return [];
  if (!Array.isArray(value)) throw new Error(`${field} must be a list of links.`);

  return value.map((link: unknown, index) => {
    const path = `${field}[${index}]`;
    if (!isRecord(link)) throw new Error(`${path} must have an href and an optional label.`);
    const href = readUrl(link.href, `${path}.href`);
    if (!href) throw new Error(`${path}.href is required.`);
    const label = readText(link.label, `${path}.label`) || defaultCardLabels[section][index] || "查看連結";
    return { href, label };
  });
}

function readListings(value: unknown, primarySection: ProjectSection): ListingOverride[] {
  if (value == null) return [];
  if (!isRecord(value)) throw new Error("listings must map project sections to overrides.");

  return Object.entries(value).map(([key, override]) => {
    const section = projectSections.find((candidate) => candidate === key);
    if (!section || section === primarySection) throw new Error(`Invalid alternate section: listings.${key}.`);
    if (!isRecord(override)) throw new Error(`listings.${key} must be an object.`);
    const cardLinks = override.cardLinks === undefined
      ? undefined
      : readCardLinks(override.cardLinks, section, `listings.${key}.cardLinks`);
    return { section, cardLinks };
  });
}

function parseProjectFile(source: string, section: ProjectSection, id: string, filename: string): CatalogEntry {
  try {
    const content = source.replace(/^\uFEFF/, "");
    const frontmatter = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(content);
    if (!frontmatter) throw new Error("Expected YAML frontmatter between --- lines at the beginning of the file.");

    const doc = parseDocument(frontmatter[1], { stringKeys: true, uniqueKeys: true });
    const issue = doc.errors[0] ?? doc.warnings[0];
    if (issue) throw issue;
    const metadata: unknown = doc.toJS({ maxAliasCount: 0 });
    if (!isRecord(metadata)) throw new Error("Project metadata must be a mapping.");
    const title = readText(metadata.title, "title");
    if (!title) throw new Error("title is required.");
    const time = typeof metadata.time === "number" && Number.isFinite(metadata.time)
      ? String(metadata.time)
      : readText(metadata.time, "time");

    return {
      filename,
      listings: readListings(metadata.listings, section),
      project: {
        id,
        section,
        canonicalSection: section,
        title,
        summary: readText(metadata.summary, "summary"),
        cover: readUrl(metadata.cover, "cover"),
        time,
        sortDate: readRequiredProjectSortDate(metadata.sortDate),
        members: readTextList(metadata.members, "members"),
        tags: [...new Set(readTextList(metadata.tags, "tags"))],
        cardLinks: readCardLinks(metadata.cardLinks, section, "cardLinks"),
        markdown: content.slice(frontmatter[0].length).trim(),
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Invalid project Markdown in ${filename}: ${message}`, { cause: error });
  }
}

async function readSection(section: ProjectSection): Promise<CatalogEntry[]> {
  const directory = join(process.cwd(), "app", projectListPaths[section].slice(1), "_content");
  try {
    const entries = await readdir(directory, { withFileTypes: true });
    return await Promise.all(entries.filter((entry) => entry.isFile() && entry.name.endsWith(".md")).map(async (entry) => {
      const id = entry.name.slice(0, -3);
      const filename = join(directory, entry.name);
      if (!safeProjectSlug.test(id)) throw new Error(`Project filename must be a lowercase slug, such as my-project.md: ${filename}`);
      return parseProjectFile(await readFile(filename, "utf8"), section, id, filename);
    }));
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT" && "path" in error && error.path === directory) {
      return [];
    }
    throw error;
  }
}

const readCatalog: () => Promise<Record<ProjectSection, Project[]>> = cache(async () => {
  const entries = (await Promise.all(projectSections.map(readSection))).flat();
  const projects: Record<ProjectSection, Project[]> = { design: [], programming: [], hci: [] };
  const sourcesByPath = new Map<string, string>();

  function registerProject(project: Project, filename: string) {
    const key = `${project.section}/${project.id}`;
    const duplicate = sourcesByPath.get(key);
    if (duplicate) throw new Error(`Duplicate project route ${key} in ${filename} and ${duplicate}.`);
    sourcesByPath.set(key, filename);
    projects[project.section].push(project);
  }

  for (const { project, filename, listings } of entries) {
    registerProject(project, filename);
    for (const { section, cardLinks } of listings) {
      registerProject({
        ...project,
        section,
        cardLinks: cardLinks ?? project.cardLinks,
      }, filename);
    }
  }

  for (const section of projectSections) {
    projects[section].sort((left, right) =>
      right.sortDate.localeCompare(left.sortDate) || left.id.localeCompare(right.id),
    );
  }
  return projects;
});

export async function getProjects(section: ProjectSection): Promise<Project[]> {
  return (await readCatalog())[section];
}

export async function findProject(section: ProjectSection, id: string): Promise<Project | null> {
  if (!safeProjectSlug.test(id)) return null;
  return (await getProjects(section)).find((project) => project.id === id) ?? null;
}
