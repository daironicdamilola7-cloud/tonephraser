import { FAQ_ITEMS } from '@/lib/faq'

export function FAQ() {
  return (
    <dl>
      {FAQ_ITEMS.map((item) => (
        <div key={item.question} className="border-t border-border py-6 first:border-t-foreground">
          <dt className="text-lg font-medium">{item.question}</dt>
          <dd className="mt-2 leading-relaxed text-muted-foreground">{item.answer}</dd>
        </div>
      ))}
    </dl>
  )
}
