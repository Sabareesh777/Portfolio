import { resolveHref } from '../../hooks/useRoute'

function ArrowUpRightIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ProjectInformation({ project, onNavigate }) {
  const metaRows = [
    { label: 'Year', value: project.year },
    { label: 'Category', value: project.category },
    { label: 'Role', value: project.role },
    { label: 'Client / Studio', value: project.client },
  ].filter((row) => Boolean(row.value))

  const hasLinks = Boolean(project.liveUrl || project.githubUrl)

  return (
    <aside aria-label="Project information" className="pd-info">
      <a
        href={resolveHref('/projects')}
        onClick={(event) => {
          event.preventDefault()
          onNavigate('/projects')
        }}
        className="inline-flex min-h-[2.75rem] items-center gap-2 self-start rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] px-4 py-2 text-[13px] font-medium text-[var(--pg-ink)] no-underline transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none"
      >
        <span aria-hidden="true">←</span>
        <span>Back to all projects</span>
      </a>

      <p className="m-0 mt-7 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] text-[var(--pg-subtle)] uppercase">
        <span aria-hidden="true" className="h-px w-5 bg-[var(--pg-accent)]" />
        <span>
          {project.index} · {project.category}
        </span>
      </p>

      <h1 className="mt-3 mb-0 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[var(--pg-ink)]">
        {project.title}
      </h1>

      {project.altTitle && (
        <p className="m-0 mt-1.5 text-[14px] text-[var(--pg-subtle)]">{project.altTitle}</p>
      )}

      {project.introduction && (
        <p className="mt-4 mb-0 text-[15px] leading-[1.65] text-[var(--pg-muted)]">
          {project.introduction}
        </p>
      )}

      {metaRows.length > 0 && (
        <dl className="m-0 mt-7 border-t border-[var(--pg-border)] p-0">
          {metaRows.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-4 border-b border-[var(--pg-border)] py-3"
            >
              <dt className="font-mono text-[11px] tracking-[0.12em] text-[var(--pg-subtle)] uppercase">
                {row.label}
              </dt>
              <dd className="m-0 text-right text-[13.5px] font-medium text-[var(--pg-ink)]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {project.technologies?.length > 0 && (
        <div className="mt-6">
          <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-[var(--pg-subtle)] uppercase">
            Technologies
          </p>
          <ul className="m-0 mt-2.5 flex list-none flex-wrap gap-1.5 p-0">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] px-3 py-1 text-[12px] font-medium text-[var(--pg-ink)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.contribution && (
        <div className="mt-6 border-t border-[var(--pg-border)] pt-5">
          <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-[var(--pg-subtle)] uppercase">
            Contribution
          </p>
          <p className="mt-2 mb-0 text-[13.5px] leading-[1.6] text-[var(--pg-muted)]">
            {project.contribution}
          </p>
        </div>
      )}

      {hasLinks && (
        <div className="mt-6 flex flex-wrap gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full bg-[var(--pg-ink)] px-4 py-2 text-[13px] font-medium text-[var(--pg-bg)] no-underline transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)]"
            >
              <span>Live demo</span>
              <ArrowUpRightIcon />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full border border-[var(--pg-border-strong)] bg-[var(--pg-control-bg)] px-4 py-2 text-[13px] font-medium text-[var(--pg-ink)] no-underline transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)]"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon />
            </a>
          )}
        </div>
      )}
    </aside>
  )
}
