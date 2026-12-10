import type { Metadata } from 'next'
import { Rewriter } from '@/components/rewriter/rewriter'
import { isAccessMode } from '@/lib/tiers'

export const metadata: Metadata = {
  title: 'Rewrite',
  description: 'Rewrite text in a chosen tone, or in your own writing voice.',
}

type RewritePageProps = {
  searchParams: Promise<{ mode?: string | string[] }>
}

export default async function RewritePage({ searchParams }: RewritePageProps) {
  const { mode } = await searchParams
  const initialMode = isAccessMode(mode) ? mode : 'demo'

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl">Rewrite</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Paste your text, choose a tone, and get a rewrite that reads like a person wrote it.
        </p>
      </header>
      <Rewriter initialMode={initialMode} />
    </main>
  )
}
