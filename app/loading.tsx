export default function Loading() {
  return <main className="mx-auto max-w-6xl animate-pulse px-6 py-24" aria-label="Loading page" aria-busy="true">
    <div className="h-3 w-28 rounded bg-[var(--line)]" />
    <div className="mt-6 h-16 max-w-3xl rounded-2xl bg-[var(--line)]" />
    <div className="mt-8 h-6 max-w-xl rounded bg-[var(--line)]" />
    <div className="mt-16 grid gap-5 md:grid-cols-3"><div className="h-60 rounded-2xl bg-[var(--line)]" /><div className="h-60 rounded-2xl bg-[var(--line)]" /><div className="h-60 rounded-2xl bg-[var(--line)]" /></div>
  </main>;
}
