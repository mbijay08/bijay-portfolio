import Image from "next/image";
import type { Project } from "@/data/projects";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="rounded-2xl border overflow-hidden bg-white dark:bg-slate-950">
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        width={800}
        height={450}
        className="object-cover"
      />

      <div className="p-5 space-y-3">
        <h2 className="font-semibold">{project.title}</h2>
        <p className="text-slate-700 dark:text-slate-300">
          {project.shortDesc}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800"
            >
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-block text-sm underline"
        >
          View details →
        </Link>
      </div>
    </div>
  );
}
