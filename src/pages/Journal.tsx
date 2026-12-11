import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { EmptyState, PageHeader, Tag } from '../components/Bits'
import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { Input } from '../components/Field'
import { ProductRender } from '../components/ProductRender'
import { POSTS, POST_TOPICS, TONES, type Post } from '../data'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function PostCover({ post, className }: { post: Post; className?: string }) {
  const c = post.cover
  if ('photo' in c) return <ProductRender kind="puck" tone="ivory" photo={c.photo} className={className} />
  return (
    <div className={className} style={{ background: TONES[c.tone].well }}>
      <div className="h-full w-full p-[10%]">
        <ProductRender kind={c.kind} tone={c.tone} angle={c.angle} />
      </div>
    </div>
  )
}

export function Journal() {
  useDocumentTitle('Journal')
  const [topic, setTopic] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = POSTS.filter((p) => (!topic || p.topic === topic) && (!q || (p.title + ' ' + p.excerpt).toLowerCase().includes(q)))
  return (
    <>
      <PageHeader eyebrow="Journal" title="notes from the build" intro="Short pieces on the choices behind the projects: AI, the frontend and a little security." />
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            <Chip selected={!topic} onClick={() => setTopic(null)}>
              All
            </Chip>
            {POST_TOPICS.map((t) => (
              <Chip key={t} selected={topic === t} onClick={() => setTopic(t)}>
                {t}
              </Chip>
            ))}
          </div>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search the journal</span>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <Input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-10" />
          </label>
        </div>
        {shown.length === 0 ? (
          <EmptyState
            icon={<Search className="size-5" aria-hidden />}
            title="No notes match"
            body={`Nothing in the journal matches “${query}”${topic ? ` in ${topic}` : ''}.`}
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('')
                  setTopic(null)
                }}
              >
                Clear search
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {shown.map((p) => (
              <li key={p.slug}>
                <Link to={`/journal/${p.slug}`} className="group block rounded-[var(--radius-lg)]">
                  <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] bg-mist">
                    <PostCover post={p} className="h-full w-full transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-sm text-muted">
                    <Tag>{p.topic}</Tag>
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                    <span>{p.readMinutes} min read</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] group-hover:underline group-hover:underline-offset-4">{p.title}</h2>
                  <p className="mt-1 text-muted">{p.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
