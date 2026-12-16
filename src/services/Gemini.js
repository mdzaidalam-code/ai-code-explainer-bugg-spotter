const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL = 'gemini-3.5-flash-lite'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`
const TIMEOUT_MS = 30000

// Describes the exact JSON shape we want back from Gemini
const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    language: { type: 'STRING' },
    explanation: { type: 'STRING' },
    bugs: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          severity: { type: 'STRING', enum: ['low', 'medium', 'high'] },
          line: { type: 'STRING' },
          title: { type: 'STRING' },
          description: { type: 'STRING' },
          fix: { type: 'STRING' },
        },
        required: ['severity', 'title', 'description', 'fix'],
      },
    },
  },
  required: ['language', 'explanation', 'bugs'],
}

const SYSTEM_PROMPT = `You are an expert software engineer who explains code clearly to developers of all levels.
Identify the programming language, explain what the code does in plain English, and find bugs,
logic errors, edge-case failures, and security issues. If the code has no bugs, return an empty bugs array.
Keep explanations concise and avoid jargon where possible.`

export async function analyzeCode(code) {
  if (!API_KEY) {
    throw new Error('Missing API key. Add VITE_GEMINI_API_KEY to .env.local and restart the dev server.')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  let response
  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts: [{ text: `Analyze this code:\n\n${code}` }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
      signal: controller.signal,
    })
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('The request timed out. Please try again.')
    }
    throw new Error('Network error. Check your internet connection.')
  } finally {
    clearTimeout(timer)
  }

  if (!response.ok) {
    throw new Error(await describeHttpError(response))
  }

  const data = await response.json()
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text

  if (!text) {
    throw new Error('Gemini returned an empty response. Try again.')
  }

  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('Gemini returned a response in an unexpected format. Try again.')
  }

  return {
    language: parsed.language ?? 'Unknown',
    explanation: parsed.explanation ?? '',
    bugs: Array.isArray(parsed.bugs) ? parsed.bugs : [],
  }
}

async function describeHttpError(response) {
  let apiMessage = ''
  try {
    const body = await response.json()
    apiMessage = body.error?.message ?? ''
  } catch {
    // Response body wasn't JSON; fall through to the status-based message
  }

  const keyRejected =
    response.status === 401 ||
    response.status === 403 ||
    apiMessage.toLowerCase().includes('api key not valid')

  if (keyRejected) {
    return 'Your API key was rejected. Check that it is correct in .env.local, then restart the dev server.'
  }
  
  switch (response.status) {
    case 400:
      return `Bad request: ${apiMessage || 'the code could not be processed.'}`
    case 403:
      return 'Your API key was rejected. Check that it is valid and has access to the Gemini API.'
     case 404:
      return 'The Gemini model was not found. The model name in src/services/gemini.js may need updating.'
    case 429:
      return 'Too many requests. Wait a moment and try again.'
    case 500:
    case 503:
      return 'Gemini is temporarily unavailable. Please try again shortly.'
    default:
      return `Request failed (${response.status}). ${apiMessage}`.trim()
  }
}