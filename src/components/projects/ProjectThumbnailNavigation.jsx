import { useEffect, useRef } from 'react'
import { resolveHref } from '../../hooks/useRoute'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export default function ProjectThumbnailNavigation({
  images,
  activeIndex,
  projectTitle,
  onSelect,
}) {
  const thumbRefs = useRef([])

  useEffect(() => {
    const el = thumbRefs.current[activeIndex]
    if (!el) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches

    el.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'nearest',
    })
  }, [activeIndex])

  if (!images || images.length === 0) {
    return null
  }

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`

  const handleKeyDown = (event, idx) => {
    const total = images.length
    let nextIdx = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % total
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + total) % total
    } else if (event.key === 'Home') {
      nextIdx = 0
    } else if (event.key === 'End') {
      nextIdx = total - 1
    }

    if (nextIdx !== null) {
      event.preventDefault()
      onSelect(nextIdx)
      thumbRefs.current[nextIdx]?.focus()
    }
  }

  return (
    <aside aria-label="Project screenshots navigation" className="pd-thumbs-aside">
      <div className="mb-2.5 flex items-center justify-between gap-2 lg:flex-col lg:items-end lg:gap-1">
        <span className="font-mono text-[10.5px] tracking-[0.14em] text-[var(--pg-subtle)] uppercase">
          Gallery
        </span>
        <span
          aria-live="polite"
          className="font-mono text-[12px] font-medium tracking-[0.12em] text-[var(--pg-ink)]"
        >
          {counterText}
        </span>
      </div>

      <div
        role="tablist"
        aria-label={`${projectTitle} image thumbnails`}
        className="pd-thumbs-list"
      >
        {images.map((img, idx) => {
          const isCurrent = idx === activeIndex
          return (
            <button
              key={img.src}
              ref={(el) => {
                thumbRefs.current[idx] = el
              }}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`View image ${idx + 1} of ${images.length}: ${img.caption || projectTitle}`}
              tabIndex={isCurrent ? 0 : -1}
              onClick={() => onSelect(idx)}
              onKeyDown={(event) => handleKeyDown(event, idx)}
              data-active={isCurrent ? 'true' : 'false'}
              className="pd-thumb-btn"
            >
              <img
                src={resolveHref(img.src)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover"
              />
              <span className="pd-thumb-index">{String(idx + 1).padStart(2, '0')}</span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
