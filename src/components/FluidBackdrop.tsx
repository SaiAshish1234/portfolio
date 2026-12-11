import { cx } from '../lib/cx'

/**
 * Soft gradient fields that drift slowly behind a page. Four coloured blobs on
 * a blur, plus a grain layer. They never take a pointer event, and reduced
 * motion stops the drift (see styles.css).
 */
export function FluidBackdrop({ className, grain = false }: { className?: string; grain?: boolean }) {
  return (
    <div aria-hidden className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <span className="fluid-blob fluid-blob-a" />
      <span className="fluid-blob fluid-blob-b" />
      <span className="fluid-blob fluid-blob-c" />
      <span className="fluid-blob fluid-blob-d" />
      {grain && <span className="grain absolute inset-0 mix-blend-multiply" />}
    </div>
  )
}
