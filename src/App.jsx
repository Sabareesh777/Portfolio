import { useState } from 'react'
import Navbar from './components/Navbar'
import PortfolioStage from './components/PortfolioStage'
import ProjectsTeaser from './components/ProjectsTeaser'
import ProjectsGallery from './components/projects/ProjectsGallery'
import { getProjectBySlug } from './data/projects'
import { useRoute } from './hooks/useRoute'
import { useTheme } from './hooks/useTheme'

function App() {
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const { route, navigate } = useRoute()
  const { preference, resolvedTheme, setPreference } = useTheme()

  if (route.name === 'projects') {
    return (
      <ProjectsGallery
        themePreference={preference}
        resolvedTheme={resolvedTheme}
        onThemeChange={setPreference}
        onNavigate={navigate}
      />
    )
  }

  // Milestone 2 placeholder route — preserves theme persistence & back navigation
  if (route.name === 'project-detail') {
    const project = getProjectBySlug(route.slug)
    return (
      <div className="projects-root flex min-h-[100svh] flex-col items-center justify-center px-6 text-center" data-projects-theme={resolvedTheme}>
        <p className="m-0 font-mono text-[11px] tracking-[0.16em] text-[var(--pg-subtle)] uppercase">
          {project ? `${project.index} · ${project.category}` : 'Not Found'}
        </p>
        <h1 className="mt-3 mb-0 text-[clamp(1.75rem,4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--pg-ink)]">
          {project ? project.title : 'Project not found'}
        </h1>
        <p className="mt-3 mb-0 max-w-[44ch] text-[14.5px] leading-[1.6] text-[var(--pg-muted)]">
          {project
            ? 'Detailed case-study page will be implemented in Milestone 2.'
            : 'The requested project slug does not exist in the portfolio archive.'}
        </p>
        <button
          type="button"
          onClick={() => navigate('/projects')}
          className="mt-7 inline-flex min-h-[2.75rem] cursor-pointer items-center gap-2 rounded-full border border-[var(--pg-border-strong)] bg-[var(--pg-control-bg)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--pg-ink)] transition-colors duration-150 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to projects</span>
        </button>
      </div>
    )
  }

  return (
    <>
      <Navbar dimmed={isAboutOpen} onNavigate={navigate} />
      <main id="main-content" className="flex flex-1 flex-col">
        <PortfolioStage
          isAboutOpen={isAboutOpen}
          onAboutOpenChange={setIsAboutOpen}
          onNavigate={navigate}
        />
        <ProjectsTeaser onNavigate={navigate} dimmed={isAboutOpen} />
      </main>
    </>
  )
}

export default App
