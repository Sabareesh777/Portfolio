import { useState } from 'react'
import { BRAND } from '../../data/navigation'
import { getProjectBySlug } from '../../data/projects'
import { resolveHref } from '../../hooks/useRoute'
import ProjectImageViewer from './ProjectImageViewer'
import ProjectInformation from './ProjectInformation'
import ProjectStory from './ProjectStory'
import ProjectThumbnailNavigation from './ProjectThumbnailNavigation'

const THEME_OPTIONS = [
  { id: 'dark', label: 'Dark', shortLabel: 'Dark' },
  { id: 'light', label: 'Light', shortLabel: 'Light' },
  { id: 'system', label: 'System', shortLabel: 'Auto' },
]

function ProjectDetailInner({ project, onNavigate }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const images = project.galleryImages ?? []
  const totalImages = images.length

  const handlePrev = () => {
    if (totalImages === 0) return
    setActiveImageIndex((prev) => (prev - 1 + totalImages) % totalImages)
  }

  const handleNext = () => {
    if (totalImages === 0) return
    setActiveImageIndex((prev) => (prev + 1) % totalImages)
  }

  return (
    <main className="mx-auto w-full max-w-[96rem] px-4 pt-6 pb-20 sm:px-6 lg:px-10">
      <div className="pd-grid">
        {/* Left Zone: Sticky metadata & contribution panel */}
        <ProjectInformation project={project} onNavigate={onNavigate} />

        {/* Centre Zone: Primary viewer + full editorial case study */}
        <div className="min-w-0">
          <ProjectImageViewer
            images={images}
            activeIndex={activeImageIndex}
            projectTitle={project.title}
            statusNote={project.statusNote}
            onPrev={handlePrev}
            onNext={handleNext}
          />

          <ProjectStory
            project={project}
            onSelectImage={setActiveImageIndex}
            onNavigate={onNavigate}
          />
        </div>

        {/* Right Zone: Vertical thumbnail navigation (desktop) / horizontal strip (mobile/tablet) */}
        <ProjectThumbnailNavigation
          images={images}
          activeIndex={activeImageIndex}
          projectTitle={project.title}
          onSelect={setActiveImageIndex}
        />
      </div>
    </main>
  )
}

export default function ProjectDetailPage({
  slug,
  themePreference,
  resolvedTheme,
  onThemeChange,
  onNavigate,
}) {
  const project = getProjectBySlug(slug)

  return (
    <div className="projects-root" data-projects-theme={resolvedTheme}>
      {/* Compact detail header matching gallery identity & preserving scoped theme */}
      <header className="pg-header">
        <a
          href={resolveHref('/')}
          onClick={(event) => {
            event.preventDefault()
            onNavigate('/')
          }}
          aria-label="Back to Sabareesh main portfolio"
          className="inline-flex min-h-[2.75rem] items-center gap-2.5 justify-self-start rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] py-1 pr-3.5 pl-1.5 text-[var(--pg-ink)] no-underline transition-colors duration-200 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--pg-border-strong)] text-[13px] font-semibold"
          >
            {BRAND.monogram}
          </span>
          <span className="hidden text-[13.5px] font-medium tracking-[-0.015em] sm:inline">
            {BRAND.label}
          </span>
        </a>

        <div className="flex flex-col items-center justify-self-center text-center">
          <span className="font-mono text-[10.5px] tracking-[0.16em] text-[var(--pg-subtle)] uppercase">
            Case Study
          </span>
          <span className="max-w-[14rem] truncate text-[12.5px] font-medium text-[var(--pg-ink)] sm:max-w-none">
            {project ? project.title : 'Not Found'}
          </span>
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          <div role="radiogroup" aria-label="Projects theme" className="pg-theme-group">
            {THEME_OPTIONS.map((opt) => {
              const isChecked = themePreference === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isChecked}
                  aria-label={`${opt.label} theme`}
                  onClick={() => onThemeChange(opt.id)}
                  className="pg-theme-btn"
                >
                  <span className="hidden sm:inline">{opt.label}</span>
                  <span className="sm:hidden">{opt.shortLabel}</span>
                </button>
              )
            })}
          </div>

          <a
            href={resolveHref('/projects')}
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/projects')
            }}
            className="inline-flex min-h-[2.75rem] items-center rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--pg-ink)] no-underline transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)]"
          >
            Gallery
          </a>
        </div>
      </header>

      {project ? (
        <ProjectDetailInner key={project.slug} project={project} onNavigate={onNavigate} />
      ) : (
        <div className="flex min-h-[75svh] flex-col items-center justify-center px-6 text-center">
          <p className="m-0 font-mono text-[11px] tracking-[0.16em] text-[var(--pg-subtle)] uppercase">
            404 · Not Found
          </p>
          <h1 className="mt-3 mb-0 text-[clamp(1.75rem,4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--pg-ink)]">
            Project not found
          </h1>
          <p className="mt-3 mb-0 max-w-[44ch] text-[14.5px] leading-[1.6] text-[var(--pg-muted)]">
            The requested project slug does not exist in the portfolio archive.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="mt-7 inline-flex min-h-[2.75rem] cursor-pointer items-center gap-2 rounded-full border border-[var(--pg-border-strong)] bg-[var(--pg-control-bg)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--pg-ink)] transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to projects</span>
          </button>
        </div>
      )}
    </div>
  )
}
