import { useEffect, useRef, useState } from 'react'
import { BRAND, CONTACT_CTA, NAV_LINKS, TRACKED_SECTION_IDS } from '../data/navigation'
import { useActiveSection } from '../hooks/useActiveSection'
import { resolveHref } from '../hooks/useRoute'

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)'
const MOBILE_PANEL_ID = 'mobile-navigation-panel'

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getFocusableElements(container) {
  if (!container) return []
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  )
}

function focusElementTemporarily(element) {
  if (!element || !element.isConnected) return

  if (!element.hasAttribute('tabindex')) {
    element.setAttribute('tabindex', '-1')
    element.addEventListener(
      'blur',
      () => {
        element.removeAttribute('tabindex')
      },
      { once: true },
    )
  }

  element.focus({ preventScroll: true })
}

function scrollToTarget(href, { moveFocus = false } = {}) {
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth'

  if (href === '#top') {
    window.scrollTo({ top: 0, behavior })
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    return { didScroll: true, target: null }
  }

  const targetId = href.startsWith('#') ? href.slice(1) : href
  const target = document.getElementById(targetId)
  if (!target) {
    return { didScroll: false, target: null }
  }

  target.scrollIntoView({ behavior, block: 'start' })
  window.history.replaceState(null, '', href)

  if (moveFocus) {
    focusElementTemporarily(target)
  }

  return { didScroll: true, target }
}

function MenuIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.75 6H15.25M2.75 12H15.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.25 4.25L13.75 13.75M13.75 4.25L4.25 13.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
    >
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

export default function Navbar({ dimmed = false, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const activeSection = useActiveSection(TRACKED_SECTION_IDS)

  const brandLinkRef = useRef(null)
  const toggleButtonRef = useRef(null)
  const mobilePanelRef = useRef(null)
  const restoreFocusOnCloseRef = useRef(true)
  const nextFocusTargetRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.requestAnimationFrame(() => {
      const panelFocusables = getFocusableElements(mobilePanelRef.current)
      if (panelFocusables.length > 0) {
        panelFocusables[0].focus()
      }
    })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        restoreFocusOnCloseRef.current = true
        setIsMenuOpen(false)
        return
      }

      if (event.key === 'Tab') {
        const focusables = [
          brandLinkRef.current,
          toggleButtonRef.current,
          ...getFocusableElements(mobilePanelRef.current),
        ].filter(Boolean)

        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement

        if (event.shiftKey && active === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && active === last) {
          event.preventDefault()
          first.focus()
        } else if (!focusables.includes(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)
    const handleViewportChange = (event) => {
      if (event.matches) {
        restoreFocusOnCloseRef.current = false
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    mediaQuery.addEventListener('change', handleViewportChange)

    const brandElement = brandLinkRef.current
    const toggleElement = toggleButtonRef.current

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      mediaQuery.removeEventListener('change', handleViewportChange)

      const pendingTarget = nextFocusTargetRef.current
      nextFocusTargetRef.current = null

      if (pendingTarget && pendingTarget.isConnected) {
        if (pendingTarget === brandElement) {
          pendingTarget.focus({ preventScroll: true })
        } else {
          focusElementTemporarily(pendingTarget)
        }
      } else if (restoreFocusOnCloseRef.current && toggleElement?.isConnected) {
        toggleElement.focus()
      }
      restoreFocusOnCloseRef.current = true
    }
  }, [isMenuOpen])

  const handleToggleMenu = () => {
    restoreFocusOnCloseRef.current = true
    setIsMenuOpen((prev) => !prev)
  }

  const handleBackdropClick = () => {
    restoreFocusOnCloseRef.current = true
    setIsMenuOpen(false)
  }

  const handleAnchorClick = (event, href, { closeMenu = false } = {}) => {
    event.preventDefault()

    if (href.startsWith('/') && onNavigate) {
      if (closeMenu) {
        nextFocusTargetRef.current = null
        restoreFocusOnCloseRef.current = false
        setIsMenuOpen(false)
      }
      onNavigate(href)
      return
    }

    const { didScroll, target } = scrollToTarget(href, { moveFocus: !closeMenu })

    if (closeMenu) {
      if (target) {
        nextFocusTargetRef.current = target
        restoreFocusOnCloseRef.current = false
      } else if (href === '#top' && brandLinkRef.current) {
        nextFocusTargetRef.current = brandLinkRef.current
        restoreFocusOnCloseRef.current = false
      } else {
        nextFocusTargetRef.current = null
        restoreFocusOnCloseRef.current = !didScroll
      }
      setIsMenuOpen(false)
    }
  }

  return (
    <header
      inert={dimmed}
      className={`pointer-events-none fixed inset-x-0 top-0 px-3 transition-[filter,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 motion-reduce:transition-none ${
        dimmed ? 'z-30 opacity-40 blur-[5px]' : 'z-50'
      }`}
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
    >
      <a href="#main-content" className="skip-link pointer-events-auto">
        Skip to main content
      </a>

      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={handleBackdropClick}
          className="nav-backdrop pointer-events-auto fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <div className="relative z-50 mx-auto w-full max-w-[34rem] md:max-w-[38rem] lg:max-w-[46.5rem]">
        <div
          className={`pointer-events-auto flex min-h-[3.5rem] w-full items-center justify-between gap-2 rounded-full border p-1.5 pl-2 text-left transition-[background-color,border-color,box-shadow] duration-200 lg:grid lg:min-h-[3.75rem] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4 lg:px-2.5 motion-reduce:transition-none ${
            isScrolled || isMenuOpen
              ? 'border-[var(--nav-border-strong)] bg-[var(--nav-bg-scrolled)] shadow-[var(--nav-shadow-scrolled)]'
              : 'border-[var(--nav-border)] bg-[var(--nav-bg)] shadow-[var(--nav-shadow)]'
          } backdrop-blur-md`}
        >
          <a
            ref={brandLinkRef}
            href={BRAND.href}
            aria-label={BRAND.ariaLabel}
            onClick={(event) => handleAnchorClick(event, BRAND.href, { closeMenu: isMenuOpen })}
            className="flex shrink-0 items-center gap-2.5 justify-self-start rounded-full py-1 pr-3 pl-1 text-[var(--nav-ink)] no-underline transition-colors duration-200 hover:bg-[var(--nav-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nav-focus)] motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--nav-border-strong)] bg-[var(--nav-monogram-bg)] text-[13px] font-semibold tracking-tight text-[var(--nav-ink)]"
            >
              {BRAND.monogram}
            </span>
            <span className="text-[14px] font-medium tracking-[-0.015em] whitespace-nowrap">
              {BRAND.label}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            <ul className="m-0 flex list-none items-center gap-0.5 p-0">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={resolveHref(link.href)}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => handleAnchorClick(event, link.href)}
                      className={`relative flex items-center rounded-full px-3.5 py-2 text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap no-underline transition-[color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nav-focus)] motion-reduce:transition-none ${
                        isActive
                          ? 'bg-[var(--nav-surface-active)] text-[var(--nav-ink)]'
                          : 'text-[var(--nav-muted)] hover:bg-[var(--nav-surface-hover)] hover:text-[var(--nav-ink)]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center justify-self-end lg:flex">
            <a
              href={CONTACT_CTA.href}
              aria-current={activeSection === CONTACT_CTA.id ? 'location' : undefined}
              onClick={(event) => handleAnchorClick(event, CONTACT_CTA.href)}
              className="group inline-flex min-h-[2.375rem] items-center gap-1.5 rounded-full bg-[var(--nav-cta-bg)] px-4 py-2 text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap text-[var(--nav-cta-ink)] no-underline transition-colors duration-200 hover:bg-[var(--nav-cta-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nav-focus)] motion-reduce:transition-none"
            >
              <span>{CONTACT_CTA.label}</span>
              <ArrowUpRightIcon />
            </a>
          </div>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={handleToggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_PANEL_ID}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--nav-border)] bg-[var(--nav-surface-hover)] text-[var(--nav-ink)] transition-[background-color,border-color] duration-200 hover:border-[var(--nav-border-strong)] hover:bg-[var(--nav-surface-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nav-focus)] lg:hidden motion-reduce:transition-none"
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <nav
          ref={mobilePanelRef}
          id={MOBILE_PANEL_ID}
          aria-label="Mobile navigation"
          hidden={!isMenuOpen}
          className="nav-panel pointer-events-auto mt-2.5 w-full overflow-y-auto overscroll-contain rounded-[1.75rem] border border-[var(--nav-border-strong)] bg-[var(--nav-panel-bg)] p-3 text-left shadow-[var(--nav-shadow-scrolled)] backdrop-blur-md lg:hidden"
          style={{
            maxHeight: 'calc(100svh - 6.5rem - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
          }}
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={resolveHref(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => handleAnchorClick(event, link.href, { closeMenu: true })}
                    className={`flex min-h-[3rem] items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium tracking-[-0.01em] no-underline transition-[color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--nav-focus)] motion-reduce:transition-none ${
                      isActive
                        ? 'bg-[var(--nav-surface-active)] text-[var(--nav-ink)]'
                        : 'text-[var(--nav-muted)] hover:bg-[var(--nav-surface-hover)] hover:text-[var(--nav-ink)] active:bg-[var(--nav-surface-active)]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] tracking-wider text-[var(--nav-index)]"
                      >
                        {link.index}
                      </span>
                      <span>{link.label}</span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--nav-ink)]"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mt-3 border-t border-[var(--nav-border)] pt-3">
            <a
              href={CONTACT_CTA.href}
              aria-current={activeSection === CONTACT_CTA.id ? 'location' : undefined}
              onClick={(event) => handleAnchorClick(event, CONTACT_CTA.href, { closeMenu: true })}
              className="group flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-2xl bg-[var(--nav-cta-bg)] px-4 py-3 text-[15px] font-medium tracking-[-0.01em] text-[var(--nav-cta-ink)] no-underline transition-colors duration-200 hover:bg-[var(--nav-cta-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nav-focus)] motion-reduce:transition-none"
            >
              <span>{CONTACT_CTA.label}</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
