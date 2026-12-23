import { SOCIAL_LINKS } from '../data/hero'
import { BRAND, CONTACT_CTA, NAV_LINKS } from '../data/navigation'
import { resolveHref } from '../hooks/useRoute'

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Footer({ onNavigate, dimmed = false }) {
  const year = new Date().getFullYear()
  const activeSocialLinks = SOCIAL_LINKS.filter((link) => Boolean(link.url?.trim()))

  const footerLinks = [
    { id: 'top', label: 'Home', href: '#top' },
    ...NAV_LINKS,
    CONTACT_CTA,
  ]

  const handleLinkClick = (event, href) => {
    event.preventDefault()

    if (href.startsWith('/') && onNavigate) {
      onNavigate(href)
      return
    }

    const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior })
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
      return
    }

    const targetId = href.startsWith('#') ? href.slice(1) : href
    const target = document.getElementById(targetId)
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' })
      window.history.replaceState(null, '', href)
    }
  }

  const handleBackToTop = () => {
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
    window.scrollTo({ top: 0, behavior })
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  return (
    <footer
      inert={dimmed}
      className={`w-full border-t border-white/[0.08] bg-[#0b0511] py-12 sm:py-14 ${
        dimmed ? 'about-bg-blurred' : 'about-bg-clear'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-8 px-5 sm:px-8 lg:px-9 xl:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Wordmark & closing line */}
          <div className="flex flex-col items-start gap-2.5">
            <a
              href={BRAND.href}
              onClick={(event) => handleLinkClick(event, BRAND.href)}
              className="inline-flex min-h-[2.75rem] items-center gap-2.5 rounded-full text-[var(--ink-primary)] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-amber)]"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/18 bg-white/[0.05] text-[13px] font-semibold"
              >
                {BRAND.monogram}
              </span>
              <span className="text-[15px] font-medium tracking-[-0.015em]">
                {BRAND.label}
              </span>
            </a>
            <p className="m-0 max-w-[40ch] text-[13.5px] leading-[1.55] text-[var(--ink-subtle)]">
              Designed and built with care — interactive web engineering &amp; clean interfaces.
            </p>
          </div>

          {/* Section navigation links (excludes Experience) */}
          <nav aria-label="Footer navigation">
            <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-2 p-0">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={resolveHref(link.href)}
                    onClick={(event) => handleLinkClick(event, link.href)}
                    className="inline-flex min-h-[2.75rem] items-center text-[13.5px] font-medium text-[var(--ink-muted)] no-underline transition-colors duration-150 hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="m-0 font-mono text-[11.5px] tracking-[0.04em] text-[var(--ink-subtle)]">
              © {year} {BRAND.label} R. All rights reserved.
            </p>

            {activeSocialLinks.length > 0 && (
              <ul className="m-0 flex list-none items-center gap-4 p-0">
                {activeSocialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11.5px] tracking-[0.06em] text-[var(--ink-muted)] uppercase no-underline transition-colors duration-150 hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-[2.75rem] cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 font-mono text-[11.5px] tracking-[0.08em] text-[var(--ink-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent-amber)] hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
          >
            <span aria-hidden="true">↑</span>
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
