import DesignCard from "@/app/designProjects/_components/designCard";
import type { Project } from "@/lib/project-markdown";

export default function DesignProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {projects.map((project) => (
        <DesignCard key={project.id} project={project} />
      ))}
    </div>
  );
}
