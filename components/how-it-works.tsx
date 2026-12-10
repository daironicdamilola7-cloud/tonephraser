const STEPS = [
  {
    title: 'Paste your text',
    body: 'Drop in a draft, a paragraph or a full email, up to 3,000 characters.',
  },
  {
    title: 'Choose a tone or match your voice',
    body: 'Pick professional, friendly, casual or confident. Turn on Match my voice and paste a sample of your own writing to copy its rhythm.',
  },
  {
    title: 'Copy the rewrite',
    body: 'Review the result, then copy it into your document, inbox or CMS.',
  },
] as const

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="border-t border-border py-16 md:py-20">
      <h2 id="how-heading" className="font-serif text-3xl md:text-4xl">
        How it works
      </h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-3 border-t border-foreground pt-5">
            <span className="text-sm text-muted-foreground">Step {index + 1}</span>
            <h3 className="text-lg font-medium">{step.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
