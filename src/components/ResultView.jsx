import BugCard from './BugCard'

const SEVERITY_ORDER = { high: 0, medium: 1, low: 2 }

function ResultView({ result }) {
  const { language, explanation, bugs } = result

  const sortedBugs = [...bugs].sort(
    (a, b) =>
      (SEVERITY_ORDER[a.severity] ?? 3) - (SEVERITY_ORDER[b.severity] ?? 3)
  )

  return (
    <div className="space-y-8 text-left">
      <section>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-semibold text-white">Explanation</h3>
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            {language}
          </span>
        </div>
        <p className="whitespace-pre-line leading-relaxed text-slate-300">
          {explanation}
        </p>
      </section>

      <section>
        <h3 className="mb-3 text-lg font-semibold text-white">
          Bug Report
          <span className="ml-2 text-sm font-normal text-slate-400">
            ({bugs.length} found)
          </span>
        </h3>

        {sortedBugs.length === 0 ? (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4 text-emerald-300">
            No bugs found. Nice work.
          </div>
        ) : (
          <div className="space-y-4">
            {sortedBugs.map((bug, index) => (
              <BugCard key={index} bug={bug} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default ResultView