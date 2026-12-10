'use client'

import { useId } from 'react'
import { TONES, type Tone } from '@/lib/tones'
import { cn } from '@/lib/utils'

type TonePickerProps = {
  value: Tone
  onChange: (tone: Tone) => void
}

export function TonePicker({ value, onChange }: TonePickerProps) {
  const labelId = useId()

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-2">
      <span id={labelId} className="text-sm font-medium">
        Tone
      </span>
      <div className="flex flex-wrap gap-2">
        {TONES.map((tone) => {
          const selected = tone.value === value
          return (
            <button
              key={tone.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(tone.value)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm transition-colors',
                selected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-foreground',
              )}
            >
              {tone.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
