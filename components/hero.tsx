import Link from 'next/link'

const BEFORE_TEXT =
  "In today's fast-paced world, our innovative platform seamlessly empowers teams to leverage cutting-edge solutions."
const AFTER_TEXT = 'Our platform helps teams get their work done faster.'

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="grid items-center gap-12 py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:py-24">
      <div className="flex flex-col gap-6">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
          AI tone and voice rewriting tool
        </p>
        <h1 id="hero-heading" className="font-serif text-5xl leading-[1.05] text-balance md:text-6xl">
          Rewrite any draft in the tone you mean.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Pick professional, friendly, casual or confident. Or paste a sample of your own writing and match your voice.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/rewrite?mode=demo"
            className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:opacity-90"
          >
            Try the free demo
          </Link>
          <Link href="/pricing" className="rounded-md border border-border px-5 py-3 font-medium hover:border-foreground">
            See pricing
          </Link>
        </div>
      </div>

      <figure className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 md:p-8">
        <figcaption className="text-sm text-muted-foreground">Example, confident tone</figcaption>
        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-muted-foreground">Before</h2>
          <p className="font-serif text-2xl leading-snug text-muted-foreground line-through decoration-1">{BEFORE_TEXT}</p>
        </div>
        <div className="flex flex-col gap-2 border-t border-border pt-6">
          <h2 className="text-sm font-medium text-primary">After</h2>
          <p className="font-serif text-2xl leading-snug">{AFTER_TEXT}</p>
        </div>
      </figure>
    </section>
  )
}
