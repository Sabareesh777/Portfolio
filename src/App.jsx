import { useState } from 'react'
import Navbar from './components/Navbar'
import PortfolioStage from './components/PortfolioStage'
import ProjectsTeaser from './components/ProjectsTeaser'
import ProjectDetailPage from './components/projects/ProjectDetailPage'
import ProjectsGallery from './components/projects/ProjectsGallery'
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

  if (route.name === 'project-detail') {
    return (
      <ProjectDetailPage
        slug={route.slug}
        themePreference={preference}
        resolvedTheme={resolvedTheme}
        onThemeChange={setPreference}
        onNavigate={navigate}
      />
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
