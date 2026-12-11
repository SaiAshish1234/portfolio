import { ArrowRight } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { ProductRender } from '../components/ProductRender'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound({ what = 'page' }: { what?: string }) {
  useDocumentTitle('Not found')
  return (
    <section className="container-page flex min-h-[80svh] flex-col justify-end pt-28 pb-6">
      <div className="mx-auto h-64 w-full max-w-2xl md:h-80" aria-hidden>
        <ProductRender kind="puck" tone="ivory" angle={168} />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-end">
        <h1 className="font-display text-hero">
          <span className="block">four oh</span>
          <span className="block">four</span>
        </h1>
        <div className="space-y-5 md:pb-3">
          <p className="max-w-xs text-[15px] leading-snug font-medium">This {what} has been turned upside down, or it never left the sketchbook.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              Back home
            </ButtonLink>
            <ButtonLink to="/works" variant="outline">
              See the works
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
