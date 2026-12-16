import { useEffect, useState } from 'react'
import Header from './components/Header'
import CodeInput from './components/CodeInput'
import OutputPanel from './components/OutputPanel'
import HistoryList from './components/HistoryList'
import { analyzeCode } from './services/Gemini'
import {
  loadHistory,
  saveHistory,
  createHistoryEntry,
  trimHistory,
} from './services/history'

function App() {
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [history, setHistory] = useState(() => loadHistory())

  // Save to localStorage whenever the history changes
  useEffect(() => {
    saveHistory(history)
  }, [history])

  const handleSubmit = async () => {
    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const data = await analyzeCode(code)
      setResult(data)

      const entry = createHistoryEntry(code, data)
      setHistory((prev) => trimHistory([entry, ...prev]))
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectHistory = (entry) => {
    setCode(entry.code)
    setResult(entry.result)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeleteHistory = (id) => {
    setHistory((prev) => prev.filter((entry) => entry.id !== id))
  }

  const handleClearHistory = () => {
    if (window.confirm('Delete all saved analyses?')) {
      setHistory([])
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />

      <main className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-2">
        <CodeInput
          code={code}
          onCodeChange={setCode}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <OutputPanel result={result} error={error} isLoading={isLoading} />
      </main>

      <section className="px-6 pb-10">
        <HistoryList
          history={history}
          onSelect={handleSelectHistory}
          onDelete={handleDeleteHistory}
          onClear={handleClearHistory}
        />
      </section>
    </div>
  )
}

export default App