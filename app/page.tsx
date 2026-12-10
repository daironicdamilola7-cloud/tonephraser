import { FAQ } from '@/components/faq'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { TierCards } from '@/components/tier-cards'

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <Hero />
      <HowItWorks />
      <section aria-labelledby="tiers-heading" className="border-t border-border py-16 md:py-20">
        <h2 id="tiers-heading" className="font-serif text-3xl md:text-4xl">
          Three ways to use Tonephraser
        </h2>
        <div className="mt-10">
          <TierCards />
        </div>
      </section>
      <section aria-labelledby="faq-heading" className="border-t border-border py-16 md:py-20">
        <h2 id="faq-heading" className="font-serif text-3xl md:text-4xl">
          Questions
        </h2>
        <div className="mt-8 max-w-3xl">
          <FAQ />
        </div>
      </section>
    </main>
  )
}
