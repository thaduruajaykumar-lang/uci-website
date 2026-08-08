import Image from "next/image";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-card">
      <div className="relative h-52 w-full bg-navy-100">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-navy">{project.title}</h3>
        {(project.industry || project.location) && (
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-accent">
            {[project.industry, project.location].filter(Boolean).join(" · ")}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {project.description}
        </p>
      </div>
    </div>
  );
}
