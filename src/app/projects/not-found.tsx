import Link from "next/link";

export default function ProjectsNotFound() {
  return (
    <main className="space-y-4">
      <h1 className="text-3xl font-bold">Project not found</h1>
      <p className="text-slate-700 dark:text-slate-300">
        That project URL doesn’t exist (or the project was removed).
      </p>
      <Link className="underline" href="/projects">
        Go back to Projects
      </Link>
    </main>
  );
}
