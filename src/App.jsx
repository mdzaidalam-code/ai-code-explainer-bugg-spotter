import { useState } from 'react'
import Header from './components/Header'
import CodeInput from './components/CodeInput'
import OutputPanel from './components/OutputPanel'

function App() {
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Placeholder until Task 3 connects the Gemini API
  const handleSubmit = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 800)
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
        <OutputPanel />
      </main>
    </div>
  )
}

export default App