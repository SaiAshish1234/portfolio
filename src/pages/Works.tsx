import { LayoutGrid, Rows3 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'react-router'

import { EmptyState, PageHeader } from '../components/Bits'
import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { ProjectCard, ProjectRow } from '../components/ProjectCard'
import { Segmented } from '../components/Segmented'
import { CATEGORIES, PROJECTS, type Category } from '../data'
import { KEYS, useStored } from '../lib/storage'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Works() {
  useDocumentTitle('Work')
  const [params, setParams] = useSearchParams()
  const [view, setView] = useStored<'grid' | 'list'>(KEYS.worksView, 'grid')
  const rawCategory = params.get('category')
  const category = (CATEGORIES as readonly string[]).includes(rawCategory ?? '') ? (rawCategory as Category) : null

  const update = (next: { category?: Category | null }) => {
    const p = new URLSearchParams(params)
    if ('category' in next) next.category ? p.set('category', next.category) : p.delete('category')
    setParams(p, { replace: true })
  }

  const shown = PROJECTS.filter((p) => !category || p.category === category)

  return (
    <>
      <PageHeader
        eyebrow={`${PROJECTS.length} projects, 2023 to 2026`}
        title="work"
        intro="Projects I built end to end: AI tools, full-stack apps, security labs and the frontends that hold them together."
      />
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
          <div role="group" aria-label="Filter by category" className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
            <Chip selected={!category} count={PROJECTS.length} onClick={() => update({ category: null })}>
              All
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} selected={category === c} count={PROJECTS.filter((p) => p.category === c).length} onClick={() => update({ category: c })}>
                {c}
              </Chip>
            ))}
          </div>
          <Segmented
            label="Layout"
            value={view}
            onChange={setView}
            options={[
              { value: 'grid', label: <span className="sr-only">Grid</span>, icon: <LayoutGrid className="size-4" aria-hidden /> },
              { value: 'list', label: <span className="sr-only">List</span>, icon: <Rows3 className="size-4" aria-hidden /> },
            ]}
          />
        </div>

        <p className="sr-only" role="status">
          {shown.length} {shown.length === 1 ? 'project' : 'projects'} shown
        </p>

        {shown.length === 0 ? (
          <EmptyState
            title="No projects here yet"
            body="Try another category."
            action={
              <Button variant="outline" onClick={() => update({ category: null })}>
                Show all projects
              </Button>
            }
          />
        ) : view === 'grid' ? (
          <motion.div layout className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <ul>
            {shown.map((p) => (
              <ProjectRow key={p.slug} project={p} index={PROJECTS.indexOf(p)} />
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
