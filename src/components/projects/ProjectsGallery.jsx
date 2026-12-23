import { useCallback, useEffect, useState } from 'react'
import { PROJECTS } from '../../data/projects'
import CurvedProjectTrack from './CurvedProjectTrack'
import ProjectGalleryHeader from './ProjectGalleryHeader'

function ChevronIcon({ direction = 'left' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M10 3.5L5.5 8L10 12.5' : 'M6 3.5L10.5 8L6 12.5'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ProjectsGallery({
  themePreference,
  resolvedTheme,
  onThemeChange,
  onNavigate,
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [targetSignal, setTargetSignal] = useState(null)

  const totalCount = PROJECTS.length
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0]

  const goToIndex = useCallback(
    (nextIndex) => {
      const bounded = Math.max(0, Math.min(totalCount - 1, nextIndex))
      setTargetSignal({ index: bounded, stamp: Date.now() })
    },
    [totalCount],
  )

  const handleOpenProject = useCallback(
    (slug) => {
      onNavigate(`/projects/${slug}`)
    },
    [onNavigate],
  )

  // Keyboard navigation across gallery slides
  useEffect(() => {
    const handleKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goToIndex(activeIndex + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToIndex(activeIndex - 1)
      } else if (event.key === 'Home') {
        event.preventDefault()
        goToIndex(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        goToIndex(totalCount - 1)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, goToIndex, totalCount])

  return (
    <div className="projects-root" data-projects-theme={resolvedTheme}>
      <div className="projects-gallery-shell">
        <ProjectGalleryHeader
          activeIndex={activeIndex}
          totalCount={totalCount}
          projects={PROJECTS}
          themePreference={themePreference}
          onThemeChange={onThemeChange}
          onSelectProject={goToIndex}
          onNavigate={onNavigate}
        />

        <main className="flex flex-1 flex-col overflow-hidden">
          <CurvedProjectTrack
            projects={PROJECTS}
            activeIndex={activeIndex}
            targetSignal={targetSignal}
            onActiveChange={setActiveIndex}
            onOpenProject={handleOpenProject}
          />
        </main>

        <footer className="pg-footer">
          {/* Active project meta */}
          <div className="min-w-0">
            <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-[var(--pg-subtle)] uppercase">
              {activeProject.index} · {activeProject.category}
            </p>
            <p className="m-0 mt-0.5 truncate text-[15px] font-medium tracking-[-0.015em] text-[var(--pg-ink)] sm:text-[16px]">
              {activeProject.title}
            </p>
          </div>

          {/* Accessible Prev / Next controls */}
          <div className="flex items-center gap-2 justify-self-end md:justify-self-center">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => goToIndex(activeIndex - 1)}
              aria-label="Previous project"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] text-[var(--pg-ink)] transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] disabled:cursor-not-allowed disabled:opacity-35 motion-reduce:transition-none"
            >
              <ChevronIcon direction="left" />
            </button>

            <button
              type="button"
              disabled={activeIndex === totalCount - 1}
              onClick={() => goToIndex(activeIndex + 1)}
              aria-label="Next project"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] text-[var(--pg-ink)] transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] disabled:cursor-not-allowed disabled:opacity-35 motion-reduce:transition-none"
            >
              <ChevronIcon direction="right" />
            </button>
          </div>

          {/* Subtle interaction hint on tablet/desktop */}
          <div className="pg-hint justify-self-end font-mono text-[10.5px] tracking-[0.12em] text-[var(--pg-subtle)] uppercase">
            <span>Scroll, drag, or use ← / →</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
