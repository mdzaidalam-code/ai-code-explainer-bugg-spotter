import ResultView from './ResultView'

function OutputPanel({ result, error, isLoading }) {
  if (result) {
    return (
      <div className="flex flex-col h-full">
        <h2 className="mb-2 text-sm font-semibold text-slate-300">Analysis</h2>
        <div className="flex-1 min-h-[400px] overflow-auto rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <ResultView result={result} />
        </div>
      </div>
    )
  }

  let content

  if (isLoading) {
    content = (
      <div className="flex flex-col items-center gap-3 text-emerald-400">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-400 border-t-transparent" />
        <p>Reading your code...</p>
      </div>
    )
  } else if (error) {
    content = (
      <div className="w-full rounded-lg border border-red-500/50 bg-red-950/40 p-4 text-left text-red-300">
        <p className="font-semibold">Something went wrong</p>
        <p className="mt-1 text-sm">{error}</p>
      </div>
    )
  } else {
    content = <p>Your explanation and bug report will appear here.</p>
  }

  return (
    <div className="flex flex-col h-full">
      <h2 className="mb-2 text-sm font-semibold text-slate-300">Analysis</h2>
      <div className="flex flex-1 min-h-[400px] items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-800/50 p-6 text-center text-slate-500">
        {content}
      </div>
    </div>
  )
}

export default OutputPanel