function OutputPanel() {
  return (
    <div className="flex flex-col h-full">
      <h2 className="mb-2 text-sm font-semibold text-slate-300">
        Analysis
      </h2>
      <div className="flex flex-1 min-h-[400px] items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-800/50 p-6 text-center text-slate-500">
        Your explanation and bug report will appear here.
      </div>
    </div>
  )
}

export default OutputPanel