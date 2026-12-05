import ProgrammingCard from "@/app/programmingProjects/_components/programmingCard";
import type { Project } from "@/lib/project-markdown";

export default function ProgrammingProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 w-full">
      {projects.map((project) => (
        <ProgrammingCard key={project.id} project={project} />
      ))}
    </div>
  );
}
