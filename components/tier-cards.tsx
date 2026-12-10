import { Check } from 'lucide-react'
import Link from 'next/link'
import { WaitlistForm } from '@/components/waitlist-form'
import { TIERS } from '@/lib/tiers'
import { cn } from '@/lib/utils'

export function TierCards() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {TIERS.map((tier) => (
        <li key={tier.id} className="flex">
          <article
            className={cn(
              'flex w-full flex-col gap-5 rounded-lg border p-6',
              tier.comingSoon ? 'border-dashed border-border bg-muted' : 'border-border bg-card',
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-serif text-2xl">{tier.name}</h3>
              {tier.comingSoon && (
                <span className="rounded-sm bg-primary px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-primary-foreground">
                  Coming soon
                </span>
              )}
            </div>
            <p className="text-lg font-medium">{tier.price}</p>
            <p className="leading-relaxed text-muted-foreground">{tier.summary}</p>
            <ul className="flex flex-col gap-2 text-sm">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            {tier.cta && (
              <Link
                href={tier.cta.href}
                className="mt-auto rounded-md bg-primary px-4 py-2.5 text-center font-medium text-primary-foreground hover:opacity-90"
              >
                {tier.cta.label}
              </Link>
            )}
            {tier.comingSoon && (
              <div className="mt-auto">
                <WaitlistForm />
              </div>
            )}
          </article>
        </li>
      ))}
    </ul>
  )
}
