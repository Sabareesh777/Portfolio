import { useEffect, useRef, useState } from 'react'
import { BRAND } from '../../data/navigation'
import { resolveHref } from '../../hooks/useRoute'

const THEME_OPTIONS = [
  { id: 'dark', label: 'Dark', shortLabel: 'Dark' },
  { id: 'light', label: 'Light', shortLabel: 'Light' },
  { id: 'system', label: 'System', shortLabel: 'Auto' },
]

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <path d="M2.75 6H15.25M2.75 12H15.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M4.25 4.25L13.75 13.75M13.75 4.25L4.25 13.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function ProjectGalleryHeader({
  activeIndex,
  totalCount,
  projects,
  themePreference,
  onThemeChange,
  onSelectProject,
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuBtnRef = useRef(null)
  const menuPanelRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        menuBtnRef.current?.focus()
      }
    }

    const handlePointerDown = (event) => {
      const inPanel = menuPanelRef.current?.contains(event.target)
      const inBtn = menuBtnRef.current?.contains(event.target)
      if (!inPanel && !inBtn) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`

  const handleGoHome = (event, target = '/') => {
    event.preventDefault()
    setMenuOpen(false)
    onNavigate(target)
  }

  return (
    <header className="pg-header">
      {/* Left: Brand wordmark returning to main portfolio */}
      <a
        href={resolveHref('/')}
        onClick={(event) => handleGoHome(event, '/')}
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

      {/* Center: Compact gallery title + active counter */}
      <div className="flex flex-col items-center justify-self-center text-center">
        <span className="font-mono text-[10.5px] tracking-[0.16em] text-[var(--pg-subtle)] uppercase">
          Selected Work
        </span>
        <span
          aria-live="polite"
          className="font-mono text-[12px] font-medium tracking-[0.12em] text-[var(--pg-ink)]"
        >
          {counterText}
        </span>
      </div>

      {/* Right: Scoped Theme Switcher (Dark / Light / System) + Menu button */}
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

        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="pg-menu-drawer"
          aria-label={menuOpen ? 'Close gallery menu' : 'Open gallery menu'}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--pg-border)] bg-[var(--pg-control-bg)] text-[var(--pg-ink)] transition-colors duration-200 hover:bg-[var(--pg-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Compact menu drawer */}
      {menuOpen && (
        <nav
          ref={menuPanelRef}
          id="pg-menu-drawer"
          aria-label="Gallery navigation"
          className="pg-menu-panel"
        >
          <p className="m-0 px-3 pt-1 pb-2 font-mono text-[10px] tracking-[0.16em] text-[var(--pg-subtle)] uppercase">
            Projects
          </p>
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {projects.map((project, idx) => {
              const isCurrent = idx === activeIndex
              return (
                <li key={project.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProject(idx)
                      setMenuOpen(false)
                    }}
                    className={`flex min-h-[2.75rem] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border-0 px-3 py-2 text-left text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none ${
                      isCurrent
                        ? 'bg-[var(--pg-active-bg)] text-[var(--pg-ink)]'
                        : 'bg-transparent text-[var(--pg-muted)] hover:bg-[var(--pg-control-hover)] hover:text-[var(--pg-ink)]'
                    }`}
                  >
                    <span className="truncate">{project.title}</span>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--pg-subtle)]">
                      {project.index}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="my-2 border-t border-[var(--pg-border)]" />

          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {[
              { label: 'Back to Home', href: '/' },
              { label: 'About', href: '/#about' },
              { label: 'Skills', href: '/#skills' },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={resolveHref(item.href)}
                  onClick={(event) => handleGoHome(event, item.href)}
                  className="flex min-h-[2.75rem] items-center justify-between rounded-xl px-3 py-2 text-[13.5px] font-medium text-[var(--pg-muted)] no-underline transition-colors duration-150 hover:bg-[var(--pg-control-hover)] hover:text-[var(--pg-ink)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--pg-accent)] motion-reduce:transition-none"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[12px] text-[var(--pg-subtle)]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
