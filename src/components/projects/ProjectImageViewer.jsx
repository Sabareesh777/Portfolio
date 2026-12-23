import { useRef } from 'react'
import { resolveHref } from '../../hooks/useRoute'

export default function ProjectImageViewer({
  images,
  activeIndex,
  projectTitle,
  statusNote,
  onPrev,
  onNext,
}) {
  const swipeRef = useRef({ active: false, startX: 0 })
  const activeImage = images[activeIndex] ?? images[0]

  if (!activeImage) {
    return null
  }

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    swipeRef.current = { active: true, startX: event.clientX }
  }

  const handlePointerUp = (event) => {
    if (!swipeRef.current.active) return
    swipeRef.current.active = false
    const dx = event.clientX - swipeRef.current.startX
    if (Math.abs(dx) > 48) {
      if (dx < 0) onNext()
      else onPrev()
    }
  }

  return (
    <div className="pd-viewer-wrap">
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeRef.current.active = false
        }}
        className="pd-viewer-frame"
      >
        <img
          key={activeImage.src}
          src={resolveHref(activeImage.src)}
          alt={activeImage.alt || `${projectTitle} visual ${activeIndex + 1}`}
          loading="eager"
          decoding="async"
          draggable={false}
          className="pd-viewer-img h-full w-full object-cover"
        />
      </div>

      <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-3">
        <div className="min-w-0">
          {activeImage.caption && (
            <p className="m-0 text-[13.5px] leading-[1.5] text-[var(--pg-muted)]">
              {activeImage.caption}
            </p>
          )}
          {statusNote && (
            <p className="m-0 mt-1 font-mono text-[11px] tracking-[0.04em] text-[var(--pg-subtle)]">
              {statusNote}
            </p>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex shrink-0 items-center gap-2">
            <span className="font-mono text-[11.5px] tracking-[0.12em] text-[var(--pg-subtle)]">
              {counterText}
            </span>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project image"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] text-[var(--pg-ink)] transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none"
            >
              ←
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project image"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] text-[var(--pg-ink)] transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none"
            >
              →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
