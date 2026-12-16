function CodeInput({ code, onCodeChange, onSubmit, isLoading }) {
  return (
    <div className="flex flex-col h-full">
      <label htmlFor="code-input" className="mb-2 text-sm font-semibold text-slate-300">
        Your Code
      </label>
      <textarea
        id="code-input"
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        placeholder="Paste your code here..."
        spellCheck={false}
        className="flex-1 min-h-[400px] w-full resize-none rounded-lg border border-slate-700 bg-slate-950 p-4 font-mono text-sm text-slate-100 placeholder-slate-600 focus:border-emerald-500 focus:outline-none"
      />
      <button
        onClick={onSubmit}
        disabled={isLoading || !code.trim()}
        className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-slate-900 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? 'Analyzing...' : 'Analyze Code'}
      </button>
    </div>
  )
}

export default CodeInput