import { isTone, LIMITS, type Tone } from './tones'

export type RewriteInput = {
  text: string
  tone: Tone
  voiceSample?: string
}

type ParseResult = { ok: true; value: RewriteInput } | { ok: false; message: string }

export function parseRewriteInput(body: unknown): ParseResult {
  if (typeof body !== 'object' || body === null) {
    return invalid('Request body must be a JSON object.')
  }

  const { text, tone, voiceSample } = body as Record<string, unknown>

  if (typeof text !== 'string') {
    return invalid('Text is required.')
  }
  const trimmedText = text.trim()
  if (trimmedText.length === 0 || trimmedText.length > LIMITS.textMax) {
    return invalid(`Text must be 1 to ${LIMITS.textMax} characters.`)
  }

  if (!isTone(tone)) {
    return invalid('Choose one of the supported tones.')
  }

  if (voiceSample !== undefined && voiceSample !== null && typeof voiceSample !== 'string') {
    return invalid('Writing sample must be text.')
  }
  const trimmedSample = typeof voiceSample === 'string' ? voiceSample.trim() : ''
  if (trimmedSample.length > LIMITS.voiceMax) {
    return invalid(`Writing sample must be at most ${LIMITS.voiceMax} characters.`)
  }

  return {
    ok: true,
    value: { text: trimmedText, tone, voiceSample: trimmedSample || undefined },
  }
}

function invalid(message: string): ParseResult {
  return { ok: false, message }
}
