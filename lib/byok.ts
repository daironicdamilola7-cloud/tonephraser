import type { RewriteInput } from './rewrite-input'
import { buildSystemPrompt, buildUserMessage } from './rewrite-prompt'
import type { ModelId } from './tones'

const ANTHROPIC_MESSAGES_URL = 'https://api.anthropic.com/v1/messages'
const ANTHROPIC_VERSION = '2023-06-01'
const STORAGE_KEY = 'tonephraser:anthropic-api-key'
const STORAGE_CHANGE_EVENT = 'tonephraser:api-key-change'
export const KEY_PREFIX = 'sk-ant-'

export type ApiKeyErrorCode =
  | 'missing_key'
  | 'invalid_key'
  | 'insufficient_credit'
  | 'rate_limited'
  | 'network'
  | 'unexpected'

export class ApiKeyError extends Error {
  readonly code: ApiKeyErrorCode

  constructor(code: ApiKeyErrorCode, message: string) {
    super(message)
    this.name = 'ApiKeyError'
    this.code = code
  }
}

type AnthropicMessageRequest = {
  model: ModelId
  max_tokens: number
  system?: string
  messages: { role: 'user'; content: string }[]
}

type AnthropicMessageResponse = {
  content?: { type: string; text?: string }[]
}

export function isWellFormedKey(key: string): boolean {
  const trimmed = key.trim()
  return trimmed.startsWith(KEY_PREFIX) && trimmed.length > KEY_PREFIX.length
}

export function maskKey(key: string): string {
  return `${KEY_PREFIX}••••${key.slice(-4)}`
}

export function readStoredKey(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || null
  } catch {
    return null
  }
}

export function writeStoredKey(key: string): void {
  window.localStorage.setItem(STORAGE_KEY, key.trim())
  window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT))
}

export function clearStoredKey(): void {
  window.localStorage.removeItem(STORAGE_KEY)
  window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT))
}

export function subscribeToStoredKey(onChange: () => void): () => void {
  window.addEventListener(STORAGE_CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(STORAGE_CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

export async function testStoredKey(key: string, model: ModelId): Promise<void> {
  await sendMessage(key, {
    model,
    max_tokens: 1,
    messages: [{ role: 'user', content: 'Reply with OK.' }],
  })
}

export async function rewriteWithOwnKey({
  key,
  model,
  text,
  tone,
  voiceSample,
}: RewriteInput & { key: string; model: ModelId }): Promise<string> {
  const data = await sendMessage(key, {
    model,
    max_tokens: 1024,
    system: buildSystemPrompt(tone, voiceSample),
    messages: [{ role: 'user', content: buildUserMessage(text, voiceSample) }],
  })

  const rewritten = (data.content ?? [])
    .flatMap((block) => (block.type === 'text' && block.text ? [block.text] : []))
    .join('')
    .trim()

  if (!rewritten) {
    throw new ApiKeyError('unexpected', 'Anthropic returned no text. Try again.')
  }
  return rewritten
}

async function sendMessage(key: string, body: AnthropicMessageRequest): Promise<AnthropicMessageResponse> {
  if (!key) {
    throw new ApiKeyError('missing_key', 'Add your Anthropic API key first.')
  }

  let response: Response
  try {
    response = await fetch(ANTHROPIC_MESSAGES_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': ANTHROPIC_VERSION,
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify(body),
    })
  } catch {
    throw new ApiKeyError('network', 'Could not reach Anthropic. Check your connection and try again.')
  }

  if (!response.ok) {
    throw await toApiKeyError(response)
  }
  return (await response.json()) as AnthropicMessageResponse
}

async function toApiKeyError(response: Response): Promise<ApiKeyError> {
  const detail = await readErrorDetail(response)

  if (response.status === 402 || /credit balance|insufficient/i.test(detail)) {
    return new ApiKeyError(
      'insufficient_credit',
      'This key has insufficient credit. Add credit in your Anthropic account, then try again.',
    )
  }
  if (response.status === 401 || response.status === 403) {
    return new ApiKeyError('invalid_key', 'Anthropic rejected this key. Check that it is copied correctly and still active.')
  }
  if (response.status === 429) {
    return new ApiKeyError('rate_limited', 'Anthropic rate limit reached for this key. Wait a moment and try again.')
  }
  return new ApiKeyError('unexpected', `Anthropic returned an error (HTTP ${response.status}). Try again.`)
}

async function readErrorDetail(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: { message?: string } }
    return data.error?.message ?? ''
  } catch {
    return ''
  }
}
