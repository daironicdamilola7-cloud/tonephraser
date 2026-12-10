import type { RewriteInput } from './rewrite-input'

const GENERIC_ERROR = 'Rewriting failed. Please try again.'

type RewriteApiResponse = {
  text?: string
  error?: { message?: string }
}

export async function rewriteViaDemo(input: RewriteInput): Promise<string> {
  let response: Response
  try {
    response = await fetch('/api/rewrite', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(input),
    })
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  }

  const data = (await response.json().catch(() => null)) as RewriteApiResponse | null

  if (!response.ok) {
    throw new Error(data?.error?.message ?? GENERIC_ERROR)
  }
  if (!data?.text) {
    throw new Error(GENERIC_ERROR)
  }
  return data.text
}
