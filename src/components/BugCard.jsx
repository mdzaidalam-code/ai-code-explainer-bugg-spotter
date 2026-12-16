const SEVERITY_STYLES = {
  high: {
    label: 'High',
    badge: 'border-red-500/50 bg-red-500/20 text-red-300',
    accent: 'border-l-red-500',
  },
  medium: {
    label: 'Medium',
    badge: 'border-amber-500/50 bg-amber-500/20 text-amber-300',
    accent: 'border-l-amber-500',
  },
  low: {
    label: 'Low',
    badge: 'border-sky-500/50 bg-sky-500/20 text-sky-300',
    accent: 'border-l-sky-500',
  },
}

function BugCard({ bug }) {
  const style = SEVERITY_STYLES[bug.severity] ?? SEVERITY_STYLES.low

  return (
    <article
      className={`rounded-lg border border-l-4 border-slate-700 bg-slate-900 p-4 ${style.accent}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
        >
          {style.label}
        </span>
        {bug.line && (
          <span className="text-xs text-slate-500">Line {bug.line}</span>
        )}
      </div>

      <h4 className="mt-2 font-semibold text-slate-100">{bug.title}</h4>
      <p className="mt-1 text-sm leading-relaxed text-slate-300">
        {bug.description}
      </p>

      <div className="mt-3 rounded-md bg-slate-950 p-3">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-emerald-400">
          Suggested fix
        </p>
        <p className="whitespace-pre-line font-mono text-sm text-slate-300">
          {bug.fix}
        </p>
      </div>
    </article>
  )
}

export default BugCard
