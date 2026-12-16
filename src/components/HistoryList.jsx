function HistoryList({ history, onSelect, onDelete, onClear }) {
  if (history.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No saved analyses yet. Your results will appear here.
      </p>
    )
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-300">
          Recent Analyses
          <span className="ml-2 font-normal text-slate-500">({history.length})</span>
        </h2>
        <button
          onClick={onClear}
          className="text-xs text-red-400 transition hover:text-red-300"
        >
          Clear all
        </button>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {history.map((entry) => {
          const firstLine = entry.code.split('\n')[0].trim().slice(0, 60)
          const bugCount = entry.result.bugs.length

          return (
            <li
              key={entry.id}
              className="group relative rounded-lg border border-slate-700 bg-slate-800/50 p-4 transition hover:border-emerald-500/60"
            >
              <button
                onClick={() => onSelect(entry)}
                className="block w-full text-left"
              >
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-300">
                    {entry.result.language}
                  </span>
                  <span className="text-slate-500">
                    {bugCount} {bugCount === 1 ? 'bug' : 'bugs'}
                  </span>
                </div>
                <p className="mt-2 truncate font-mono text-sm text-slate-200">
                  {firstLine || '(empty)'}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {new Date(entry.createdAt).toLocaleString()}
                </p>
              </button>

              <button
                onClick={() => onDelete(entry.id)}
                aria-label="Delete this analysis"
                className="absolute right-2 top-2 rounded px-2 py-1 text-xs text-slate-500 opacity-0 transition hover:text-red-400 group-hover:opacity-100 focus:opacity-100"
              >
                ✕
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default HistoryList