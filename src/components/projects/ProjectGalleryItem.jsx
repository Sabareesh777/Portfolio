import { resolveHref } from '../../hooks/useRoute'

export default function ProjectGalleryItem({
  project,
  isActive,
  slideRef,
  onSelect,
}) {
  return (
    <div
      ref={slideRef}
      data-active={isActive ? 'true' : 'false'}
      className="pg-slide"
      aria-hidden={false}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={
          isActive
            ? `Open ${project.title} project details`
            : `Focus ${project.title}`
        }
        className="pg-slide-trigger"
      >
        {project.coverImage ? (
          <img
            src={resolveHref(project.coverImage)}
            alt={`${project.title} preview`}
            loading={isActive ? 'eager' : 'lazy'}
            draggable={false}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="pg-placeholder" data-tone={project.placeholderTone}>
            <div className="relative z-10 flex items-start justify-between gap-4">
              <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--pg-subtle)] uppercase">
                {project.category}
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--pg-subtle)] uppercase">
                Preview pending
              </span>
            </div>

            <div className="relative z-10 my-auto flex flex-col gap-2">
              <span
                aria-hidden="true"
                className="font-mono text-[clamp(2.8rem,7vw,5.5rem)] leading-none font-medium tracking-[-0.04em] text-[var(--pg-ink)] opacity-15"
              >
                {project.index}
              </span>
              <h2 className="m-0 text-[clamp(1.35rem,2.9vw,2.45rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--pg-ink)]">
                {project.title}
              </h2>
              {project.altTitle && (
                <p className="m-0 text-[13px] text-[var(--pg-muted)] sm:text-[14px]">
                  {project.altTitle}
                </p>
              )}
            </div>

            <div className="relative z-10 flex items-end justify-between gap-4 border-t border-[var(--pg-border)] pt-3">
              <p className="m-0 line-clamp-2 max-w-[44ch] text-[12px] leading-[1.45] text-[var(--pg-muted)] sm:text-[13px]">
                {project.shortDescription}
              </p>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-[var(--pg-accent)] uppercase"
              >
                {isActive ? 'Open →' : project.index}
              </span>
            </div>
          </div>
        )}
      </button>
    </div>
  )
}
