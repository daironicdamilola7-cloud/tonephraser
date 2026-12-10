'use client'

import { TIERS, type AccessMode } from '@/lib/tiers'
import { cn } from '@/lib/utils'

type ModeSwitchProps = {
  value: AccessMode
  onChange: (mode: AccessMode) => void
}

export function ModeSwitch({ value, onChange }: ModeSwitchProps) {
  return (
    <div role="group" aria-label="Access mode" className="flex flex-wrap gap-2">
      {TIERS.map((tier) => {
        const selected = tier.id === value
        return (
          <button
            key={tier.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(tier.id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors',
              selected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-foreground',
            )}
          >
            {tier.name}
            {tier.comingSoon && (
              <span
                className={cn(
                  'rounded-sm px-1.5 py-0.5 text-xs',
                  selected ? 'bg-primary-foreground/15' : 'bg-muted text-muted-foreground',
                )}
              >
                Soon
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
