export const ACCESS_MODES = ['demo', 'byok', 'pro'] as const

export type AccessMode = (typeof ACCESS_MODES)[number]

export function isAccessMode(value: unknown): value is AccessMode {
  return ACCESS_MODES.some((mode) => mode === value)
}

export type Tier = {
  id: AccessMode
  name: string
  price: string
  summary: string
  features: readonly string[]
  comingSoon: boolean
  cta: { href: string; label: string } | null
}

export const TIERS: readonly Tier[] = [
  {
    id: 'demo',
    name: 'Free demo',
    price: 'Free',
    summary: 'Try it instantly. No sign-up and no API key.',
    features: [
      'Rewrites run on our Anthropic key, kept on the server',
      'Claude Haiku 5.5',
      '5 rewrites per day',
    ],
    comingSoon: false,
    cta: { href: '/rewrite?mode=demo', label: 'Try the free demo' },
  },
  {
    id: 'byok',
    name: 'Your own key',
    price: 'Free',
    summary: 'For developers who already have an Anthropic API key.',
    features: [
      'Unlimited rewrites',
      'Choose Claude Haiku 5.5 or Sonnet 5.5',
      'Key stays in your browser and usage bills to your Anthropic account',
    ],
    comingSoon: false,
    cta: { href: '/rewrite?mode=byok', label: 'Use your own key' },
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 'Coming soon',
    summary: 'Managed access with nothing to set up.',
    features: ['No API key needed', 'Higher limits', 'Saved voice profiles'],
    comingSoon: true,
    cta: null,
  },
]
