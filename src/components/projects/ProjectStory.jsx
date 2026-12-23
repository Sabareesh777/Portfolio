import { PROJECTS } from '../../data/projects'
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

function StorySection({ label, title, children }) {
  return (
    <section className="border-t border-[var(--pg-border)] pt-8 pb-2">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
        <div>
          <p className="m-0 font-mono text-[11px] tracking-[0.15em] text-[var(--pg-subtle)] uppercase">
            {label}
          </p>
          {title && (
            <h2 className="mt-1.5 mb-0 text-[18px] font-medium tracking-[-0.02em] text-[var(--pg-ink)]">
              {title}
            </h2>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

export default function ProjectStory({ project, onSelectImage, onNavigate }) {
  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null
  const nextProject =
    currentIdx >= 0 && currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null

  const hasLinks = Boolean(project.liveUrl || project.githubUrl)

  return (
    <div className="mt-12 flex flex-col gap-8">
      {project.overview && (
        <StorySection label="01 · Overview">
          <p className="m-0 max-w-[64ch] text-[15.5px] leading-[1.7] text-[var(--pg-muted)]">
            {project.overview}
          </p>
        </StorySection>
      )}

      {project.objective && (
        <StorySection label="02 · Objective">
          <p className="m-0 max-w-[64ch] text-[15.5px] leading-[1.7] text-[var(--pg-muted)]">
            {project.objective}
          </p>
        </StorySection>
      )}

      {project.contribution && (
        <StorySection label="03 · Contribution">
          <p className="m-0 max-w-[64ch] text-[15.5px] leading-[1.7] text-[var(--pg-muted)]">
            {project.contribution}
          </p>
        </StorySection>
      )}

      {project.technologies?.length > 0 && (
        <StorySection label="04 · Tech Stack">
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] px-4 py-1.5 text-[13.5px] font-medium text-[var(--pg-ink)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </StorySection>
      )}

      {project.features?.length > 0 && (
        <StorySection label="05 · Key Features">
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-3 text-[15px] leading-[1.6] text-[var(--pg-muted)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pg-accent)]"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </StorySection>
      )}

      {project.decisions?.length > 0 && (
        <StorySection label="06 · Decisions">
          <div className="flex flex-col gap-5">
            {project.decisions.map((item) => (
              <div key={item.title} className="border-l border-[var(--pg-border-strong)] pl-4">
                <h3 className="m-0 text-[15px] font-medium text-[var(--pg-ink)]">{item.title}</h3>
                <p className="mt-1.5 mb-0 text-[14.5px] leading-[1.65] text-[var(--pg-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </StorySection>
      )}

      {project.challenges?.length > 0 && (
        <StorySection label="07 · Challenges">
          <div className="flex flex-col gap-5">
            {project.challenges.map((item) => (
              <div
                key={item.challenge}
                className="rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-control-bg)] p-4 sm:p-5"
              >
                <p className="m-0 font-mono text-[11px] tracking-[0.12em] text-[var(--pg-accent)] uppercase">
                  Challenge
                </p>
                <p className="mt-1 mb-0 text-[15px] font-medium text-[var(--pg-ink)]">
                  {item.challenge}
                </p>
                <p className="mt-3 mb-0 text-[14.5px] leading-[1.65] text-[var(--pg-muted)]">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </StorySection>
      )}

      {project.galleryImages?.length > 1 && (
        <StorySection label="08 · Walkthrough">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.galleryImages.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => {
                  onSelectImage(idx)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="group cursor-pointer overflow-hidden rounded-xl border border-[var(--pg-border)] bg-[var(--pg-surface)] p-0 text-left transition-colors duration-150 hover:border-[var(--pg-border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={resolveHref(img.src)}
                    alt={img.alt || `${project.title} walkthrough ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </div>
                {img.caption && (
                  <p className="m-0 p-3 text-[12.5px] leading-[1.45] text-[var(--pg-muted)]">
                    {img.caption}
                  </p>
                )}
              </button>
            ))}
          </div>
        </StorySection>
      )}

      {hasLinks && (
        <StorySection label="09 · Links">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full bg-[var(--pg-ink)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--pg-bg)] no-underline transition-opacity duration-150 hover:opacity-90"
              >
                <span>Open live project</span>
                <ArrowUpRightIcon />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full border border-[var(--pg-border-strong)] bg-[var(--pg-control-bg)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--pg-ink)] no-underline transition-colors duration-150 hover:bg-[var(--pg-control-hover)]"
              >
                <span>View on GitHub</span>
                <ArrowUpRightIcon />
              </a>
            )}
          </div>
        </StorySection>
      )}

      {/* Next / Previous project navigation */}
      <nav
        aria-label="Project sequence navigation"
        className="mt-4 grid grid-cols-1 gap-3 border-t border-[var(--pg-border)] pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <a
            href={resolveHref(`/projects/${prevProject.slug}`)}
            onClick={(event) => {
              event.preventDefault()
              onNavigate(`/projects/${prevProject.slug}`)
            }}
            className="flex min-h-[4rem] flex-col justify-center rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-control-bg)] px-5 py-3.5 text-left no-underline transition-colors duration-150 hover:border-[var(--pg-border-strong)] hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)]"
          >
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-[var(--pg-subtle)] uppercase">
              ← Previous
            </span>
            <span className="mt-1 text-[15px] font-medium text-[var(--pg-ink)]">
              {prevProject.title}
            </span>
          </a>
        ) : (
          <div aria-hidden="true" className="hidden sm:block" />
        )}

        {nextProject && (
          <a
            href={resolveHref(`/projects/${nextProject.slug}`)}
            onClick={(event) => {
              event.preventDefault()
              onNavigate(`/projects/${nextProject.slug}`)
            }}
            className="flex min-h-[4rem] flex-col justify-center rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-control-bg)] px-5 py-3.5 text-left no-underline transition-colors duration-150 hover:border-[var(--pg-border-strong)] hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] sm:text-right"
          >
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-[var(--pg-subtle)] uppercase">
              Next →
            </span>
            <span className="mt-1 text-[15px] font-medium text-[var(--pg-ink)]">
              {nextProject.title}
            </span>
          </a>
        )}
      </nav>
    </div>
  )
}
