import type { Metadata } from 'next'
import { TierCards } from '@/components/tier-cards'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Start with the free demo, bring your own Anthropic key, or join the Pro waitlist.',
}

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl">Pricing</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Start with the free demo, bring your own Anthropic key for unlimited use, or join the waitlist for Pro.
        </p>
      </header>
      <TierCards />
    </main>
  )
}
