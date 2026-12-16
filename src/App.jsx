import { useState } from 'react'
import Header from './components/Header'
import CodeInput from './components/CodeInput'
import OutputPanel from './components/OutputPanel'
import { analyzeCode } from './services/Gemini'

function App() {
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const data = await analyzeCode(code)
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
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
    </div>
  )
}

export default App