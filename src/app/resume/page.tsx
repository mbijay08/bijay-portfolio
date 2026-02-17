export default function ResumePage() {
  return (
    <main className="space-y-4">
      <h1 className="text-3xl font-bold">Resume</h1>
      <p className="text-slate-700">
        <code className="px-1 bg-slate-100 rounded"></code>
      </p>
      <a
        className="inline-block rounded-xl bg-slate-900 text-white px-4 py-2 hover:bg-slate-800"
        href="/resume.pdf"
      >
        Download Resume
      </a>
    </main>
  );
}
