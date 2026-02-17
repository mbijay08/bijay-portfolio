import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found | Bijay Moktan" };
  }

  return {
    title: `${project.title} | Bijay Moktan`,
    description: project.shortDesc,
    openGraph: {
      title: `${project.title} | Bijay Moktan`,
      description: project.shortDesc,
      type: "article",
    },
  };
}

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/projects"
          className="inline-block text-sm underline text-slate-700 dark:text-slate-300"
        >
          ← Back to Projects
        </Link>

        <h1 className="text-3xl font-bold">{project.title}</h1>
        <p className="text-slate-700 dark:text-slate-300 max-w-3xl">
          {project.longDesc}
        </p>
      </div>

      {project.image && (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          width={1200}
          height={675}
          className="rounded-xl border object-cover"
          priority
        />
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Highlights</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Tech</h2>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md bg-slate-100 px-2 py-1 text-sm dark:bg-slate-800"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="flex gap-4">
        {project.codeUrl && (
          <a
            className="rounded-xl border px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-900"
            href={project.codeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Code
          </a>
        )}
        {project.demoUrl && (
          <a
            className="rounded-xl bg-slate-900 text-white px-4 py-2 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo
          </a>
        )}
      </section>
    </main>
  );
}
