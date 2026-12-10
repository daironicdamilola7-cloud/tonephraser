export const TONES = [
  { value: 'professional', label: 'Professional' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'casual', label: 'Casual' },
  { value: 'confident', label: 'Confident' },
] as const

export type Tone = (typeof TONES)[number]['value']

export function isTone(value: unknown): value is Tone {
  return TONES.some((tone) => tone.value === value)
}

export const MODELS = [
  { value: 'claude-haiku-5-5', label: 'Claude Haiku 5.5' },
  { value: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5' },
] as const

export type ModelId = (typeof MODELS)[number]['value']

export function isModelId(value: unknown): value is ModelId {
  return MODELS.some((model) => model.value === value)
}

export const DEMO_MODEL: ModelId = 'claude-haiku-5-5'
export const DEFAULT_MODEL: ModelId = 'claude-haiku-5-5'

export const LIMITS = {
  textMax: 3000,
  voiceMax: 3000,
} as const
