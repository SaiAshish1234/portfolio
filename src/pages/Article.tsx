import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Tag } from '../components/Bits'
import { ArrowLink } from '../components/Button'
import { POSTS } from '../data'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { PostCover } from './Journal'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  useDocumentTitle(post?.title ?? 'Note not found')
  if (!post) return <NotFound what="note" />
  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2)
  return (
    <article className="container-page pt-24 md:pt-28">
      <Link to="/journal" className="link-underline inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Journal
      </Link>
      <header className="mx-auto mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <Tag>{post.topic}</Tag>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readMinutes} min read</span>
        </div>
        <h1 className="font-display mt-5 text-5xl leading-[0.92] text-balance md:text-7xl">{post.title.toLowerCase()}</h1>
        <p className="mt-6 text-xl leading-snug text-muted">{post.excerpt}</p>
      </header>
      <div className="mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden rounded-[var(--radius-xl)] bg-mist">
        <PostCover post={post} className="h-full w-full" />
      </div>
      <div className="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-relaxed">
        {post.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <aside className="mx-auto mt-20 max-w-3xl border-t border-line pt-8" aria-label="More from the journal">
        <p className="text-sm text-muted">More notes</p>
        <ul className="mt-4 space-y-2">
          {others.map((o) => (
            <li key={o.slug}>
              <ArrowLink to={`/journal/${o.slug}`} className="text-lg">
                {o.title}
              </ArrowLink>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  )
}
