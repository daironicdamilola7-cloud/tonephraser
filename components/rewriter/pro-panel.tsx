import { WaitlistForm } from '@/components/waitlist-form'

export function ProPanel() {
  return (
    <section
      aria-labelledby="pro-heading"
      className="flex flex-col gap-5 rounded-lg border border-dashed border-border bg-muted p-5 md:p-6"
    >
      <div className="flex items-center gap-3">
        <h2 id="pro-heading" className="font-serif text-2xl">
          Pro
        </h2>
        <span className="rounded-sm bg-primary px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-primary-foreground">
          Coming soon
        </span>
      </div>
      <p className="leading-relaxed text-muted-foreground">
        No API key needed, higher limits, and saved voice profiles. Join the waitlist to hear when Pro opens.
      </p>
      <WaitlistForm />
    </section>
  )
}
