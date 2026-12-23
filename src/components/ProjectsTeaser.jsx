import { PROJECTS } from '../data/projects'
import { resolveHref } from '../hooks/useRoute'

function ArrowRightIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
    >
      <path
        d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ProjectsTeaser({ onNavigate, dimmed = false }) {
  const handleExplore = (event) => {
    event.preventDefault()
    onNavigate?.('/projects')
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-teaser-heading"
      inert={dimmed}
      className={`relative w-full border-t border-white/[0.06] bg-[#100818] py-20 sm:py-24 lg:py-28 ${
        dimmed ? 'about-bg-blurred' : 'about-bg-clear'
      }`}
    >
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-9 xl:px-10">
        {/* Left: Editorial hook & primary CTA to /projects */}
        <div className="flex flex-col items-start text-left">
          <p className="m-0 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-[var(--ink-subtle)] uppercase sm:text-[12px]">
            <span aria-hidden="true" className="h-px w-6 bg-[var(--accent-amber)]" />
            <span>03 · Selected Work</span>
          </p>

          <h2
            id="projects-teaser-heading"
            className="mt-4 mb-0 max-w-[16ch] text-[clamp(2rem,4.5vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
          >
            Things built, shipped &amp; explored.
          </h2>

          <p className="mt-4 mb-0 max-w-[46ch] text-[15px] leading-[1.65] text-[var(--ink-muted)] sm:text-[16.5px]">
            Step into the interactive curved gallery to browse all {PROJECTS.length} projects —
            from full-stack web builds to archived engineering concepts.
          </p>

          <div className="mt-8">
            <a
              href={resolveHref('/projects')}
              onClick={handleExplore}
              className="group inline-flex min-h-[3rem] items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap text-[var(--cta-ink)] no-underline transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
            >
              <span>Explore All Projects</span>
              <ArrowRightIcon />
            </a>
          </div>
        </div>

        {/* Right: Minimal typographic archive index (no duplicate gallery) */}
        <div className="w-full border-t border-[var(--border-hairline)]">
          <ul className="m-0 list-none p-0">
            {PROJECTS.map((project) => (
              <li
                key={project.slug}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] py-4"
              >
                <div className="flex min-w-0 items-baseline gap-4">
                  <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-subtle)]">
                    {project.index}
                  </span>
                  <span className="truncate text-[15px] font-medium tracking-[-0.01em] text-[var(--ink-primary)] sm:text-[16px]">
                    {project.title}
                  </span>
                </div>
                <span className="hidden shrink-0 font-mono text-[10.5px] tracking-[0.1em] text-[var(--ink-subtle)] uppercase sm:inline">
                  {project.category}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
